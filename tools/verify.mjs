import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v004');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="zh-HK"[^>]*\bdata-region="HK"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msPmtVal"/);
  assert.match(html, /id="msDsrVal"/);
  assert.match(html, /id="msLoanVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual zh-HK + zh-TW + en dictionary completeness (including update & recovery keys)', () => {
  const hkKeys = Object.keys(messages['zh-HK']).sort();
  const twKeys = Object.keys(messages['zh-TW']).sort();
  const enKeys = Object.keys(messages.en).sort();
  assert.deepStrictEqual(twKeys, hkKeys);
  assert.deepStrictEqual(enKeys, hkKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages['zh-HK'][field], `Missing zh-HK.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages['zh-HK'][k] && messages['zh-TW'][k] && messages.en[k], `missing key ${k}`);
  }
});

test('T3-LOW statutory regression guards: 0% interest rate accepted (no 3.5% fallback), arbitrary 1-30y tenures (no snapping to 30), 70% LTV & 50% DSR cliffs', () => {
  const zeroRate = calc.computeHkMortgageStress({ ...BASE_DEFAULTS, propertyPriceHkd: '6000000.00', annualRatePct: '0.00', monthlyIncomeHkd: '50000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(zeroRate.ok, true);
  assert.equal(zeroRate.monthlyPaymentCents, 1166667, '0% interest must compute exact loan/n = 11,666.67, never fallback to 3.5%');

  const y17 = calc.computeHkMortgageStress({ ...BASE_DEFAULTS, tenureYears: '17', monthlyIncomeHkd: '80000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(y17.ok, true);
  assert.equal(y17.monthlyPaymentCents, 3646162, '17-year non-bucket tenure must amortize over 204 months, never snap to 30y');

  const ltv70 = calc.computeHkMortgageStress({ ...BASE_DEFAULTS, ltvPct: '70.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(ltv70.passLtv, true);
  const ltv7001 = calc.computeHkMortgageStress({ ...BASE_DEFAULTS, ltvPct: '70.01' }, { evaluationDate: '2026-06-01' });
  assert.equal(ltv7001.passLtv, false);
  assert.equal(ltv7001.needsMip, true);

  const stressSuspended = calc.computeHkMortgageStress({ ...BASE_DEFAULTS, monthlyIncomeHkd: '55000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(stressSuspended.passDsr, true, 'Base DSR 45.72% must PASS despite +200 bps stress DSR 57.81%');
  assert.equal(stressSuspended.stressDsrBps, 5781);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeHkMortgageStress AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeHkMortgageStress(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, zero/negative price/income, bad rates/tenures, and grouped numbers', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, propertyPriceHkd: '' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceHkd: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceHkd: '-100.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceHkd: '8,000,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, ltvPct: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, ltvPct: '100.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, annualRatePct: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, annualRatePct: '50.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, tenureYears: '0' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, tenureYears: '31' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, tenureYears: '15.5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyIncomeHkd: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, otherDebtHkd: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2024-10-15'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeHkMortgageStress(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('hk-mortgage-stress', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/hk-mortgage-stress/');
  assert.equal(shell.getCleanShareUrl('hk-mortgage-stress', { protocol: 'https:', origin: 'https://example.test', pathname: '/hk-mortgage-stress/' }), 'https://example.test/hk-mortgage-stress/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, tenureYears: '31' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeHkMortgageStress(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
