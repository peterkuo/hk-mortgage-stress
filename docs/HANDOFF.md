# hk-mortgage-stress 接手紀錄

## 專案定位與地區標記
- **產品名稱**：香港按揭成數與供款入息比試算（HK Mortgage LTV & DSR）
- **Slug / Repo**：`hk-mortgage-stress` / `peterkuo/hk-mortgage-stress`
- **地區分類**：**(A) 類硬法規地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`HK`**（公開清單 `webApps` 標記 `data-region="HK"`）。
- **語系政策**：UI 支援香港繁體（`zh-HK`，預設）、台灣繁體（`zh-TW`）與英文（`en`）；`tools/directory-names.json` 保留完整 18 語系簡短名稱。
- **目前版本**：`v004`（`calculator-kit v1.2` / `v1.1.0-shell` 鎖定外殼）。
- **測試範圍**：見 [tools/test-profile.json](../tools/test-profile.json)（`status: confirmed`, `checkedVersion: v004`）。

## 法規與核心修正（T3-LOW #21 · `v004`）
- 依據 [docs/LAW-SPEC.md](./LAW-SPEC.md)（`R0-VERIFIED`，法規有效窗 `2024-10-16` 至 `2026-12-31`，`reviewDue: 2027-01-01`）：
  1. 完整升級至 `calculator-kit v1.2`（`v1.1.0-shell` + `shell.lock.json`），所有運算單一真相編譯自 `tools/calculator-kit/descriptor.json`（整數分 `HALF_UP` + `finance.amortization`）。
  2. 修正舊版 `calc.js` 對 `0%` 利率誤以 falsy fallback 覆寫為 `3.5%` 的缺陷；現精確支援 `0.00%` 直線攤還（`loan / n`）。
  3. 修正舊版 `tenorYears` 將非 `[10, 15, 20, 25, 30]` 年期強制跳回 `30` 年的缺陷；現完整支援 `1–30` 年任意整數年期。
  4. 嚴格落實 HKMA 2024-10-16 統一之 `70%` LTV 基準上限、`50%` DSR 上限與暫停強制 `+200 bps` 壓力測試（`+200 bps` 僅作參考敏感度顯示）。
  5. 建立 34 題獨立手算 Oracle（`tools/oracles/compact.json` → `index.json` + `r230-probes.json`）並全數通過 `calc.js` 與原生 descriptor 雙層驗證。

## 驗證指令
```sh
node C:\projects\webApp\webapp-kit\tools\run-all-gates.mjs hk-mortgage-stress --out-dir <scratchDir>
```

## GitHub 發布紀錄
- **儲存庫**：https://github.com/peterkuo/hk-mortgage-stress（Public，分支 `main`）
- **正式網址**：https://peterkuo.github.io/hk-mortgage-stress/
- **版本歷程**：
  - `v001` (2026-12-26)：首發 Beta 上線。
  - `v002` (2026-12-27)：補齊 R105/R154 CSS 防護。
  - `v003` (2027-01-01)：說明彈窗新增分享鍵與歷史版本歸檔。
  - `v004` (2027-01-01)：T3-LOW #21 完整升級 `calculator-kit v1.2`（`v1.1.0-shell`）、修正 `0%` 利率與任意 `1–30` 年期法規缺口、34 題獨立 Oracle 與 8/8 硬閘門全綠。
