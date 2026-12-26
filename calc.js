'use strict';

// Hong Kong Mortgage LTV, HKMC MIP Premium & 50% DTI Engine (2025-2026 rules, post-Oct 16, 2024)
// Pure local estimation model. All currency amounts in HKD.

const TENOR_BUCKETS = Object.freeze([10, 15, 20, 25, 30]);

// HKMC MIP Single Premium Table 3 (First-time self-use buyer, Floating Rate, <= HK$15M)
// Rates are % of base loan amount (includes standard 35% discount per HKMC schedule).
// 70-75% tier waived (0.00%) for eligible first-time buyers up to HK$15M.
const MIP_TABLE_3 = Object.freeze({
  75: { 10: 0.00, 15: 0.00, 20: 0.00, 25: 0.00, 30: 0.00 },
  80: { 10: 0.60, 15: 0.71, 20: 0.90, 25: 0.97, 30: 1.09 },
  85: { 10: 1.01, 15: 1.20, 20: 1.46, 25: 1.57, 30: 1.64 },
  90: { 10: 1.46, 15: 1.72, 20: 2.08, 25: 2.35, 30: 2.50 }
});

// HKMC MIP Single Premium Table 4 (Non-first-time self-use buyer, or > HK$15M up to HK$17.15M, Floating Rate)
// Max 80% LTV (subject to HK$12M cap above HK$15M).
const MIP_TABLE_4 = Object.freeze({
  75: { 10: 0.15, 15: 0.15, 20: 0.15, 25: 0.15, 30: 0.15 },
  80: { 10: 0.75, 15: 0.86, 20: 1.05, 25: 1.12, 30: 1.24 }
});

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

function tenorBucket(years) {
  const y = Number(years);
  for (const b of TENOR_BUCKETS) {
    if (y <= b) return b;
  }
  return 30;
}

function normalizeConfig(raw = {}) {
  const priceHkd = clamp(Math.round(Number(raw.priceHkd) || 8000000), 1000000, 100000000);
  const targetLtvPct = raw.targetLtvPct === 'max'
    ? 'max'
    : clamp(Number(raw.targetLtvPct) || 80, 10, 90);
  const buyerMode = ['firstTime', 'nonFirstTime', 'nonSelfUse'].includes(raw.buyerMode)
    ? raw.buyerMode
    : 'firstTime';
  const financeMip = raw.financeMip !== false;
  const ratePct = clamp(Math.round((Number(raw.ratePct) || 3.5) * 100) / 100, 0, 15);
  const tenorYears = TENOR_BUCKETS.includes(Number(raw.tenorYears)) ? Number(raw.tenorYears) : 30;
  const monthlyIncomeHkd = clamp(Math.round(Number(raw.monthlyIncomeHkd) || 65000), 1000, 5000000);
  const otherDebtHkd = clamp(Math.round(Number(raw.otherDebtHkd) || 0), 0, 2000000);

  return {
    priceHkd,
    targetLtvPct,
    buyerMode,
    financeMip,
    ratePct,
    tenorYears,
    monthlyIncomeHkd,
    otherDebtHkd
  };
}

/**
 * Computes HKMA standard LTV & HKMC MIP maximum loan cap for a given property price and buyer profile.
 * Post-Oct 16, 2024 rules:
 * - Standard HKMA LTV cap: 70% for all residential & non-residential properties.
 * - First-time self-use MIP:
 *   <= 10M: 90%
 *   10M < P < 11.25M: max loan HK$9M (80%-90%)
 *   11.25M <= P <= 15M: 80%
 *   15M < P <= 17.15M: max loan HK$12M (70%-80%)
 *   > 17.15M: 70% (standard HKMA)
 * - Non-first-time self-use MIP:
 *   <= 15M: 80%
 *   15M < P <= 17.15M: max loan HK$12M (70%-80%)
 *   > 17.15M: 70%
 * - Non-self-use / Corporate: 70% across all prices (no MIP).
 */
function getMaxLoanCap(priceHkd, buyerMode = 'firstTime') {
  const p = Math.max(1000000, Number(priceHkd) || 8000000);

  if (buyerMode === 'nonSelfUse') {
    const maxLoanHkd = Math.round(p * 0.70);
    return {
      maxLoanHkd,
      maxLtvPct: 70,
      tierKey: 'standard70',
      mipEligible: false,
      loanCapFixed: null
    };
  }

  if (p > 17150000) {
    return {
      maxLoanHkd: Math.round(p * 0.70),
      maxLtvPct: 70,
      tierKey: 'over1715',
      mipEligible: false,
      loanCapFixed: null
    };
  }

  if (p > 15000000) {
    const maxLoanHkd = Math.min(Math.round(p * 0.80), 12000000);
    return {
      maxLoanHkd,
      maxLtvPct: (maxLoanHkd / p) * 100,
      tierKey: 'band15to1715',
      mipEligible: true,
      loanCapFixed: 12000000
    };
  }

  if (buyerMode === 'nonFirstTime') {
    return {
      maxLoanHkd: Math.round(p * 0.80),
      maxLtvPct: 80,
      tierKey: 'band1125to15',
      mipEligible: true,
      loanCapFixed: null
    };
  }

  // First-time self-use buyer
  if (p <= 10000000) {
    return {
      maxLoanHkd: Math.round(p * 0.90),
      maxLtvPct: 90,
      tierKey: 'upTo10M',
      mipEligible: true,
      loanCapFixed: null
    };
  }

  if (p < 11250000) {
    const maxLoanHkd = 9000000;
    return {
      maxLoanHkd,
      maxLtvPct: (maxLoanHkd / p) * 100,
      tierKey: 'band10to1125',
      mipEligible: true,
      loanCapFixed: 9000000
    };
  }

  return {
    maxLoanHkd: Math.round(p * 0.80),
    maxLtvPct: 80,
    tierKey: 'band1125to15',
    mipEligible: true,
    loanCapFixed: null
  };
}

/**
 * Looks up HKMC MIP single premium rate (% of base loan) for effective LTV, buyer mode, property price, and tenor.
 */
function getMipRatePct(ltvPct, buyerMode, priceHkd, tenorYears) {
  if (ltvPct <= 70.0001 || buyerMode === 'nonSelfUse' || priceHkd > 17150000) {
    return { ratePct: 0, tableName: null, ltvBand: null };
  }

  const bucket = tenorBucket(tenorYears);
  const useTable3 = buyerMode === 'firstTime' && priceHkd <= 15000000;
  const table = useTable3 ? MIP_TABLE_3 : MIP_TABLE_4;
  const tableName = useTable3 ? 'Table 3' : 'Table 4';

  let ltvBand;
  if (ltvPct <= 75.0001) ltvBand = 75;
  else if (ltvPct <= 80.0001) ltvBand = 80;
  else if (useTable3 && ltvPct <= 85.0001) ltvBand = 85;
  else if (useTable3) ltvBand = 90;
  else ltvBand = 80; // Table 4 caps at 80%

  const ratePct = table[ltvBand]?.[bucket] ?? 0;
  return { ratePct, tableName, ltvBand };
}

function calcMonthlyPayment(principalHkd, annualRatePct, tenorYears) {
  const p = Math.max(0, Number(principalHkd) || 0);
  const n = Math.max(1, Math.round(Number(tenorYears) || 30) * 12);
  if (p === 0) return 0;
  const r = Math.max(0, Number(annualRatePct) || 0) / 100 / 12;
  if (r === 0) return p / n;
  const factor = Math.pow(1 + r, n);
  return (p * r * factor) / (factor - 1);
}

function computeMortgage(rawConfig) {
  const config = normalizeConfig(rawConfig);
  const cap = getMaxLoanCap(config.priceHkd, config.buyerMode);

  const requestedLtvPct = config.targetLtvPct === 'max' ? cap.maxLtvPct : config.targetLtvPct;
  const requestedLoanHkd = Math.round(config.priceHkd * (requestedLtvPct / 100));
  const cappedByRule = config.targetLtvPct !== 'max' && requestedLoanHkd > cap.maxLoanHkd + 1;

  const baseLoanHkd = Math.min(requestedLoanHkd, cap.maxLoanHkd);
  const effectiveLtvPct = (baseLoanHkd / config.priceHkd) * 100;
  const downPaymentHkd = config.priceHkd - baseLoanHkd;

  const mipInfo = getMipRatePct(effectiveLtvPct, config.buyerMode, config.priceHkd, config.tenorYears);
  const mipFeeHkd = Math.round(baseLoanHkd * (mipInfo.ratePct / 100));
  const needsMip = effectiveLtvPct > 70.0001 && config.buyerMode !== 'nonSelfUse';

  const totalLoanHkd = config.financeMip ? baseLoanHkd + mipFeeHkd : baseLoanHkd;
  const upfrontCashHkd = config.financeMip ? downPaymentHkd : downPaymentHkd + mipFeeHkd;

  const monthlyMortgageHkd = calcMonthlyPayment(totalLoanHkd, config.ratePct, config.tenorYears);
  const totalMonthlyDebtHkd = monthlyMortgageHkd + config.otherDebtHkd;
  const dtiPct = (totalMonthlyDebtHkd / config.monthlyIncomeHkd) * 100;

  const maxDebt50Hkd = config.monthlyIncomeHkd * 0.50;
  const headroomMonthlyHkd = maxDebt50Hkd - totalMonthlyDebtHkd;
  const minIncome50Hkd = Math.ceil(totalMonthlyDebtHkd / 0.50);

  // +2% rate sensitivity reference (HKMA suspended mandatory +2% stress test in 2024)
  const monthlyPlus2Hkd = calcMonthlyPayment(totalLoanHkd, config.ratePct + 2, config.tenorYears);
  const dtiPlus2Pct = ((monthlyPlus2Hkd + config.otherDebtHkd) / config.monthlyIncomeHkd) * 100;

  let status = 'pass';
  if (dtiPct > 50.001) status = 'fail';
  else if (dtiPct > 45) status = 'near';

  return {
    config,
    cap,
    requestedLtvPct,
    requestedLoanHkd,
    cappedByRule,
    baseLoanHkd,
    effectiveLtvPct,
    downPaymentHkd,
    needsMip,
    mipRatePct: mipInfo.ratePct,
    mipTable: mipInfo.tableName,
    mipLtvBand: mipInfo.ltvBand,
    mipFeeHkd,
    totalLoanHkd,
    upfrontCashHkd,
    monthlyMortgageHkd,
    totalMonthlyDebtHkd,
    dtiPct,
    maxDebt50Hkd,
    headroomMonthlyHkd,
    minIncome50Hkd,
    monthlyPlus2Hkd,
    dtiPlus2Pct,
    status
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    TENOR_BUCKETS,
    MIP_TABLE_3,
    MIP_TABLE_4,
    normalizeConfig,
    getMaxLoanCap,
    getMipRatePct,
    calcMonthlyPayment,
    computeMortgage
  };
}
