# 變更紀錄 · Changelog

## 2026-11-30 — 型錄照片：防水系列共用照片（真實工地施工近景）

- 防水系列 18 項產品共用的封面、第 2 頁、第 3 頁，改為真實工地施工近景，涵蓋 UT-100、UT-501、UT-1006、DT-003A 等產品。DT-004 仍使用自己的專屬照片。
- 依據領導廠商的液態防水膜系統指南與施工說明書：細部先做，補強不織布埋入濕膜；大面分兩道滾塗；施工中檢查濕膜厚度。
- 本系列同時包含水性壓克力（UT-100、UT-1006：UT-202 底漆、兩道滾塗或刷塗）與雙液 PU（UT-501：DT-004 底漆、滾塗／刷塗／鏝刀、DT-003A 面漆）。因此照片只呈現兩者共通且正確的步驟：
  - 封面：女兒牆腳的落水頭，以飽含塗料的補強不織布環繞，防水膜連續覆蓋並上翻女兒牆。
  - 第 2 頁：樓板與女兒牆內角埋入補強不織布；左側已塗佈，右側為已上底漆的混凝土。
  - 第 3 頁：第二道（淺灰）在已固化的第一道（中灰）上滾塗推進。
- 參考來源記錄於 `prompts.json` 各項目的 `references`：
  - Sika Sikalastic-612／-590／-621 TC 系統指南
  - Master Builders Solutions MasterSeal Traffic 1500
  - Kemper System Kemperol 2K-PUR
  - Sika 施工問題排除手冊

## 2026-11-30 — 型錄第 4 頁：全型錄共用的據點地圖

- 第 4 頁（「全球視野，在地深耕」與四個據點）在每份型錄都相同，因此改用一張共用圖片。
- 圖片為台灣總部（桃園）、香港、馬來西亞（八打靈再也）、越南（胡志明市）四據點的亞太點陣地圖，總部以金色圓環標示，以金色弧線連接各分公司。
- 地圖以 `tools/brochure-images/company-map.py` 依實際地理資料繪製：GLOBE 1 km 陸地遮罩（NOAA，公有領域）、Mercator 投影，據點座標取自 `app/i18n.js` 的地址。不是 AI 產生的想像城市或廠房。
- 圖中不含文字，五種語言皆適用；配色取自品牌 Pantone 色票。
- 構想參考 Sika「We are Sika」公司簡介以全球據點地圖呈現公司頁的做法。
- 產生器不會覆寫此圖；據點異動時重新執行腳本即可。

## 2026-11-30 — 型錄照片：UT-230 與 DT-004 真實工地施工近景

**業主決定（2026-11-30）**
- 型錄照片一律為「真實工地施工近景」。每次撰寫提示或產圖前，先查該領域領導廠商的施工說明書、施工指南與工地照片，依其描述基材、工具、零件、施工順序與實際可見結果，並把來源記在 `tools/brochure-images/prompts.json` 各項目的 `references`（`benchmark_rule`）。
- 高階科技產品（Apple、Nothing）的設計語彙只用於構圖與光線；不使用剖面、發光效果或想像物件。
- 產品必須依其類別呈現正確施工方式（`depiction_rule`）。UT-230 是非發泡雙液型 PU **灌注**樹脂，不是塗料：以 45° 交錯鑽孔、退縮約半個牆厚的機械式止水針頭灌注，樹脂只在抵達裂縫線或下一支針頭時出現。DT-004 底漆則以中毛滾筒薄塗，滲入混凝土後呈略深的緞面薄膜，不可積料。

**新增**
- 產品專屬照片組（`prompts.json` 的 `"product"`），優先於系列照片：
  - UT-230：封面、第 2 頁、第 3 頁。
  - DT-004：封面、第 2 頁、第 3 頁（第 3 頁於 Codex 用量重置後 15:43 補上：原始研磨混凝土 → 底漆區 → 第一道灰色 PU 防水膜的實際施工順序）。
- 照片在業主帳號的 Codex 應用程式中分批少量產生，以 `python3 tools/import-brochure-images.py --source codex` 匯入，來源記錄於 `provenance.json`。
- `tools/upscale.py`：寬度不足版面列印需求時，以 Real-ESRGAN x4plus（BSD-3，可商用）在 CPU 上放大至 2480 px 寬（A4 300 ppi）。「Brochure images」工作流程會安裝其執行環境，無法安裝時略過並提示。

**變更**
- 產生器會保留舊風格（documentary）的系列組，待改寫為標準風格後才產生。由業主手動產生的照片（codex／chatgpt／gemini）除非以 `--only` 指名，否則永不覆寫。
- 新增 `CHATGPT-PROMPTS.md` 標準章節與 README 說明。

**過程中捨棄的版本**
- 「studio」極簡靜物版與剖面發光版已作廢，未曾上線，理由是不符合真實工地與灌注施工方式。
- UT-230 封面第一版的針頭距裂縫僅約 2–3 cm，且向上傾斜，不符施工說明書「退縮半個牆厚、45° 側向」的規定，已依說明書尺寸重做。

**參考來源**
- 灌注：
  - Sika Method Statement — Crack Injection with Sika Injection-201 CE（2019）
  - GCP / De Neef TB-0055
  - DESOI 鑽孔止水針頭施工資料
  - WEBAC、KÖSTER 止水針頭資料
- 底漆：
  - Sika Concrete Primer、Sikalastic Primer／DTE Primer 產品資料表
  - Master Builders Solutions MasterSeal P 640／P 692
  - GCP SILCOR Primer BS

**未測試**
- 系統列印對話框（無法在無頭瀏覽器執行）。
