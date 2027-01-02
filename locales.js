'use strict';

const messages = {
  'zh-HK': {
    title: '香港按揭成數與供款入息比試算 (HKMA 2026)',
    skipToMain: '跳至試算表單',
    appName: '香港按揭成數與 DSR 試算',
    appSub: '金管局 70% 成數 · 50% 供款入息比 · 暫停 +2% 壓測',
    langLabel: '語言',
    offlineSave: '離線版',
    offlineTitle: '下載單檔離線版 HTML（Ctrl+S）',
    about: '關於',
    close: '關閉',
    lawBadge: '香港金管局 HKMA（2024-10-16 起統一 70% LTV 上限 · 50% DSR 上限 · +200 基點壓測已暫停）',
    msPmt: '每月供款',
    msDsr: '供款入息比',
    msLoan: '按揭貸款額',
    inputsHeading: '按揭條件與家庭入息',
    resetBtn: '重設',
    presetStd8m: '標準 $800萬',
    presetDsrFail: '月入 $5萬',
    presetHighLtv: '75% 成數',
    presetLux15m: '豪宅 $1500萬',
    lblPrice: '物業樓價／估值（HK$）',
    hintPrice: '請輸入正數港元金額（0.01–1,000,000,000，不加逗號）。',
    lblLtv: '按揭成數 LTV（%）',
    hintLtv: '0–100%；金管局免按保基準上限 70%。',
    lblRate: '按揭年利率（%）',
    hintRate: '支援 0%（免息直線攤還）至 50%。',
    lblTenure: '還款年期（年）',
    hintTenure: '1–30 年任意整數（金管局標準上限 30 年）。',
    lblIncome: '家庭總月入（HK$）',
    hintIncome: '供款與入息比率（DSR）上限為 50%。',
    lblOtherDebt: '其他每月債務供款（HK$）',
    hintOtherDebt: '選填（預設 0.00）；汽車貸款、私人貸款或信用卡分期將計入 50% DSR。',
    saveToggle: '在此瀏覽器保存設定',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: 'HKMA 按揭與 DSR 審查結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiPmt: '每月按揭供款',
    kpiDsr: '供款入息比 (DSR)',
    kpiLoan: '按揭貸款額',
    kpiDown: '首期金額',
    breakdownHeading: '金管局 70% LTV、50% DSR 與攤還明細',
    rowLoan: '按揭貸款額（四捨五入至整數港元）',
    rowDown: '首期金額（樓價 − 貸款額）',
    rowLtvCheck: '金管局 70% 標準成數審查',
    rowMonthlyPmt: '每月按揭供款（本息攤還）',
    rowTotalDebt: '每月總供款（按揭＋其他債務）',
    rowDsrCheck: '金管局 50% DSR 上限審查',
    rowMaxDebt: '50% DSR 每月最高可承擔供款',
    rowHeadroom: '每月 DSR 寬裕度／超出額',
    rowMinIncome: '通過 50% DSR 最低家庭月入',
    rowTotalInterest: '全期總利息支出',
    rowTotalRepay: '全期本息總還款額',
    rowStressRef: '+200 基點利率敏感度參考（壓測已暫停）',
    statusPassAll: '通過金管局基準審查（LTV ≤ 70% 且 DSR ≤ 50%）',
    statusLtvOver: 'LTV 超過 70% 金管局基準（須申請 HKMC 按揭保險）；DSR 通過',
    statusDsrOver: 'DSR 超出 50% 金管局上限（LTV 符合 70% 基準）',
    statusBothOver: 'LTV 超過 70% 且 DSR 超出 50% 金管局上限',
    passText: '通過',
    failLtvText: '超出 70%（須另辦按保 MIP）',
    failDsrText: '超出 50% 上限',
    headroomOk: '寬裕',
    headroomOver: '超出',
    errInvalidInput: '輸入無效，請檢查標示欄位。',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製以下內容：',
    copiedOk: '已複製試算摘要。',
    csvOk: '已匯出 CSV 檔案。',
    shareOk: '已複製分享連結。',
    undoNotice: '已重設為預設值。',
    undoBtn: '復原',
    clearFailedNotice: '無法清除瀏覽器儲存資料，請重試。',
    retryClear: '重試清除',
    corruptNotice: '已存資料損毀或格式不符，目前使用預設值。',
    recoverDefaults: '修復儲存',
    clearCorruptOnly: '僅清除異常資料',
    resetInputsToo: '清除並重設表單',
    conflictNotice: '偵測到其他分頁已更新已存資料。',
    reloadLatest: '載入最新資料',
    overwriteSaved: '以目前內容覆蓋',
    sourcesHeading: '法規依據（HKMA 2024–2026）與適用範圍',
    caveatText: '本工具專為香港（HK）物業按揭試算設計，採用精確整數分（HALF_UP）運算，反映香港金融管理局 2024 年 10 月 16 日起統一之 70% 標準按揭成數上限、50% 供款與入息比率（DSR）上限，以及 2024 年 2 月 28 日起暫停強制 +200 基點壓力測試之現行規則（+200 基點數字僅作風險敏感度參考）。本試算不含 HKMC 按保保費、印花稅、律師費及銀行回贈，僅供本機試算參考，非正式法律或財務意見。',
    aboutBody: '100% 本機離線運行，所有樓價與入息資料僅保留於您的裝置。按揭運算完全依據香港金管局 2024–2026 基準規則編譯。',
    browserUpdates: '連網開啟時自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '已下載新版，下次開啟生效。',
    updateFailed: '檢查更新失敗，請稍後再試。'
  },
  'zh-TW': {
    title: '香港按揭成數與供款入息比試算 (HKMA 2026)',
    skipToMain: '跳至試算表單',
    appName: '香港按揭成數與 DSR 試算',
    appSub: '金管局 70% 成數 · 50% 供款入息比 · 暫停 +2% 壓測',
    langLabel: '語言',
    offlineSave: '離線版',
    offlineTitle: '下載單檔離線版 HTML（Ctrl+S）',
    about: '關於',
    close: '關閉',
    lawBadge: '香港金管局 HKMA（2024-10-16 起統一 70% LTV 上限 · 50% DSR 上限 · +200 基點壓測已暫停）',
    msPmt: '每月供款',
    msDsr: '供款入息比',
    msLoan: '按揭貸款額',
    inputsHeading: '按揭條件與家庭月收入',
    resetBtn: '重設',
    presetStd8m: '標準 $800萬',
    presetDsrFail: '月入 $5萬',
    presetHighLtv: '75% 成數',
    presetLux15m: '豪宅 $1500萬',
    lblPrice: '物業房價／估值（HK$）',
    hintPrice: '請輸入正數港元金額（0.01–1,000,000,000，不加逗號）。',
    lblLtv: '貸款成數 LTV（%）',
    hintLtv: '0–100%；香港金管局免按保基準上限 70%。',
    lblRate: '房貸年利率（%）',
    hintRate: '支援 0%（免息直線攤還）至 50%。',
    lblTenure: '還款年限（年）',
    hintTenure: '1–30 年任意整數（金管局標準上限 30 年）。',
    lblIncome: '家庭總月收入（HK$）',
    hintIncome: '供款與入息比率（DSR）上限為 50%。',
    lblOtherDebt: '其他每月債務還款（HK$）',
    hintOtherDebt: '選填（預設 0.00）；車貸、信貸或卡債分期將計入 50% DSR。',
    saveToggle: '在此瀏覽器保存設定',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: 'HKMA 按揭與 DSR 審查結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiPmt: '每月按揭還款',
    kpiDsr: '供款入息比 (DSR)',
    kpiLoan: '按揭貸款額',
    kpiDown: '自備款（首期）',
    breakdownHeading: '金管局 70% LTV、50% DSR 與攤還明細',
    rowLoan: '按揭貸款額（四捨五入至整數港元）',
    rowDown: '自備款（房價 − 貸款額）',
    rowLtvCheck: '金管局 70% 標準成數審查',
    rowMonthlyPmt: '每月按揭還款（本息均攤）',
    rowTotalDebt: '每月總還款（房貸＋其他債務）',
    rowDsrCheck: '金管局 50% DSR 上限審查',
    rowMaxDebt: '50% DSR 每月最高可承擔還款',
    rowHeadroom: '每月 DSR 寬裕度／超出額',
    rowMinIncome: '通過 50% DSR 最低家庭月入',
    rowTotalInterest: '全期總利息支出',
    rowTotalRepay: '全期本息總還款額',
    rowStressRef: '+200 基點利率敏感度參考（壓測已暫停）',
    statusPassAll: '通過金管局基準審查（LTV ≤ 70% 且 DSR ≤ 50%）',
    statusLtvOver: 'LTV 超過 70% 金管局基準（須申請 HKMC 按揭保險）；DSR 通過',
    statusDsrOver: 'DSR 超出 50% 金管局上限（LTV 符合 70% 基準）',
    statusBothOver: 'LTV 超過 70% 且 DSR 超出 50% 金管局上限',
    passText: '通過',
    failLtvText: '超出 70%（須另辦按保 MIP）',
    failDsrText: '超出 50% 上限',
    headroomOk: '寬裕',
    headroomOver: '超出',
    errInvalidInput: '輸入無效，請檢查標示欄位。',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製以下內容：',
    copiedOk: '已複製試算摘要。',
    csvOk: '已匯出 CSV 檔案。',
    shareOk: '已複製分享連結。',
    undoNotice: '已重設為預設值。',
    undoBtn: '復原',
    clearFailedNotice: '無法清除瀏覽器儲存資料，請重試。',
    retryClear: '重試清除',
    corruptNotice: '已存資料損毀或格式不符，目前使用預設值。',
    recoverDefaults: '修復儲存',
    clearCorruptOnly: '僅清除異常資料',
    resetInputsToo: '清除並重設表單',
    conflictNotice: '偵測到其他分頁已更新已存資料。',
    reloadLatest: '載入最新資料',
    overwriteSaved: '以目前內容覆蓋',
    sourcesHeading: '法規依據（HKMA 2024–2026）與適用範圍',
    caveatText: '本工具專為香港（HK）物業按揭試算設計，採用精確整數分（HALF_UP）運算，反映香港金融管理局 2024 年 10 月 16 日起統一之 70% 標準按揭成數上限、50% 供款與入息比率（DSR）上限，以及 2024 年 2 月 28 日起暫停強制 +200 基點壓力測試之現行規則（+200 基點數字僅作風險敏感度參考）。本試算不含 HKMC 按保保費、印花稅、律師費及銀行回贈，僅供本機試算參考，非正式法律或財務意見。',
    aboutBody: '100% 本機離線運行，所有房價與收入資料僅保留於您的裝置。按揭運算完全依據香港金管局 2024–2026 基準規則編譯。',
    browserUpdates: '連網開啟時自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '已下載新版，下次開啟生效。',
    updateFailed: '檢查更新失敗，請稍後再試。'
  },
  en: {
    title: 'HK Mortgage LTV & DSR Calculator (HKMA 2026)',
    skipToMain: 'Skip to calculator form',
    appName: 'HK Mortgage LTV & DSR',
    appSub: 'HKMA 70% LTV Cap · 50% DSR Cap · +200 bps Stress Test Suspended',
    langLabel: 'Language',
    offlineSave: 'Offline HTML',
    offlineTitle: 'Download standalone offline HTML (Ctrl+S)',
    about: 'About',
    close: 'Close',
    lawBadge: 'HKMA Baseline (Eff. 2024-10-16: 70% LTV Cap · 50% DSR Cap · +200 bps Stress Test Suspended)',
    msPmt: 'Monthly Pmt',
    msDsr: 'DSR Ratio',
    msLoan: 'Loan Amount',
    inputsHeading: 'Mortgage Terms & Household Income',
    resetBtn: 'Reset',
    presetStd8m: 'Std HK$8M',
    presetDsrFail: 'HK$50k Inc',
    presetHighLtv: '75% LTV',
    presetLux15m: 'HK$15M @ 4%',
    lblPrice: 'Property Price / Valuation (HK$)',
    hintPrice: 'Enter a positive HKD amount (0.01–1,000,000,000, no commas).',
    lblLtv: 'Loan-to-Value Ratio (%)',
    hintLtv: '0–100%; HKMA baseline cap is 70% without HKMC MIP.',
    lblRate: 'Annual Interest Rate (%)',
    hintRate: 'Supports 0% (interest-free straight-line) up to 50%.',
    lblTenure: 'Repayment Tenure (Years)',
    hintTenure: 'Any integer from 1 to 30 years (HKMA standard cap: 30 yrs).',
    lblIncome: 'Gross Monthly Income (HK$)',
    hintIncome: 'HKMA standardized Debt Servicing Ratio (DSR) cap is 50%.',
    lblOtherDebt: 'Other Monthly Debt Obligations (HK$)',
    hintOtherDebt: 'Optional (default 0.00); car loans, personal loans, or instalments count toward 50% DSR.',
    saveToggle: 'Save settings in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'HKMA LTV & DSR Assessment',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiPmt: 'Monthly Payment',
    kpiDsr: 'DSR Ratio',
    kpiLoan: 'Loan Amount',
    kpiDown: 'Down Payment',
    breakdownHeading: 'HKMA 70% LTV, 50% DSR & Amortization Breakdown',
    rowLoan: 'Mortgage Loan Principal (rounded to HK$1)',
    rowDown: 'Down Payment (Price − Loan)',
    rowLtvCheck: 'HKMA 70% Baseline LTV Check',
    rowMonthlyPmt: 'Monthly Mortgage Payment',
    rowTotalDebt: 'Total Monthly Debt (Mortgage + Other)',
    rowDsrCheck: 'HKMA 50% DSR Limit Check',
    rowMaxDebt: 'Max Monthly Debt at 50% DSR',
    rowHeadroom: 'Monthly DSR Headroom / Excess',
    rowMinIncome: 'Min. Monthly Income for 50% DSR',
    rowTotalInterest: 'Total Interest Over Tenure',
    rowTotalRepay: 'Total Principal + Interest Repaid',
    rowStressRef: '+200 bps Sensitivity Ref. (Stress Test Suspended)',
    statusPassAll: 'PASS — Meets HKMA 70% LTV & 50% DSR baseline limits',
    statusLtvOver: 'LTV > 70% HKMA baseline (HKMC MIP required); DSR PASS',
    statusDsrOver: 'FAIL — Exceeds HKMA 50% DSR cap (LTV within 70%)',
    statusBothOver: 'FAIL — Exceeds both 70% LTV baseline and 50% DSR cap',
    passText: 'PASS',
    failLtvText: 'Over 70% (MIP required)',
    failDsrText: 'Over 50% cap',
    headroomOk: 'Headroom',
    headroomOver: 'Over cap',
    errInvalidInput: 'Invalid input. Please check the highlighted field.',
    manualCopyLabel: 'Clipboard restricted — select and copy below:',
    copiedOk: 'Summary copied to clipboard.',
    csvOk: 'CSV exported.',
    shareOk: 'Share link copied.',
    undoNotice: 'Inputs reset to defaults.',
    undoBtn: 'Undo',
    clearFailedNotice: 'Could not clear browser storage. Please retry.',
    retryClear: 'Retry clear',
    corruptNotice: 'Saved data was unreadable. Running on defaults.',
    recoverDefaults: 'Recover storage',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear & reset form',
    conflictNotice: 'Saved data changed in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite with current',
    sourcesHeading: 'Official HKMA Basis (2024–2026) & Scope',
    caveatText: 'Built exclusively for Hong Kong (HK) property mortgages using exact integer-cent HALF_UP arithmetic. Reflects HKMA\'s Oct 16, 2024 standardized 70% LTV cap, 50% Debt Servicing Ratio (DSR) limit, and Feb 28, 2024 suspension of the mandatory +200 bps interest rate stress test (+200 bps figures are shown for informational sensitivity only). Excludes HKMC MIP premiums, stamp duty, legal fees, and bank rebates. Local estimation reference only — not formal legal or financial advice.',
    aboutBody: 'Runs 100% locally offline. Your property price and income never leave your device. Compiled directly from the verified HKMA 2024–2026 statutory descriptor.',
    browserUpdates: 'Checks for updates automatically when online',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already up to date.',
    updated: 'Update saved. Applies next time you open the app.',
    updateFailed: 'Update check failed. Try again later.'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const norm = String(tag).toLowerCase().replaceAll('_', '-');
  if (norm === 'en' || norm.startsWith('en-')) return 'en';
  if (norm === 'zh-tw' || norm.startsWith('zh-tw-')) return 'zh-TW';
  if (norm === 'zh-hk' || norm === 'zh-mo' || norm.includes('hant') || norm === 'zh') return 'zh-HK';
  return null;
}

function detectLanguage(preferences, fallbackLang) {
  const list = Array.isArray(preferences) && preferences.length ? preferences : [fallbackLang];
  for (const tag of list) {
    const m = matchLanguage(tag);
    if (m) return m;
  }
  return 'zh-HK';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') {
  module.exports = { messages, matchLanguage, detectLanguage };
}
