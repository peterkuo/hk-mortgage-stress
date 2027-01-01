# HK Mortgage LTV & DSR (`hk-mortgage-stress`)

**Live App**: https://peterkuo.github.io/hk-mortgage-stress/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable Hong Kong mortgage affordability calculator (`HK` region only), built on `calculator-kit v1.2` (`v1.1.0-shell`) with exact integer-cent `HALF_UP` amortization.

> **Disclaimer**: For local estimation reference only — not official legal, tax, or financial advice. Incorporates HKMA's Oct 16, 2024 standardized 70% LTV cap, 50% Debt Servicing Ratio (DSR) limit, and Feb 28, 2024 suspension of the mandatory +200 bps interest rate stress test.

## Features

- **HKMA 70% LTV & 50% DSR Engine**: Evaluates loan principal (rounded to whole HKD), down payment, monthly amortization payment, total monthly debt (including optional other debt), DSR ratio, monthly headroom, and minimum required household income.
- **Exact 0% Rate & 1–30 Year Tenure Support**: Supports `0.00%` interest-free straight-line repayment (`loan / n`) and any integer tenure from `1` to `30` years without bucket snapping.
- **+200 bps Sensitivity Reference**: Displays informational +200 bps payment and DSR while keeping the statutory 50% DSR pass/fail strictly on the actual mortgage rate (reflecting HKMA's Feb 2024 stress-test suspension).
- **100% Local & Offline**: Opt-in localStorage V2 persistence, CSV export with formula-injection protection, clean A4 print layout, and standalone SHA-256 CSP `offline.html`.
- **Languages**: Traditional Chinese (`zh-HK` default, `zh-TW`) and English (`en`).

## Verification

```sh
node --test tools/verify.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [LAW-SPEC](docs/LAW-SPEC.md) · [Handoff](docs/HANDOFF.md)
