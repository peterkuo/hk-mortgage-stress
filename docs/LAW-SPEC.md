# LAW-SPEC: Hong Kong HKMA Mortgage LTV & DSR Affordability (`hk-mortgage-stress`)

## 1. Metadata & Effective Window
- **App Slug**: `hk-mortgage-stress`
- **Jurisdiction**: Hong Kong SAR (HK)
- **Statute / Scheme**: Hong Kong Monetary Authority (HKMA) Countercyclical Macroprudential Measures for Property Mortgage Loans (70% LTV cap, 50% DSR cap, suspended +200 bps interest rate stress test)
- **Active Law Window**: `2024-10-16` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: HKD (HK$); monthly amortization payment and DSR% rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Hong Kong Monetary Authority (HKMA) | Countercyclical Macroprudential Measures for Property Mortgage Loans (70% LTV & 50% DSR Standardization, Oct 2024 – 2026) | https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/10/20241016-3/ |
| S2 | Hong Kong Monetary Authority (HKMA) | Suspension of Interest Rate Stress Testing Requirement (Effective Feb 28, 2024) | https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/02/20240228-3/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `propertyPriceHkd` | number | `> 0` | `8000000` | Property purchase price or valuation in HKD. |
| `ltvPct` | number | `0..100` | `70` | Loan-to-Value ratio (%). HKMA baseline cap is `70%` without Mortgage Insurance Programme (MIP). |
| `annualRatePct` | number | `>= 0` | `3.5` | Effective annual mortgage interest rate (%). |
| `tenureYears` | integer | `1..30` | `30` | Mortgage repayment tenure in years (HKMA standard cap `30` years). |
| `monthlyIncomeHkd` | number | `> 0` | `60000` | Gross monthly household income in HKD. |

### 3.2 Core Statutory Constants (HKMA 2026)
1. **Standardized Maximum LTV Ratio**: **`70%`** across residential and non-residential properties (without HKMC MIP, S1).
2. **Standardized Maximum DSR Limit**: **`50%`** (`monthlyPayment / monthlyIncomeHkd <= 0.50`, S1).
3. **Interest Rate Stress Test**: **Suspended** since `2024-02-28` (no mandatory +200 bps stress-test hurdle under HKMA baseline, S2).

### 3.3 Exact Calculation Algorithm
```text
loanHkd = round0(propertyPriceHkd * (ltvPct / 100))
r = annualRatePct / 100 / 12
n = tenureYears * 12
monthlyPayment = (r > 0) ? round2(loanHkd * (r * (1 + r)^n) / ((1 + r)^n - 1)) : round2(loanHkd / n)
dsrPct = round2((monthlyPayment / monthlyIncomeHkd) * 100)
passLtv = (ltvPct <= 70)
passDsr = (dsrPct <= 50)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (HK$8M @ 70% LTV, 3.5%, 30y, HK$60k income -> DSR 41.91% PASS)**: `propertyPriceHkd=8000000, ltvPct=70, annualRatePct=3.5, tenureYears=30, monthlyIncomeHkd=60000, loanHkd=5600000, monthlyPayment=25146.5, dsrPct=41.91, passLtv=true, passDsr=true` (S1).
2. **Case 2 (Same loan, HK$50k income -> DSR 50.29% FAIL)**: `propertyPriceHkd=8000000, ltvPct=70, annualRatePct=3.5, tenureYears=30, monthlyIncomeHkd=50000, loanHkd=5600000, monthlyPayment=25146.5, dsrPct=50.29, passLtv=true, passDsr=false` (S1).
3. **Case 3 (LTV 75% without MIP -> passLtv=false)**: `propertyPriceHkd=8000000, ltvPct=75, annualRatePct=3.5, tenureYears=30, monthlyIncomeHkd=80000, loanHkd=6000000, monthlyPayment=26942.68, dsrPct=33.68, passLtv=false, passDsr=true` (S1).
4. **Case 4 (HK$15M @ 70% LTV, 4.0%, 30y, HK$100k income -> DSR 50.13% FAIL)**: `propertyPriceHkd=15000000, ltvPct=70, annualRatePct=4, tenureYears=30, monthlyIncomeHkd=100000, loanHkd=10500000, monthlyPayment=50128.61, dsrPct=50.13, passLtv=true, passDsr=false` (S1).
5. **Case 5 (HK$5M @ 60% LTV, 3.5%, 25y, HK$40k income -> DSR 37.55% PASS)**: `propertyPriceHkd=5000000, ltvPct=60, annualRatePct=3.5, tenureYears=25, monthlyIncomeHkd=40000, loanHkd=3000000, monthlyPayment=15018.71, dsrPct=37.55, passLtv=true, passDsr=true` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified HKMA 2026 standardized 70% LTV cap, 50% DSR cap, and suspended +200 bps stress test across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | r0-auditor-p2t1b1 | `implementation-bug` | Read-only audit vs `calc.js`: HKMA 70% LTV / 50% DSR / suspended stress test match, but falsy fallback on `raw.ratePct` breaks `0%` rate and `tenorYears` snaps arbitrary tenures to 30 (`MISMATCH`). | S1, S2 |
| 2027-01-01 | t3-low-remediation | `verified-enacted-in-force` | Upgraded to `calculator-kit v1.2` (`v1.1.0-shell`) with single-source-of-truth `descriptor.json` using exact integer-cent `HALF_UP` arithmetic and `finance.amortization`; fixed `0.00%` interest rate (no fallback to `3.5%`) and full arbitrary integer `1..30` year tenures (no snapping to `30`); verified 34 independent hand-calculated Oracles + 8/8 hard gates. | S1, S2 |
