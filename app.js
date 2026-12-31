'use strict';

const el = id => document.getElementById(id);
const storageKey = 'hk-mortgage-stress.language';
const stateKey = 'hk-mortgage-stress.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  priceHkd: 8000000,
  targetLtvPct: 80,
  buyerMode: 'firstTime',
  financeMip: true,
  ratePct: 3.5,
  tenorYears: 30,
  monthlyIncomeHkd: 65000,
  otherDebtHkd: 0
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatHkd(amount) {
  return 'HK$' + Math.round(amount).toLocaleString('en-US');
}

function formatMillions(amount) {
  return 'HK$' + (amount / 1000000).toFixed(2) + 'M';
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  const more = el('moreApps');
  if (more && t.moreAppsAria) more.setAttribute('aria-label', t.moreAppsAria);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'hk-mortgage-stress', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderDtiGauge(res) {
  const svg = el('dtiSvg');
  if (!svg) return;
  const W = 600;
  const maxScale = 70;
  const xOf = pct => Math.max(0, Math.min(W, (pct / maxScale) * W));

  const mortPct = (res.monthlyMortgageHkd / res.config.monthlyIncomeHkd) * 100;
  const otherPct = (res.config.otherDebtHkd / res.config.monthlyIncomeHkd) * 100;

  const nodes = [];
  // Track background
  nodes.push(svgEl('rect', { x: 0, y: 12, width: W, height: 18, rx: 9, fill: '#ebe8dd' }));

  // Mortgage debt fill
  const mortColor = res.status === 'fail' ? '#a63429' : res.status === 'near' ? '#9a5b13' : '#1f4e5b';
  const mortW = xOf(mortPct);
  if (mortW > 0) {
    nodes.push(svgEl('rect', { x: 0, y: 12, width: mortW, height: 18, rx: 9, fill: mortColor }));
  }

  // Other debt stacked fill
  if (otherPct > 0) {
    const debtW = Math.max(2, xOf(mortPct + otherPct) - mortW);
    nodes.push(svgEl('rect', { x: mortW, y: 12, width: debtW, height: 18, rx: 4, fill: '#6c7a80' }));
  }

  // 50% HKMA cap line
  const capX = xOf(50);
  nodes.push(svgEl('line', { x1: capX, y1: 5, x2: capX, y2: 36, stroke: '#1e282c', 'stroke-width': 2 }));
  nodes.push(svgEl('text', {
    x: capX, y: 42, 'text-anchor': 'middle', fill: '#1e282c', 'font-size': 10.5, 'font-weight': 700
  }, '50%'));

  // +2% rate sensitivity tick
  const plus2X = xOf(res.dtiPlus2Pct);
  if (plus2X > mortW + 4 && plus2X < W - 8) {
    nodes.push(svgEl('line', {
      x1: plus2X, y1: 9, x2: plus2X, y2: 33,
      stroke: '#9a5b13', 'stroke-width': 1.5, 'stroke-dasharray': '3 2'
    }));
  }

  svg.replaceChildren(...nodes);
}

function renderMatrix(res) {
  const code = currentLang();
  const t = messages[code];
  const activeTier = res.config.buyerMode === 'nonSelfUse' ? 'over1715' : res.cap.tierKey;
  for (const li of document.querySelectorAll('#tierList li')) {
    li.dataset.active = String(li.dataset.tier === activeTier);
  }

  const titleEl = el('mipBoxTitle');
  const listEl = el('mipRateList');
  if (!titleEl || !listEl) return;

  if (!res.needsMip || !res.mipTable) {
    titleEl.textContent = t.mipNoNeedTitle;
    const p = document.createElement('p');
    p.className = 'mip-empty';
    p.textContent = t.mipNoNeedDesc;
    listEl.replaceChildren(p);
    return;
  }

  const tableLabel = code === 'zh-TW'
    ? (res.mipTable === 'Table 3' ? '表 3 首置' : '表 4 非首置')
    : res.mipTable;
  titleEl.textContent = t.mipTableTitle
    .replace('{table}', tableLabel)
    .replace('{yrs}', String(res.config.tenorYears));

  const table = res.mipTable === 'Table 3' ? MIP_TABLE_3 : MIP_TABLE_4;
  const rows = [];
  for (const band of Object.keys(table).map(Number)) {
    const rate = table[band][res.config.tenorYears];
    const row = document.createElement('div');
    row.className = 'mip-row';
    row.dataset.active = String(res.mipLtvBand === band);
    const left = document.createElement('span');
    left.textContent = `70%–${band}% LTV`;
    const right = document.createElement('strong');
    right.textContent = rate.toFixed(2) + '%';
    row.append(left, right);
    rows.push(row);
  }
  listEl.replaceChildren(...rows);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = computeMortgage(state);
  state = res.config;

  // Status pill
  const pill = el('statusPill');
  const statusMap = {
    pass: t.statusPass,
    near: t.statusNear,
    fail: t.statusFail
  };
  pill.dataset.status = res.status;
  pill.textContent = statusMap[res.status];

  el('monthlyPayment').textContent = formatHkd(res.monthlyMortgageHkd);
  el('dtiRatio').textContent = res.dtiPct.toFixed(1) + '%';
  el('dtiHeadroom').textContent = res.headroomMonthlyHkd >= 0
    ? t.dtiHeadroomOk.replace('{amt}', formatHkd(res.headroomMonthlyHkd))
    : t.dtiHeadroomOver.replace('{amt}', formatHkd(Math.abs(res.headroomMonthlyHkd)));

  // Cap alert
  const capAlert = el('capAlert');
  if (res.cappedByRule) {
    capAlert.hidden = false;
    capAlert.textContent = t.cappedNote
      .replace('{req}', String(res.requestedLtvPct))
      .replace('{eff}', res.effectiveLtvPct.toFixed(1))
      .replace('{cap}', (res.cap.maxLoanHkd / 1000000).toFixed(2));
  } else {
    capAlert.hidden = true;
  }

  // Breakdown cells
  el('valEffLtv').textContent = `${res.effectiveLtvPct.toFixed(1)}% · ${formatMillions(res.baseLoanHkd)}`;
  el('valUpfront').textContent = formatMillions(res.upfrontCashHkd);

  if (res.effectiveLtvPct <= 70.0001 || res.config.buyerMode === 'nonSelfUse') {
    el('valMip').textContent = t.mipExempt;
    el('valMipNote').textContent = '';
  } else if (res.mipRatePct === 0) {
    el('valMip').textContent = t.mipWaived;
    el('valMipNote').textContent = '';
  } else {
    el('valMip').textContent = `${formatHkd(res.mipFeeHkd)} (${res.mipRatePct.toFixed(2)}%)`;
    el('valMipNote').textContent = res.config.financeMip ? t.mipFinancedNote : t.mipUpfrontNote;
  }

  el('valMinIncome').textContent = formatHkd(res.minIncome50Hkd);

  el('plus2Line').textContent = t.plus2Ref
    .replace('{pmt}', formatHkd(res.monthlyPlus2Hkd))
    .replace('{dti}', res.dtiPlus2Pct.toFixed(1));

  // Segmented active states
  const priceM = +(state.priceHkd / 1000000).toFixed(2);
  for (const btn of document.querySelectorAll('[data-price]')) {
    btn.setAttribute('aria-pressed', String(Math.abs(Number(btn.dataset.price) - priceM) < 0.01));
  }
  for (const btn of document.querySelectorAll('[data-ltv]')) {
    const raw = btn.dataset.ltv;
    const isSelected = raw === String(state.targetLtvPct);
    btn.setAttribute('aria-pressed', String(isSelected));
    if (raw !== 'max') {
      btn.classList.toggle('over-cap', Number(raw) > res.cap.maxLtvPct + 0.01);
    }
  }
  for (const btn of document.querySelectorAll('[data-buyer]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.buyer === state.buyerMode));
  }
  for (const btn of document.querySelectorAll('[data-mip-pay]')) {
    const val = btn.dataset.mipPay === 'finance';
    btn.setAttribute('aria-pressed', String(val === state.financeMip));
  }
  for (const btn of document.querySelectorAll('[data-tenor]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.tenor) === state.tenorYears));
  }

  // Sync inputs without clobbering active typing
  const priceEl = el('price');
  if (document.activeElement !== priceEl) priceEl.value = String(+(state.priceHkd / 1000000).toFixed(2));
  el('priceRange').value = String(Math.min(30, Math.max(2, state.priceHkd / 1000000)));
  const rateEl = el('rate');
  if (document.activeElement !== rateEl) rateEl.value = String(state.ratePct);
  const incEl = el('income');
  if (document.activeElement !== incEl) incEl.value = String(state.monthlyIncomeHkd);
  const debtEl = el('otherDebt');
  if (document.activeElement !== debtEl) debtEl.value = String(state.otherDebtHkd);

  renderDtiGauge(res);
  renderMatrix(res);
}

// Event wiring
function setPriceMillions(m) {
  state = normalizeConfig({ ...state, priceHkd: Math.round(m * 1000000) });
  saveState();
  render();
}

for (const btn of document.querySelectorAll('[data-price]')) {
  btn.onclick = () => setPriceMillions(Number(btn.dataset.price));
}
el('priceDown').onclick = () => setPriceMillions(Math.max(1, state.priceHkd / 1000000 - 0.5));
el('priceUp').onclick = () => setPriceMillions(Math.min(100, state.priceHkd / 1000000 + 0.5));
el('price').oninput = () => {
  const v = Number(el('price').value);
  if (Number.isFinite(v) && v >= 1) setPriceMillions(v);
};
el('price').onblur = () => { el('price').value = String(+(state.priceHkd / 1000000).toFixed(2)); };
el('priceRange').oninput = () => setPriceMillions(Number(el('priceRange').value));

for (const btn of document.querySelectorAll('[data-ltv]')) {
  btn.onclick = () => {
    const raw = btn.dataset.ltv;
    state = normalizeConfig({ ...state, targetLtvPct: raw === 'max' ? 'max' : Number(raw) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-buyer]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, buyerMode: btn.dataset.buyer });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-mip-pay]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, financeMip: btn.dataset.mipPay === 'finance' });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-tenor]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, tenorYears: Number(btn.dataset.tenor) });
    saveState();
    render();
  };
}

function setRate(r) {
  state = normalizeConfig({ ...state, ratePct: r });
  saveState();
  render();
}
el('rateDown').onclick = () => setRate(Math.max(0, state.ratePct - 0.25));
el('rateUp').onclick = () => setRate(Math.min(15, state.ratePct + 0.25));
el('rate').oninput = () => {
  const v = Number(el('rate').value);
  if (Number.isFinite(v) && v >= 0) setRate(v);
};
el('rate').onblur = () => { el('rate').value = String(state.ratePct); };

function setIncome(v) {
  state = normalizeConfig({ ...state, monthlyIncomeHkd: v });
  saveState();
  render();
}
el('incomeDown').onclick = () => setIncome(Math.max(1000, state.monthlyIncomeHkd - 5000));
el('incomeUp').onclick = () => setIncome(Math.min(5000000, state.monthlyIncomeHkd + 5000));
el('income').oninput = () => {
  const v = Number(el('income').value);
  if (Number.isFinite(v) && v >= 1000) setIncome(v);
};
el('income').onblur = () => { el('income').value = String(state.monthlyIncomeHkd); };

function setOtherDebt(v) {
  state = normalizeConfig({ ...state, otherDebtHkd: v });
  saveState();
  render();
}
el('debtDown').onclick = () => setOtherDebt(Math.max(0, state.otherDebtHkd - 1000));
el('debtUp').onclick = () => setOtherDebt(Math.min(2000000, state.otherDebtHkd + 1000));
el('otherDebt').oninput = () => {
  const v = Number(el('otherDebt').value);
  if (Number.isFinite(v) && v >= 0) setOtherDebt(v);
};
el('otherDebt').onblur = () => { el('otherDebt').value = String(state.otherDebtHkd); };

function buildSummaryText() {
  const code = currentLang();
  const t = messages[code];
  const res = computeMortgage(state);
  const buyerLabel = res.config.buyerMode === 'firstTime'
    ? t.buyerFirstTime
    : res.config.buyerMode === 'nonFirstTime' ? t.buyerNonFirst : t.buyerNonSelf;
  const statusLabel = res.status === 'pass' ? t.statusPass : res.status === 'near' ? t.statusNear : t.statusFail;
  const mipLabel = res.mipFeeHkd > 0
    ? `${formatHkd(res.mipFeeHkd)} (${res.mipRatePct.toFixed(2)}%)`
    : (res.effectiveLtvPct > 70 && res.config.buyerMode === 'firstTime' ? t.mipWaived : t.mipExempt);
  return t.summaryTemplate
    .replace('{buyer}', buyerLabel)
    .replace('{price}', (res.config.priceHkd / 1000000).toFixed(2))
    .replace('{ltv}', res.effectiveLtvPct.toFixed(1))
    .replace('{baseLoan}', formatMillions(res.baseLoanHkd))
    .replace('{mip}', mipLabel)
    .replace('{totalLoan}', formatMillions(res.totalLoanHkd))
    .replace('{upfront}', formatMillions(res.upfrontCashHkd))
    .replace('{rate}', res.config.ratePct.toFixed(2))
    .replace('{yrs}', String(res.config.tenorYears))
    .replace('{pmt}', formatHkd(res.monthlyMortgageHkd))
    .replace('{dti}', res.dtiPct.toFixed(1))
    .replace('{status}', statusLabel);
}

el('share').onclick = async () => {
  const t = messages[currentLang()];
  const text = buildSummaryText();
  const shareUrl = location.protocol === 'file:' ? undefined : location.origin + location.pathname;
  try {
    if (typeof navigator.share === 'function') {
      await navigator.share({ title: t.appTitle, text, ...(shareUrl ? { url: shareUrl } : {}) });
      return;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
  }
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.shareCopied);
      return;
    }
  } catch {}
  showToast(t.shareFailed);
};

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const text = buildSummaryText();
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
