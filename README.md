# HK Mortgage LTV & MIP (`hk-mortgage-stress`)

**Live App**: https://peterkuo.github.io/hk-mortgage-stress/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable Hong Kong mortgage calculator (`HK` region only). Checks HKMA standard 70% LTV caps, HKMC Mortgage Insurance Programme (MIP) 80–90% LTV caps & single premium tables, and the 50% Debt-to-Income (DTI / DSR) ratio locally in your browser.

> **Disclaimer**: For local estimation reference only — not official legal, tax, or financial advice. Incorporates HKMA's Oct 16, 2024 unified 70% LTV & 50% DSR rules (with +2% stress test suspended) and HKMC MIP Table 3 / Table 4 single premium schedules for 2025–2026.

## Features

- **HKMA LTV & HKMC MIP Cap Engine**: Automatically applies Hong Kong's post-Oct 2024 LTV caps across all property value brackets (`≤HK$10M` 90% FT, `HK$10M–11.25M` max `HK$9M`, `HK$11.25M–15M` 80%, `HK$15M–17.15M` max `HK$12M`, `>HK$17.15M` 70% standard) and buyer profiles (`First-time Self-use`, `Non-first-time Self-use`, `Investment / Corporate`).
- **MIP Single Premium Calculation**: Computes exact Table 3 (first-time buyer, including 75% tier waiver up to HK$15M) and Table 4 rates across 10/15/20/25/30-year tenors, supporting both financing MIP into the loan and paying upfront.
- **50% DTI Check & +2% Sensitivity**: Visual SVG DTI ratio bar against the 50% HKMA cap, minimum required monthly income calculation, and informational `+2%` interest rate sensitivity reference.
- **100% Local & Offline**: All numbers stay in `localStorage` on your device. Zero uploads, zero runtime CDN dependencies.
- **Languages**: Supports Traditional Chinese (`zh-TW` / `zh-HK`) and English (`en`) UI per `(A)`-class region-specific Beta rules (`HK`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/hk-mortgage-stress/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
