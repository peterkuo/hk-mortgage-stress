# hk-mortgage-stress 接手紀錄

## 專案定位與地區標記
- **產品名稱**：香港按揭成數與按保保費（HK Mortgage LTV & MIP）
- **Slug / Intended Repo**：`hk-mortgage-stress` / `peterkuo/hk-mortgage-stress`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`HK`**（公開清單 `webApps` 標記 `data-region="HK"`）。
- **語系政策**：Beta 期產品內文 UI 提供 `zh-TW`（支援 `zh-HK`/`zh-MO`/`zh-Hant`）＋ `en`（其餘語系回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附香港地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置零 CDN 單檔 `offline.html`。
- `offline.html` 僅保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback` 兩項白名單外部連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs hk-mortgage-stress --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs hk-mortgage-stress
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **本機狀態**：已完成 `git init -b main` 與乾淨本機提交，並登記 Local 清單（`catalog.mjs --add hk-mortgage-stress "HK Mortgage LTV & MIP"`）。
- **待辦交接**：**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（預期遠端 `peterkuo/hk-mortgage-stress`，Pages 網址 `https://peterkuo.github.io/hk-mortgage-stress/`，公開清單標記 `data-region="HK"` 與 `Beta`）。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`app-192.png`、`app-512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，同步產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` HKMA 成數上限／HKMC MIP 表 3 與表 4／50% DTI 計算驗證、`(A)` 類 `zh-TW`+`en` 語系回退、18 語系 `directory-names.json`、`#moreApps` 與 `#feedback` 離線白名單、SW 一致性與控件 ID 綁定）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs hk-mortgage-stress --strict`：PASS（0 error(s), 0 warn(s)）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs hk-mortgage-stress`：PASS（5/5 gates，於 `concurrency-gate` 槽位保護下完成並釋放槽位）
- 無頭 Edge 深度 DOM 與互動檢查（`1280x800` 與 `390x844`、`file://offline.html`、`zh-TW`/`en` 切換、90% LTV 切換、Reset + Undo、`?` 彈窗 `#moreApps`）：ALL PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px、0 console/runtime error）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律、稅務或財務意見」。
- 模型依據：香港金管局（HKMA）2024 年 10 月 16 日起統一之 70% 標準按揭成數上限、50% 供款與入息比率（DSR/DTI）上限（+2% 壓力測試已暫停），以及香港按證保險公司（HKMC）按保計劃表 3（首置自住最高 90%、≤1,500 萬 75% 免保費）與表 4（非首置／1,500–1,715 萬最高 80% 並限借 1,200 萬）一次付清保費率。

## 已知限制與下一步
- 轉正（移除 `Beta`）前須補齊全 18 語系 UI 翻譯與 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T20:25:06.519Z
- **GitHub 儲存庫**：https://github.com/peterkuo/hk-mortgage-stress（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/hk-mortgage-stress/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs hk-mortgage-stress --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
