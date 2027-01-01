/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.hkMortgageStressCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('hk-mortgage-stress: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "hk-hkma-mortgage-2026",
    region: "HK",
    taxYear: 2026,
    effectiveFrom: "2024-10-16",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-01",
    authority: "Hong Kong Monetary Authority (HKMA)",
    officialUrl: "https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/10/20241016-3/",
    currency: "HKD",
    timeZone: "Asia/Hong_Kong"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'hk-mortgage-stress-state-v2',
    mirrorV2: 'hk-mortgage-stress-mirror-v2',
    optIn: 'hk-mortgage-stress-optin-v2',
    optInGen: 'hk-mortgage-stress-optingen-v2',
    lang: 'hk-mortgage-stress-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "propertyPriceHkd": "8000000.00",
  "ltvPct": "70.00",
  "annualRatePct": "3.50",
  "tenureYears": "30",
  "monthlyIncomeHkd": "60000.00",
  "otherDebtHkd": "0.00"
});

  const PRESETS = Object.freeze({
  "std8mPass": {
    "propertyPriceHkd": "8000000.00",
    "ltvPct": "70.00",
    "annualRatePct": "3.50",
    "tenureYears": "30",
    "monthlyIncomeHkd": "60000.00",
    "otherDebtHkd": "0.00"
  },
  "dsrFail50k": {
    "propertyPriceHkd": "8000000.00",
    "ltvPct": "70.00",
    "annualRatePct": "3.50",
    "tenureYears": "30",
    "monthlyIncomeHkd": "50000.00",
    "otherDebtHkd": "0.00"
  },
  "highLtv75Mip": {
    "propertyPriceHkd": "8000000.00",
    "ltvPct": "75.00",
    "annualRatePct": "3.50",
    "tenureYears": "30",
    "monthlyIncomeHkd": "80000.00",
    "otherDebtHkd": "0.00"
  },
  "lux15m4pct": {
    "propertyPriceHkd": "15000000.00",
    "ltvPct": "70.00",
    "annualRatePct": "4.00",
    "tenureYears": "30",
    "monthlyIncomeHkd": "100000.00",
    "otherDebtHkd": "0.00"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeHkMortgageStress: evaluate,
    evaluateRuntimeWithDrafts
  });
});
