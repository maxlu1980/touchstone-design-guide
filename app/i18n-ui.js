/* Touchstone Design Guide — interface labels that were previously hard-coded
   in components (home map, type & imagery pages, footer, editors, studio
   pickers). Merged into window.TS_I18N[lang].ui with English as fallback,
   so every component reads t.ui.<key>. */
(function () {
  const UI = {
  "en": {
    "map": {
      "logo": [
        "Wordmark",
        "Monogram",
        "Mono · dark/light",
        "Clear space",
        "Don'ts"
      ],
      "color": [
        "4 official Pantones",
        "Gold scale",
        "Olive scale",
        "Neutral grey scale",
        "Build values"
      ],
      "type": [
        "Display · Georgia",
        "UI · Helvetica Neue",
        "Five-step scale",
        "Spine label",
        "Eyebrow caps"
      ],
      "imagery": [
        "Hero photography",
        "Application shots",
        "Product still life",
        "Mood reference"
      ],
      "templates": [
        "Brochure · TDS",
        "Letterhead · business card",
        "Social · invitation",
        "Packing label · simulation"
      ],
      "downloads": [
        "Logo files",
        "Brand imagery",
        "Generate documents",
        "Filter by format"
      ],
      "guidelines": [
        "Who can use",
        "Don'ts",
        "Approval flow",
        "Versioning"
      ]
    },
    "copy_hex": "Copy HEX",
    "copied": "Copied",
    "type_roles": [
      "Display / cover / product code",
      "Section heads",
      "Body",
      "Secondary / UI",
      "Spine / micro-caps"
    ],
    "type_sample": "Durable waterproofing · Touchstone · TOUCHSTONE",
    "img_hero": "HERO · Cinematic, low-key, directional light",
    "img_grade": "GRADE · Warm gold highlights · deep brown shadows",
    "img_do": [
      "Real materials — concrete, tile, steel, water.",
      "Directional, single-source light.",
      "Negative space; let one subject lead.",
      "Warm shadows, gold specular highlights."
    ],
    "img_dont": [
      "Saturated blues or purple-tinted shadows.",
      "Bright, even, \"stock-photo cheerful\" lighting.",
      "Hand-drawn illustration or 3D render clip-art.",
      "Filters, gradients used as decoration, or texture overlays on photography."
    ],
    "dl_name": "NAME",
    "dl_family": "FAMILY",
    "dl_all": "ALL",
    "fam": {
      "BRAND": "Brand",
      "WATERPROOF": "Waterproofing",
      "INJECTION": "Injection",
      "FLOORING": "Flooring",
      "SPORT": "Sport surfacing",
      "TEMPLATES": "Templates",
      "PACKAGING": "Packaging"
    },
    "foot_sections": "SECTIONS",
    "foot_resources": "RESOURCES",
    "foot_contact": "CONTACT",
    "wm_sub": "Design Guide",
    "foot_hq": "Taoyuan · Taiwan (HQ)",
    "foot_branches": "Hong Kong · Malaysia · Vietnam",
    "tds_up": "Move section up",
    "tds_down": "Move section down",
    "tds_remove": "Remove section",
    "br_edit_mode": "EDIT MODE",
    "br_on": "ON · tap any text to edit",
    "br_off": "OFF · tap to enable editing",
    "br_override_1": "manual edit",
    "br_override_n": "manual edits",
    "br_reset_lang": "Reset {lang}",
    "br_reset_all": "Reset all languages",
    "br_confirm_lang": "Clear all manual edits for {lang} on {code}?",
    "br_confirm_all": "Clear all manual edits for every language on {code}?",
    "confirm_yes": "Clear",
    "confirm_no": "Cancel",
    "slot_replace": "Replace",
    "slot_remove": "Remove",
    "slot_drop": "Drop an image or tap to choose",
    "platform_sub": {
      "ig_post": "Post",
      "ig_reel": "Reel",
      "ig_story": "Story",
      "fb_post": "Post",
      "threads": "Card",
      "tiktok": "Vertical",
      "yt_short": "Shorts",
      "linkedin": "Post",
      "rednote": "Note",
      "wechat": "Channels",
      "line": "VOOM",
      "zalo": "Official Account",
      "x": "Image post"
    },
    "platform_audience": {
      "ig_post": "Aesthetic-led · 18-44 · mobile",
      "ig_reel": "Mobile · 18-34 · high-velocity feed",
      "ig_story": "Returning followers · daily check-in",
      "fb_post": "Mixed-age · informational",
      "threads": "Text-first · 25-44 professional",
      "tiktok": "Mobile-native · 18-34 · audio-first",
      "yt_short": "Tutorial seekers · 25-44",
      "linkedin": "B2B · spec writers · contractors",
      "rednote": "Lifestyle · 22-35 · jobsite editorial",
      "wechat": "Channel followers · 30-55 · industry pros",
      "line": "TW · JP daily check-in · official-acct followers",
      "zalo": "VN core · 25-45 · daily messenger users",
      "x": "JP info-seekers · industry pros · news-led"
    },
    "market_voice_social": {
      "tw": "Formal authoritative · technical proof",
      "hk": "Punchy bilingual · urban-pro",
      "my": "Pan-Asian English · jobsite-pragmatic",
      "vn": "Direct · project- and value-led",
      "jp": "Restrained · craftsmanship-precise",
      "ms": "Bahasa Melayu · practical, project-led"
    },
    "market_culture_social": {
      "tw": "Spec-led, trusts manufacturer credentials. Bilingual labels welcomed; metric units; tolerances expected.",
      "hk": "Bilingual headlines (TC + EN). Concise, value-led, urban contractor tone. WhatsApp is the standard quote channel.",
      "my": "English-led with light multilingual notes. ROI / project-value framing; CIDB · SIRIM credentials reassure.",
      "vn": "Vietnamese hero copy. Clear unit pricing; \"Made for big projects\" framing; metric, no imperial.",
      "jp": "Quiet hero, no shouting. Precise specs and long-form trust; JIS / JASS references valued; serif precision.",
      "ms": "Malay-language copy for local contractors, developers and public-sector projects. Keep technical terms and product codes recognisable."
    },
    "format_label": {
      "card_a5p": "A5 Card",
      "card_a6l": "A6 Card",
      "square": "Square",
      "story": "Story",
      "banner": "Email Banner"
    },
    "format_sub": {
      "card_a5p": "Portrait · 148×210mm",
      "card_a6l": "Landscape · 148×105mm",
      "square": "1080 · Email · Line",
      "story": "1080×1920 · Vertical",
      "banner": "1920×1080 · Wide"
    },
    "event_label": {
      "opening": "Opening Ceremony",
      "launch": "Product Launch",
      "summit": "Distributor Summit",
      "exhibition": "Exhibition Booth",
      "training": "Training Workshop",
      "anniversary": "Anniversary",
      "dinner": "Partner Dinner"
    },
    "event_hint": {
      "opening": "Branch · showroom · factory",
      "launch": "New product · system",
      "summit": "Annual partner gathering",
      "exhibition": "Trade-show reception",
      "training": "Applicators · spec writers",
      "anniversary": "Milestone · gala",
      "dinner": "Appreciation · year-end"
    },
    "market_voice_invite": {
      "tw": "Formal · cordial · technical-respect",
      "hk": "Bilingual · concise · urban-pro",
      "my": "English-led · pan-Asian · pragmatic",
      "vn": "Direct · respectful · project-led",
      "jp": "Restrained · keigo · precision",
      "ms": "Bahasa Melayu · courteous · respectful"
    },
    "market_culture_invite": {
      "tw": "Bilingual (TC + EN) is welcomed for executive-level. Honorifics for VIPs. Lunar-calendar awareness for date framing.",
      "hk": "TC + EN side-by-side. WhatsApp + email co-RSVP. Punctual, premium framing; venue address in both English and Chinese.",
      "my": "English primary, light multilingual touches. Halal-aware catering note where relevant. Smart-casual / batik options.",
      "vn": "Vietnamese hero copy. Office hierarchy matters; address VIP by full title. Tea-reception openings are standard.",
      "jp": "Quiet hero, plenty of negative space. Keigo throughout. Map / nearest station expected. Punctuality non-negotiable.",
      "ms": "Formal Malay invitation phrasing; halal-aware catering; RSVP by WhatsApp and email."
    },
    "market_name": {
      "tw": "Taiwan",
      "hk": "Hong Kong",
      "my": "Malaysia (English)",
      "vn": "Vietnam",
      "jp": "Japan",
      "ms": "Malaysia (Bahasa Melayu)"
    },
    "ed": {
      "saved": "Edits are saved automatically in this browser.",
      "edited_n": "{n} edited",
      "restore": "Restore defaults",
      "confirm_again": "Tap again to confirm",
      "br_hint": "Turn on edit mode above the brochure, then tap any text to change it. The product code comes from the product list; photos go into each page's image slot.",
      "br_brand_note": "Company details (brand line, offices, phone, e-mail, company page) apply to every product.",
      "br_brand_n": "{n} company-wide",
      "br_reset_brand": "Reset company details",
      "over": "Page {n}: content runs {mm} mm past the page. Please shorten the text.",
      "fit": "Page {n}: text set at {pct}% to fit the page.",
      "label_fallback": "{code} has no 20 L pail label, so {label} is shown here. The product chosen for the other templates is unchanged.",
      "slot_unprinted": "Not included in exports while empty",
      "tds_hint": "The product name and subtitle appear in the TDS header. Edit the section text in the TDS editor below the preview.",
      "bleed": "Print-ready: 3 mm bleed + crop marks",
      "bleed_hint": "For offset or flexo printing: adds a 3 mm bleed and crop marks around every page of the PDF.",
      "lh_cont": "continued",
      "lh_pages": "The letter runs to {n} pages.",
      "label_sheet": "Vietnam distribution label sheet (17 labels) ↗",
      "pick_date": "Pick a date (the weekday is added automatically)",
      "doc_lang": "Document language",
      "doc_lang_auto": "Same as interface ({lang})",
      "dl_open_tmpl": "Open in Templates",
      "dl_open_page": "Open page",
      "dl_live": "Generated live",
      "dl_derived": "Made in your browser from the master PNG",
      "dl_palette": "4 brand colours + gold, olive and neutral scales",
      "dl_vector": "Vector masters (AI / EPS / SVG / PDF) are not part of this web library. Request them from the brand team: touchstone@touchstone-paint.com.",
      "dl_count": "{n} items",
      "dl_none": "Nothing matches these filters."
    },
    "platform_hook": {
      "ig_post": "Aesthetic stop-scroll",
      "ig_reel": "1-second hook, 3-second proof",
      "ig_story": "Single-frame announcement",
      "fb_post": "Headline + proof",
      "threads": "Conversation starter, no shouting",
      "tiktok": "Thumb-stoppable opener",
      "yt_short": "Title overlay + creator badge",
      "linkedin": "Technical credibility",
      "rednote": "Editorial card with tags",
      "wechat": "Single clear value statement",
      "line": "Concise bilingual announcement",
      "zalo": "Direct value · product-code led",
      "x": "Headline + proof in one frame"
    },
    "platform_cta": {
      "ig_post": "Save · Share",
      "ig_reel": "Save · Follow",
      "ig_story": "Tap-through link",
      "fb_post": "Comment · Share",
      "threads": "Reply · Repost",
      "tiktok": "Like · Save · Follow",
      "yt_short": "Subscribe",
      "linkedin": "Request datasheet",
      "rednote": "Save · Follow",
      "wechat": "Follow the Channels account",
      "line": "Add the Official Account",
      "zalo": "Follow · Message",
      "x": "Reply · Repost"
    },
    "slot_restore": "Restore automatic image",
    "slot_auto": "Automatic image · tap Replace to use your own photo"
  },
  "zh": {
    "map": {
      "logo": [
        "標準字",
        "字母標誌",
        "單色 · 深/淺底",
        "淨空區",
        "禁止事項"
      ],
      "color": [
        "4 款官方 Pantone 色",
        "金色色階",
        "橄欖色色階",
        "中性灰色階",
        "色彩數值"
      ],
      "type": [
        "展示字 · Georgia",
        "介面字 · Helvetica Neue",
        "五級字級",
        "書背標籤",
        "眉標大寫"
      ],
      "imagery": [
        "主視覺攝影",
        "施工實景",
        "產品靜物",
        "氛圍參考"
      ],
      "templates": [
        "型錄 · TDS",
        "信紙 · 名片",
        "社群 · 邀請卡",
        "包裝標籤 · 模擬"
      ],
      "downloads": [
        "標誌檔案",
        "品牌圖像",
        "產生文件",
        "依格式篩選"
      ],
      "guidelines": [
        "使用對象",
        "禁止事項",
        "審核流程",
        "版本管理"
      ]
    },
    "copy_hex": "複製 HEX",
    "copied": "已複製",
    "type_roles": [
      "展示 / 封面 / 產品型號",
      "章節標題",
      "內文",
      "輔助 / 介面",
      "書背 / 小型大寫"
    ],
    "type_sample": "耐久防水 · Touchstone · TOUCHSTONE",
    "img_hero": "主視覺 · 電影感、暗調、定向光源",
    "img_grade": "調色 · 暖金色亮部 · 深棕色暗部",
    "img_do": [
      "真實材質 — 混凝土、磁磚、鋼材、水。",
      "定向的單一光源。",
      "保留留白；讓單一主體主導畫面。",
      "暖色陰影、金色鏡面高光。"
    ],
    "img_dont": [
      "高飽和藍色或偏紫的陰影。",
      "明亮、均勻、「圖庫照片式歡樂」的打光。",
      "手繪插畫或 3D 算圖美工圖案。",
      "濾鏡、裝飾性漸層，或疊加於攝影上的紋理。"
    ],
    "dl_name": "名稱",
    "dl_family": "類別",
    "dl_all": "全部",
    "fam": {
      "BRAND": "品牌",
      "WATERPROOF": "防水",
      "INJECTION": "灌注",
      "FLOORING": "地坪",
      "SPORT": "運動地坪",
      "TEMPLATES": "範本",
      "PACKAGING": "包裝"
    },
    "foot_sections": "章節",
    "foot_resources": "資源",
    "foot_contact": "聯絡我們",
    "wm_sub": "設計指南",
    "foot_hq": "桃園 · 台灣（總部）",
    "foot_branches": "香港 · 馬來西亞 · 越南",
    "tds_up": "章節上移",
    "tds_down": "章節下移",
    "tds_remove": "移除章節",
    "br_edit_mode": "編輯模式",
    "br_on": "開啟 · 點選任一文字即可編輯",
    "br_off": "關閉 · 點選以啟用編輯",
    "br_override_1": "處手動編輯",
    "br_override_n": "處手動編輯",
    "br_reset_lang": "重設 {lang}",
    "br_reset_all": "重設所有語言",
    "br_confirm_lang": "要清除 {code} 上 {lang} 的所有手動編輯嗎？",
    "br_confirm_all": "要清除 {code} 上所有語言的手動編輯嗎？",
    "confirm_yes": "清除",
    "confirm_no": "取消",
    "slot_replace": "更換",
    "slot_remove": "移除",
    "slot_drop": "拖曳圖片至此或點選選擇",
    "platform_sub": {
      "ig_post": "貼文",
      "ig_reel": "Reels",
      "ig_story": "限時動態",
      "fb_post": "貼文",
      "threads": "卡片",
      "tiktok": "直式",
      "yt_short": "Shorts",
      "linkedin": "貼文",
      "rednote": "筆記",
      "wechat": "視頻號",
      "line": "VOOM",
      "zalo": "官方帳號",
      "x": "圖片貼文"
    },
    "platform_audience": {
      "ig_post": "美感導向 · 18-44 · 行動裝置",
      "ig_reel": "行動裝置 · 18-34 · 快速滑動動態",
      "ig_story": "回訪粉絲 · 每日瀏覽",
      "fb_post": "跨年齡層 · 資訊型",
      "threads": "文字優先 · 25-44 專業人士",
      "tiktok": "行動原生 · 18-34 · 聲音優先",
      "yt_short": "尋找教學者 · 25-44",
      "linkedin": "B2B · 規格制定者 · 承包商",
      "rednote": "生活風格 · 22-35 · 工地紀實",
      "wechat": "頻道粉絲 · 30-55 · 業界專業人士",
      "line": "TW · JP 每日瀏覽 · 官方帳號好友",
      "zalo": "VN 核心族群 · 25-45 · 每日通訊用戶",
      "x": "JP 資訊搜尋者 · 業界專業人士 · 新聞導向"
    },
    "market_voice_social": {
      "tw": "正式權威 · 技術佐證",
      "hk": "精煉雙語 · 都會專業",
      "my": "泛亞英語 · 工地務實",
      "vn": "直接 · 以專案與價值為主",
      "jp": "內斂 · 工藝般精準",
      "ms": "馬來文 · 務實、以專案為主"
    },
    "market_culture_social": {
      "tw": "以規格為導向，信任原廠資歷。歡迎雙語標示；採公制單位；須標明公差。",
      "hk": "雙語標題（繁中 + 英文）。簡潔、價值導向、都會承包商語氣。WhatsApp 為標準報價管道。",
      "my": "以英文為主，輔以少量多語註記。以 ROI / 專案價值為訴求；CIDB · SIRIM 認證可增加信任。",
      "vn": "主文案使用越南文。單價清楚標示；以「為大型專案而生」為訴求；使用公制，不用英制。",
      "jp": "主視覺沉靜，不喧嘩。以精確規格與長篇內容建立信任；重視 JIS / JASS 引用；呈現襯線字的精準感。",
      "ms": "以馬來文文案面向當地承包商、建商及公部門專案。技術術語與產品型號須保持易於辨識。"
    },
    "format_label": {
      "card_a5p": "A5 卡片",
      "card_a6l": "A6 卡片",
      "square": "方形",
      "story": "限時動態",
      "banner": "電子郵件橫幅"
    },
    "format_sub": {
      "card_a5p": "直式 · 148×210mm",
      "card_a6l": "橫式 · 148×105mm",
      "square": "1080 · 電子郵件 · Line",
      "story": "1080×1920 · 直式",
      "banner": "1920×1080 · 寬版"
    },
    "event_label": {
      "opening": "開幕典禮",
      "launch": "產品發表會",
      "summit": "經銷商大會",
      "exhibition": "展覽攤位",
      "training": "教育訓練工作坊",
      "anniversary": "週年慶典",
      "dinner": "合作夥伴晚宴"
    },
    "event_hint": {
      "opening": "分公司 · 展示中心 · 工廠",
      "launch": "新產品 · 新系統",
      "summit": "年度夥伴聚會",
      "exhibition": "展會接待",
      "training": "施工人員 · 規格制定者",
      "anniversary": "里程碑 · 晚會",
      "dinner": "答謝 · 尾牙"
    },
    "market_voice_invite": {
      "tw": "正式 · 親切 · 尊重專業",
      "hk": "雙語 · 簡潔 · 都會專業",
      "my": "英文為主 · 泛亞 · 務實",
      "vn": "直接 · 尊重 · 以專案為主",
      "jp": "內斂 · 敬語 · 精準",
      "ms": "馬來文 · 有禮 · 尊重"
    },
    "market_culture_invite": {
      "tw": "高階主管層級歡迎雙語（繁中 + 英文）。VIP 使用敬稱。安排日期時留意農曆。",
      "hk": "繁中 + 英文並列。WhatsApp + 電子郵件雙管道 RSVP。準時、高端定位；場地地址以中英文並列。",
      "my": "以英文為主，點綴少量多語元素。必要時註明清真餐飲。可採商務休閒 / 蠟染（Batik）服裝。",
      "vn": "主文案使用越南文。重視職場階層；以完整職銜稱呼 VIP。慣例以茶會揭開序幕。",
      "jp": "主視覺沉靜，保留大量留白。全篇使用敬語。須附地圖 / 最近車站。守時絕無妥協餘地。",
      "ms": "採用正式馬來文邀請措辭；餐飲留意清真；透過 WhatsApp 及電子郵件 RSVP。"
    },
    "market_name": {
      "tw": "台灣",
      "hk": "香港",
      "my": "馬來西亞（英文）",
      "vn": "越南",
      "jp": "日本",
      "ms": "馬來西亞（馬來文）"
    },
    "ed": {
      "saved": "修改內容會自動儲存在這個瀏覽器。",
      "edited_n": "已修改 {n} 項",
      "restore": "還原預設值",
      "confirm_again": "再按一次確認",
      "br_hint": "開啟型錄上方的編輯模式後，點選任何文字即可修改。產品代碼由產品清單決定，照片請放入各頁的圖片欄。",
      "br_brand_note": "公司資料（品牌字樣、據點、電話、電子郵件、公司介紹頁）的修改會套用到所有產品。",
      "br_brand_n": "公司資料 {n} 項",
      "br_reset_brand": "還原公司資料",
      "over": "第 {n} 頁：內容超出頁面 {mm} mm，請精簡文字。",
      "fit": "第 {n} 頁：文字已縮至 {pct}% 以符合頁面。",
      "label_fallback": "{code} 沒有 20 L 桶裝標籤，此處改為顯示 {label}；其他範本選擇的產品不受影響。",
      "slot_unprinted": "未放圖片時不會輸出",
      "tds_hint": "產品名稱與副標顯示於 TDS 頁首；各段落內文請在預覽下方的 TDS 編輯區修改。",
      "bleed": "印刷用：3 mm 出血＋裁切線",
      "bleed_hint": "供平版或柔版印刷使用：PDF 每頁四周加上 3 mm 出血與裁切線。",
      "lh_cont": "續",
      "lh_pages": "這封信共 {n} 頁。",
      "label_sheet": "越南經銷標籤總表（17 張）↗",
      "pick_date": "選擇日期（自動加上星期）",
      "doc_lang": "文件語言",
      "doc_lang_auto": "與介面相同（{lang}）",
      "dl_open_tmpl": "在範本中心開啟",
      "dl_open_page": "開啟頁面",
      "dl_live": "即時產生",
      "dl_derived": "由原始 PNG 於瀏覽器中產生",
      "dl_palette": "4 個品牌色＋金色、橄欖色與中性灰色階",
      "dl_vector": "向量原始檔（AI／EPS／SVG／PDF）不在此網頁素材庫中，請向品牌團隊索取：touchstone@touchstone-paint.com。",
      "dl_count": "共 {n} 項",
      "dl_none": "沒有符合篩選條件的項目。"
    },
    "platform_hook": {
      "ig_post": "美感吸睛、讓人停止滑動",
      "ig_reel": "1 秒吸睛、3 秒佐證",
      "ig_story": "單一畫面公告",
      "fb_post": "標題＋佐證",
      "threads": "開啟對話，不喊口號",
      "tiktok": "讓拇指停下的開場",
      "yt_short": "標題疊字＋創作者標章",
      "linkedin": "技術可信度",
      "rednote": "附標籤的編輯式卡片",
      "wechat": "單一明確的價值陳述",
      "line": "簡潔的雙語公告",
      "zalo": "直接訴求 · 以產品代碼為主",
      "x": "一個畫面內呈現標題＋佐證"
    },
    "platform_cta": {
      "ig_post": "收藏 · 分享",
      "ig_reel": "收藏 · 追蹤",
      "ig_story": "點擊連結",
      "fb_post": "留言 · 分享",
      "threads": "回覆 · 轉發",
      "tiktok": "按讚 · 收藏 · 追蹤",
      "yt_short": "訂閱",
      "linkedin": "索取技術資料",
      "rednote": "收藏 · 關注",
      "wechat": "關注視頻號",
      "line": "加入官方帳號",
      "zalo": "關注 · 私訊",
      "x": "回覆 · 轉發"
    },
    "slot_restore": "恢復自動圖片",
    "slot_auto": "自動圖片 · 點「更換」可改用您的照片"
  },
  "ja": {
    "map": {
      "logo": [
        "ワードマーク",
        "モノグラム",
        "モノクロ · 濃色/淡色背景",
        "アイソレーション",
        "禁止事項"
      ],
      "color": [
        "公式 Pantone 4色",
        "ゴールドスケール",
        "オリーブスケール",
        "ニュートラルグレースケール",
        "色指定値"
      ],
      "type": [
        "ディスプレイ · Georgia",
        "UI · Helvetica Neue",
        "5段階スケール",
        "背ラベル",
        "アイブロウ大文字"
      ],
      "imagery": [
        "ヒーロー写真",
        "施工写真",
        "製品物撮り",
        "ムード参考"
      ],
      "templates": [
        "パンフレット · TDS",
        "レターヘッド · 名刺",
        "SNS · 招待状",
        "梱包ラベル · シミュレーション"
      ],
      "downloads": [
        "ロゴデータ",
        "ブランド画像",
        "書類を生成",
        "形式で絞り込み"
      ],
      "guidelines": [
        "使用できる人",
        "禁止事項",
        "承認フロー",
        "バージョン管理"
      ]
    },
    "copy_hex": "HEX をコピー",
    "copied": "コピー済み",
    "type_roles": [
      "ディスプレイ / 表紙 / 製品コード",
      "セクション見出し",
      "本文",
      "補助 / UI",
      "背 / マイクロキャップス"
    ],
    "type_sample": "高耐久防水 · Touchstone · TOUCHSTONE",
    "img_hero": "ヒーロー · シネマティック、ローキー、指向性のある光",
    "img_grade": "グレーディング · 暖色ゴールドのハイライト · 濃いブラウンのシャドウ",
    "img_do": [
      "本物の素材 — コンクリート、タイル、鋼材、水。",
      "一方向からの単一光源。",
      "余白を活かし、主役はひとつに。",
      "暖色のシャドウ、ゴールドの鏡面ハイライト。"
    ],
    "img_dont": [
      "彩度の高いブルーや紫がかったシャドウ。",
      "明るく均一な「ストックフォト的な陽気さ」の照明。",
      "手描きイラストや 3D レンダリングのクリップアート。",
      "フィルター、装飾目的のグラデーション、写真へのテクスチャ重ね。"
    ],
    "dl_name": "名称",
    "dl_family": "カテゴリー",
    "dl_all": "すべて",
    "fam": {
      "BRAND": "ブランド",
      "WATERPROOF": "防水",
      "INJECTION": "注入",
      "FLOORING": "塗り床",
      "SPORT": "スポーツ舗装",
      "TEMPLATES": "テンプレート",
      "PACKAGING": "パッケージ"
    },
    "foot_sections": "セクション",
    "foot_resources": "リソース",
    "foot_contact": "お問い合わせ",
    "wm_sub": "デザインガイド",
    "foot_hq": "桃園 · 台湾（本社）",
    "foot_branches": "香港 · マレーシア · ベトナム",
    "tds_up": "セクションを上へ",
    "tds_down": "セクションを下へ",
    "tds_remove": "セクションを削除",
    "br_edit_mode": "編集モード",
    "br_on": "オン · テキストをタップして編集",
    "br_off": "オフ · タップして編集を有効化",
    "br_override_1": "件の手動編集",
    "br_override_n": "件の手動編集",
    "br_reset_lang": "{lang} をリセット",
    "br_reset_all": "全言語をリセット",
    "br_confirm_lang": "{code} の {lang} の手動編集をすべて消去しますか？",
    "br_confirm_all": "{code} の全言語の手動編集をすべて消去しますか？",
    "confirm_yes": "消去",
    "confirm_no": "キャンセル",
    "slot_replace": "差し替え",
    "slot_remove": "削除",
    "slot_drop": "画像をドロップ、またはタップして選択",
    "platform_sub": {
      "ig_post": "投稿",
      "ig_reel": "リール",
      "ig_story": "ストーリーズ",
      "fb_post": "投稿",
      "threads": "カード",
      "tiktok": "縦型",
      "yt_short": "ショート",
      "linkedin": "投稿",
      "rednote": "ノート",
      "wechat": "チャンネル",
      "line": "VOOM",
      "zalo": "公式アカウント",
      "x": "画像投稿"
    },
    "platform_audience": {
      "ig_post": "ビジュアル重視 · 18-44 · モバイル",
      "ig_reel": "モバイル · 18-34 · 高速フィード",
      "ig_story": "リピートフォロワー · 毎日チェック",
      "fb_post": "幅広い年齢層 · 情報重視",
      "threads": "テキスト主体 · 25-44 専門職",
      "tiktok": "モバイルネイティブ · 18-34 · 音声主体",
      "yt_short": "ハウツー視聴者 · 25-44",
      "linkedin": "B2B · 仕様策定者 · 施工業者",
      "rednote": "ライフスタイル · 22-35 · 現場エディトリアル",
      "wechat": "チャンネル登録者 · 30-55 · 業界のプロ",
      "line": "TW · JP 毎日チェック · 公式アカウントの友だち",
      "zalo": "VN 中心層 · 25-45 · 毎日のメッセンジャー利用者",
      "x": "JP 情報収集層 · 業界のプロ · ニュース主導"
    },
    "market_voice_social": {
      "tw": "フォーマルで権威的 · 技術的裏付け",
      "hk": "歯切れのよいバイリンガル · 都会派プロ",
      "my": "汎アジア英語 · 現場実務型",
      "vn": "率直 · プロジェクトと価値が主軸",
      "jp": "控えめ · 職人的な精密さ",
      "ms": "マレー語 · 実務的、プロジェクト主体"
    },
    "market_culture_social": {
      "tw": "仕様重視、メーカーの実績・資格を信頼。二言語表記は歓迎。メートル法、公差の明記が前提。",
      "hk": "二言語の見出し（繁体字＋英語）。簡潔で価値訴求、都会の施工業者向けのトーン。見積もりは WhatsApp が標準。",
      "my": "英語主体に多言語を少し添える。ROI / プロジェクト価値で訴求。CIDB · SIRIM 認証が安心材料に。",
      "vn": "メインコピーはベトナム語。単価を明確に。「大型プロジェクト向け」の訴求。メートル法のみ、ヤード・ポンド法は不可。",
      "jp": "ヒーローは静かに、声高にしない。精密な仕様と長文で信頼を築く。JIS / JASS への言及が有効。セリフ体の精緻さ。",
      "ms": "現地の施工業者、デベロッパー、公共案件向けのマレー語コピー。技術用語と製品コードは判別しやすく保つ。"
    },
    "format_label": {
      "card_a5p": "A5 カード",
      "card_a6l": "A6 カード",
      "square": "スクエア",
      "story": "ストーリーズ",
      "banner": "メールバナー"
    },
    "format_sub": {
      "card_a5p": "縦 · 148×210mm",
      "card_a6l": "横 · 148×105mm",
      "square": "1080 · メール · Line",
      "story": "1080×1920 · 縦型",
      "banner": "1920×1080 · ワイド"
    },
    "event_label": {
      "opening": "開所式",
      "launch": "新製品発表会",
      "summit": "代理店サミット",
      "exhibition": "展示会ブース",
      "training": "研修ワークショップ",
      "anniversary": "周年記念",
      "dinner": "パートナー懇親会"
    },
    "event_hint": {
      "opening": "支店 · ショールーム · 工場",
      "launch": "新製品 · 新システム",
      "summit": "年次パートナー会議",
      "exhibition": "展示会レセプション",
      "training": "施工者 · 仕様策定者",
      "anniversary": "節目 · 祝賀会",
      "dinner": "感謝 · 忘年会"
    },
    "market_voice_invite": {
      "tw": "フォーマル · 丁寧 · 技術への敬意",
      "hk": "バイリンガル · 簡潔 · 都会派プロ",
      "my": "英語主体 · 汎アジア · 実務的",
      "vn": "率直 · 礼儀正しく · プロジェクト主体",
      "jp": "控えめ · 敬語 · 精密",
      "ms": "マレー語 · 丁重 · 敬意"
    },
    "market_culture_invite": {
      "tw": "役員クラスには二言語（繁体字＋英語）が好まれる。VIP には敬称を。日付設定は旧暦に配慮。",
      "hk": "繁体字＋英語を併記。WhatsApp とメールの両方で RSVP。時間厳守、上質な訴求。会場住所は英語と中国語で併記。",
      "my": "英語主体に多言語を少し添える。必要に応じてハラール対応の料理を明記。スマートカジュアル / バティックも可。",
      "vn": "メインコピーはベトナム語。社内の序列を重視し、VIP は正式な肩書きで呼ぶ。お茶のレセプションで始めるのが一般的。",
      "jp": "ヒーローは静かに、余白を十分に。全文敬語。地図 / 最寄り駅の記載は必須。時間厳守は絶対条件。",
      "ms": "フォーマルなマレー語の招待文面。ハラール対応の料理。RSVP は WhatsApp とメールで。"
    },
    "market_name": {
      "tw": "台湾",
      "hk": "香港",
      "my": "マレーシア（英語）",
      "vn": "ベトナム",
      "jp": "日本",
      "ms": "マレーシア（マレー語）"
    },
    "ed": {
      "saved": "編集内容はこのブラウザに自動保存されます。",
      "edited_n": "{n} 項目を編集済み",
      "restore": "初期値に戻す",
      "confirm_again": "もう一度押して確定",
      "br_hint": "パンフレット上部の編集モードをオンにすると、文字をタップして編集できます。製品コードは製品リストで決まり、写真は各ページの画像枠に入れます。",
      "br_brand_note": "会社情報（ブランド表記・拠点・電話・メール・会社紹介ページ）の変更は全製品に適用されます。",
      "br_brand_n": "会社共通 {n} 件",
      "br_reset_brand": "会社情報を元に戻す",
      "over": "{n} ページ：内容がページから {mm} mm はみ出しています。文章を短くしてください。",
      "fit": "{n} ページ：ページに収めるため文字を {pct}% に縮小しました。",
      "label_fallback": "{code} には 20 L ペール缶ラベルがないため、ここでは {label} を表示しています。他のテンプレートで選んだ製品は変わりません。",
      "slot_unprinted": "画像がない間は出力されません",
      "tds_hint": "製品名とサブタイトルは TDS のヘッダーに表示されます。各セクションの本文はプレビュー下の TDS エディターで編集します。",
      "bleed": "入稿用：塗り足し 3 mm＋トンボ",
      "bleed_hint": "オフセット・フレキソ印刷向け：PDF の各ページに 3 mm の塗り足しとトンボを付けます。",
      "lh_cont": "続き",
      "lh_pages": "このレターは {n} ページです。",
      "label_sheet": "ベトナム販売用ラベル一覧（17 枚）↗",
      "pick_date": "日付を選択（曜日は自動で入ります）",
      "doc_lang": "文書の言語",
      "doc_lang_auto": "画面と同じ（{lang}）",
      "dl_open_tmpl": "テンプレートで開く",
      "dl_open_page": "ページを開く",
      "dl_live": "その場で生成",
      "dl_derived": "元の PNG からブラウザで生成",
      "dl_palette": "ブランド 4 色＋ゴールド・オリーブ・ニュートラルの階調",
      "dl_vector": "ベクター原稿（AI／EPS／SVG／PDF）はこのライブラリには含まれていません。ブランドチームにご請求ください：touchstone@touchstone-paint.com。",
      "dl_count": "{n} 件",
      "dl_none": "条件に一致する項目はありません。"
    },
    "platform_hook": {
      "ig_post": "美しさでスクロールを止める",
      "ig_reel": "1 秒で惹きつけ、3 秒で証明",
      "ig_story": "1 枚で伝えるお知らせ",
      "fb_post": "見出し＋根拠",
      "threads": "会話のきっかけに、押し付けない",
      "tiktok": "指を止めるオープニング",
      "yt_short": "タイトル重ね＋クリエイターバッジ",
      "linkedin": "技術的な信頼性",
      "rednote": "タグ付きの編集風カード",
      "wechat": "明確な価値をひとつだけ伝える",
      "line": "簡潔な 2 言語のお知らせ",
      "zalo": "価値を直接訴求 · 製品コード主体",
      "x": "1 枚で見出し＋根拠"
    },
    "platform_cta": {
      "ig_post": "保存 · シェア",
      "ig_reel": "保存 · フォロー",
      "ig_story": "リンクをタップ",
      "fb_post": "コメント · シェア",
      "threads": "返信 · リポスト",
      "tiktok": "いいね · 保存 · フォロー",
      "yt_short": "チャンネル登録",
      "linkedin": "技術資料を請求",
      "rednote": "保存 · フォロー",
      "wechat": "チャンネルをフォロー",
      "line": "公式アカウントを友だち追加",
      "zalo": "フォロー · メッセージ",
      "x": "返信 · リポスト"
    },
    "slot_restore": "自動画像に戻す",
    "slot_auto": "自動画像 · 「差し替え」で自社の写真に変更できます"
  },
  "vi": {
    "map": {
      "logo": [
        "Logo chữ",
        "Monogram",
        "Đơn sắc · nền tối/sáng",
        "Vùng an toàn",
        "Điều cần tránh"
      ],
      "color": [
        "4 màu Pantone chính thức",
        "Thang vàng kim",
        "Thang ô liu",
        "Thang xám trung tính",
        "Thông số màu"
      ],
      "type": [
        "Tiêu đề lớn · Georgia",
        "Giao diện · Helvetica Neue",
        "Thang 5 cấp",
        "Nhãn gáy",
        "Dòng dẫn in hoa"
      ],
      "imagery": [
        "Ảnh chủ đạo",
        "Ảnh thi công",
        "Ảnh tĩnh sản phẩm",
        "Tham khảo mood"
      ],
      "templates": [
        "Brochure · TDS",
        "Giấy tiêu đề · danh thiếp",
        "Mạng xã hội · thiệp mời",
        "Nhãn bao bì · mô phỏng"
      ],
      "downloads": [
        "Tệp logo",
        "Hình ảnh thương hiệu",
        "Tạo tài liệu",
        "Lọc theo định dạng"
      ],
      "guidelines": [
        "Ai được sử dụng",
        "Điều cần tránh",
        "Quy trình phê duyệt",
        "Quản lý phiên bản"
      ]
    },
    "copy_hex": "Sao chép HEX",
    "copied": "Đã sao chép",
    "type_roles": [
      "Tiêu đề lớn / bìa / mã sản phẩm",
      "Tiêu đề mục",
      "Nội dung",
      "Phụ / giao diện",
      "Gáy / chữ in hoa siêu nhỏ"
    ],
    "type_sample": "Chống thấm bền lâu · Touchstone · TOUCHSTONE",
    "img_hero": "ẢNH CHÍNH · Điện ảnh, tông tối, ánh sáng có hướng",
    "img_grade": "CHỈNH MÀU · Vùng sáng vàng kim ấm · vùng tối nâu đậm",
    "img_do": [
      "Vật liệu thật — bê tông, gạch ốp lát, thép, nước.",
      "Ánh sáng có hướng, một nguồn duy nhất.",
      "Chừa khoảng trống; để một chủ thể dẫn dắt.",
      "Bóng đổ ấm, điểm phản quang vàng kim."
    ],
    "img_dont": [
      "Xanh dương rực hoặc bóng đổ ngả tím.",
      "Ánh sáng chói, đều, kiểu \"ảnh stock vui tươi\".",
      "Minh họa vẽ tay hoặc clip-art render 3D.",
      "Bộ lọc, chuyển màu dùng để trang trí, hoặc lớp texture phủ lên ảnh."
    ],
    "dl_name": "TÊN",
    "dl_family": "NHÓM",
    "dl_all": "TẤT CẢ",
    "fam": {
      "BRAND": "Thương hiệu",
      "WATERPROOF": "Chống thấm",
      "INJECTION": "Vật liệu bơm",
      "FLOORING": "Sàn",
      "SPORT": "Sân thể thao",
      "TEMPLATES": "Mẫu",
      "PACKAGING": "Bao bì"
    },
    "foot_sections": "MỤC",
    "foot_resources": "TÀI NGUYÊN",
    "foot_contact": "LIÊN HỆ",
    "wm_sub": "Hướng dẫn thiết kế",
    "foot_hq": "Đào Viên · Đài Loan (Trụ sở chính)",
    "foot_branches": "Hồng Kông · Malaysia · Việt Nam",
    "tds_up": "Chuyển mục lên",
    "tds_down": "Chuyển mục xuống",
    "tds_remove": "Xóa mục",
    "br_edit_mode": "CHẾ ĐỘ CHỈNH SỬA",
    "br_on": "BẬT · chạm vào chữ bất kỳ để sửa",
    "br_off": "TẮT · chạm để bật chỉnh sửa",
    "br_override_1": "chỉnh sửa thủ công",
    "br_override_n": "chỉnh sửa thủ công",
    "br_reset_lang": "Đặt lại {lang}",
    "br_reset_all": "Đặt lại tất cả ngôn ngữ",
    "br_confirm_lang": "Xóa mọi chỉnh sửa thủ công của {lang} trên {code}?",
    "br_confirm_all": "Xóa mọi chỉnh sửa thủ công của tất cả ngôn ngữ trên {code}?",
    "confirm_yes": "Xóa",
    "confirm_no": "Hủy",
    "slot_replace": "Thay thế",
    "slot_remove": "Gỡ bỏ",
    "slot_drop": "Thả ảnh vào hoặc chạm để chọn",
    "platform_sub": {
      "ig_post": "Bài đăng",
      "ig_reel": "Thước phim",
      "ig_story": "Tin",
      "fb_post": "Bài viết",
      "threads": "Thẻ",
      "tiktok": "Dọc",
      "yt_short": "Shorts",
      "linkedin": "Bài đăng",
      "rednote": "Ghi chú",
      "wechat": "Kênh",
      "line": "VOOM",
      "zalo": "Tài khoản OA",
      "x": "Bài đăng ảnh"
    },
    "platform_audience": {
      "ig_post": "Thiên về thẩm mỹ · 18-44 · di động",
      "ig_reel": "Di động · 18-34 · bảng tin lướt nhanh",
      "ig_story": "Người theo dõi quay lại · xem hằng ngày",
      "fb_post": "Đa độ tuổi · thiên về thông tin",
      "threads": "Ưu tiên chữ · chuyên gia 25-44",
      "tiktok": "Thuần di động · 18-34 · ưu tiên âm thanh",
      "yt_short": "Người tìm hướng dẫn · 25-44",
      "linkedin": "B2B · người soạn chỉ dẫn kỹ thuật · nhà thầu",
      "rednote": "Phong cách sống · 22-35 · nội dung công trường kiểu tạp chí",
      "wechat": "Người theo dõi kênh · 30-55 · chuyên gia ngành",
      "line": "TW · JP xem hằng ngày · người theo dõi tài khoản chính thức",
      "zalo": "Cốt lõi VN · 25-45 · người dùng nhắn tin hằng ngày",
      "x": "JP tìm thông tin · chuyên gia ngành · thiên về tin tức"
    },
    "market_voice_social": {
      "tw": "Trang trọng, uy tín · minh chứng kỹ thuật",
      "hk": "Song ngữ sắc gọn · chuyên nghiệp đô thị",
      "my": "Tiếng Anh toàn Á · thực tế công trường",
      "vn": "Thẳng thắn · lấy dự án và giá trị làm trọng tâm",
      "jp": "Tiết chế · chính xác như nghề thủ công",
      "ms": "Tiếng Mã Lai · thực tế, lấy dự án làm trọng tâm"
    },
    "market_culture_social": {
      "tw": "Chú trọng thông số, tin vào năng lực nhà sản xuất. Nhãn song ngữ được đón nhận; dùng hệ mét; cần ghi dung sai.",
      "hk": "Tiêu đề song ngữ (phồn thể + tiếng Anh). Ngắn gọn, nhấn giá trị, giọng nhà thầu đô thị. WhatsApp là kênh báo giá tiêu chuẩn.",
      "my": "Tiếng Anh là chính, điểm xuyết đa ngữ. Nhấn ROI / giá trị dự án; chứng nhận CIDB · SIRIM tạo sự yên tâm.",
      "vn": "Nội dung chính bằng tiếng Việt. Đơn giá rõ ràng; thông điệp \"Dành cho dự án lớn\"; dùng hệ mét, không dùng hệ Anh.",
      "jp": "Hình chính tĩnh lặng, không phô trương. Thông số chính xác, nội dung dài tạo niềm tin; trích dẫn JIS / JASS được đánh giá cao; sự chuẩn xác của chữ có chân.",
      "ms": "Nội dung tiếng Mã Lai cho nhà thầu, chủ đầu tư địa phương và dự án khu vực công. Giữ thuật ngữ kỹ thuật và mã sản phẩm dễ nhận biết."
    },
    "format_label": {
      "card_a5p": "Thiệp A5",
      "card_a6l": "Thiệp A6",
      "square": "Vuông",
      "story": "Tin",
      "banner": "Banner email"
    },
    "format_sub": {
      "card_a5p": "Dọc · 148×210mm",
      "card_a6l": "Ngang · 148×105mm",
      "square": "1080 · Email · Line",
      "story": "1080×1920 · Dọc",
      "banner": "1920×1080 · Rộng"
    },
    "event_label": {
      "opening": "Lễ khai trương",
      "launch": "Ra mắt sản phẩm",
      "summit": "Hội nghị nhà phân phối",
      "exhibition": "Gian hàng triển lãm",
      "training": "Hội thảo đào tạo",
      "anniversary": "Lễ kỷ niệm",
      "dinner": "Tiệc tri ân đối tác"
    },
    "event_hint": {
      "opening": "Chi nhánh · showroom · nhà máy",
      "launch": "Sản phẩm mới · hệ thống",
      "summit": "Gặp mặt đối tác thường niên",
      "exhibition": "Tiếp đón tại hội chợ",
      "training": "Thợ thi công · người soạn chỉ dẫn kỹ thuật",
      "anniversary": "Cột mốc · dạ tiệc",
      "dinner": "Tri ân · tất niên"
    },
    "market_voice_invite": {
      "tw": "Trang trọng · thân tình · tôn trọng chuyên môn",
      "hk": "Song ngữ · ngắn gọn · chuyên nghiệp đô thị",
      "my": "Tiếng Anh là chính · toàn Á · thực tế",
      "vn": "Thẳng thắn · lễ độ · lấy dự án làm trọng tâm",
      "jp": "Tiết chế · kính ngữ (keigo) · chính xác",
      "ms": "Tiếng Mã Lai · nhã nhặn · tôn trọng"
    },
    "market_culture_invite": {
      "tw": "Song ngữ (phồn thể + tiếng Anh) được ưa chuộng ở cấp lãnh đạo. Dùng kính ngữ cho khách VIP. Lưu ý âm lịch khi chọn ngày.",
      "hk": "Phồn thể + tiếng Anh song song. RSVP qua cả WhatsApp và email. Đúng giờ, định vị cao cấp; địa chỉ địa điểm bằng cả tiếng Anh và tiếng Trung.",
      "my": "Tiếng Anh là chính, điểm xuyết đa ngữ. Ghi chú ẩm thực Halal khi cần. Gợi ý trang phục smart-casual / batik.",
      "vn": "Nội dung chính bằng tiếng Việt. Thứ bậc trong cơ quan rất quan trọng; xưng hô VIP bằng đầy đủ chức danh. Mở đầu bằng tiệc trà là thông lệ.",
      "jp": "Hình chính tĩnh lặng, nhiều khoảng trống. Dùng kính ngữ xuyên suốt. Cần có bản đồ / ga gần nhất. Đúng giờ là bắt buộc.",
      "ms": "Lời mời tiếng Mã Lai trang trọng; ẩm thực lưu ý Halal; RSVP qua WhatsApp và email."
    },
    "market_name": {
      "tw": "Đài Loan",
      "hk": "Hồng Kông",
      "my": "Malaysia (tiếng Anh)",
      "vn": "Việt Nam",
      "jp": "Nhật Bản",
      "ms": "Malaysia (tiếng Mã Lai)"
    },
    "ed": {
      "saved": "Nội dung chỉnh sửa được tự động lưu trong trình duyệt này.",
      "edited_n": "Đã sửa {n} mục",
      "restore": "Khôi phục mặc định",
      "confirm_again": "Nhấn lần nữa để xác nhận",
      "br_hint": "Bật chế độ chỉnh sửa phía trên brochure, sau đó nhấn vào chữ bất kỳ để sửa. Mã sản phẩm lấy theo danh sách sản phẩm; ảnh đặt vào ô ảnh của từng trang.",
      "br_brand_note": "Thông tin công ty (dòng thương hiệu, văn phòng, điện thoại, email, trang giới thiệu) áp dụng cho mọi sản phẩm.",
      "br_brand_n": "{n} mục chung của công ty",
      "br_reset_brand": "Khôi phục thông tin công ty",
      "over": "Trang {n}: nội dung vượt quá trang {mm} mm. Vui lòng rút gọn văn bản.",
      "fit": "Trang {n}: chữ được thu nhỏ còn {pct}% để vừa trang.",
      "label_fallback": "{code} không có nhãn thùng 20 L nên ở đây hiển thị {label}. Sản phẩm đã chọn cho các mẫu khác không thay đổi.",
      "slot_unprinted": "Không xuất ra khi chưa có ảnh",
      "tds_hint": "Tên sản phẩm và phụ đề hiển thị ở đầu TDS. Sửa nội dung các mục trong trình chỉnh sửa TDS bên dưới bản xem trước.",
      "bleed": "Bản in: tràn lề 3 mm + dấu cắt",
      "bleed_hint": "Dùng cho in offset hoặc flexo: thêm tràn lề 3 mm và dấu cắt quanh mỗi trang PDF.",
      "lh_cont": "tiếp theo",
      "lh_pages": "Thư này dài {n} trang.",
      "label_sheet": "Bảng nhãn phân phối tại Việt Nam (17 nhãn) ↗",
      "pick_date": "Chọn ngày (tự động thêm thứ)",
      "doc_lang": "Ngôn ngữ tài liệu",
      "doc_lang_auto": "Giống giao diện ({lang})",
      "dl_open_tmpl": "Mở trong Mẫu",
      "dl_open_page": "Mở trang",
      "dl_live": "Tạo trực tiếp",
      "dl_derived": "Tạo trong trình duyệt từ PNG gốc",
      "dl_palette": "4 màu thương hiệu + thang vàng, ô liu và trung tính",
      "dl_vector": "Tệp vector gốc (AI / EPS / SVG / PDF) không có trong thư viện web này. Vui lòng liên hệ nhóm thương hiệu: touchstone@touchstone-paint.com.",
      "dl_count": "{n} mục",
      "dl_none": "Không có mục nào phù hợp với bộ lọc."
    },
    "platform_hook": {
      "ig_post": "Thẩm mỹ, khiến người xem dừng lướt",
      "ig_reel": "Gây chú ý trong 1 giây, chứng minh trong 3 giây",
      "ig_story": "Thông báo trong một khung hình",
      "fb_post": "Tiêu đề + bằng chứng",
      "threads": "Mở đầu cuộc trò chuyện, không phô trương",
      "tiktok": "Mở đầu khiến người xem dừng lướt",
      "yt_short": "Tiêu đề phủ + huy hiệu nhà sáng tạo",
      "linkedin": "Độ tin cậy kỹ thuật",
      "rednote": "Thẻ biên tập kèm hashtag",
      "wechat": "Một thông điệp giá trị rõ ràng",
      "line": "Thông báo song ngữ ngắn gọn",
      "zalo": "Giá trị trực tiếp · dẫn dắt bằng mã sản phẩm",
      "x": "Tiêu đề + bằng chứng trong một khung"
    },
    "platform_cta": {
      "ig_post": "Lưu · Chia sẻ",
      "ig_reel": "Lưu · Theo dõi",
      "ig_story": "Nhấn vào liên kết",
      "fb_post": "Bình luận · Chia sẻ",
      "threads": "Trả lời · Đăng lại",
      "tiktok": "Thích · Lưu · Theo dõi",
      "yt_short": "Đăng ký",
      "linkedin": "Yêu cầu phiếu kỹ thuật",
      "rednote": "Lưu · Theo dõi",
      "wechat": "Theo dõi kênh",
      "line": "Thêm tài khoản chính thức",
      "zalo": "Quan tâm · Nhắn tin",
      "x": "Trả lời · Đăng lại"
    },
    "slot_restore": "Khôi phục ảnh tự động",
    "slot_auto": "Ảnh tự động · nhấn Thay để dùng ảnh của bạn"
  },
  "ms": {
    "map": {
      "logo": [
        "Tanda kata",
        "Monogram",
        "Mono · gelap/cerah",
        "Ruang bebas",
        "Larangan"
      ],
      "color": [
        "4 Pantone rasmi",
        "Skala emas",
        "Skala zaitun",
        "Skala kelabu neutral",
        "Nilai warna"
      ],
      "type": [
        "Paparan · Georgia",
        "UI · Helvetica Neue",
        "Skala lima tahap",
        "Label tulang buku",
        "Tajuk kecil huruf besar"
      ],
      "imagery": [
        "Fotografi utama",
        "Foto aplikasi",
        "Foto pegun produk",
        "Rujukan suasana"
      ],
      "templates": [
        "Brosur · TDS",
        "Kepala surat · kad perniagaan",
        "Sosial · jemputan",
        "Label pembungkusan · simulasi"
      ],
      "downloads": [
        "Fail logo",
        "Imej jenama",
        "Jana dokumen",
        "Tapis mengikut format"
      ],
      "guidelines": [
        "Siapa boleh guna",
        "Larangan",
        "Aliran kelulusan",
        "Pengurusan versi"
      ]
    },
    "copy_hex": "Salin HEX",
    "copied": "Disalin",
    "type_roles": [
      "Paparan / kulit / kod produk",
      "Tajuk bahagian",
      "Isi teks",
      "Sekunder / UI",
      "Tulang buku / huruf besar mikro"
    ],
    "type_sample": "Kalis air tahan lama · Touchstone · TOUCHSTONE",
    "img_hero": "UTAMA · Sinematik, nada gelap, cahaya berarah",
    "img_grade": "GRED WARNA · Sorotan emas hangat · bayang perang gelap",
    "img_do": [
      "Bahan sebenar — konkrit, jubin, keluli, air.",
      "Cahaya berarah daripada satu sumber.",
      "Ruang negatif; biar satu subjek menonjol.",
      "Bayang hangat, sorotan spekular keemasan."
    ],
    "img_dont": [
      "Biru tepu atau bayang berona ungu.",
      "Pencahayaan terang dan sekata ala \"foto stok yang ceria\".",
      "Ilustrasi lukisan tangan atau klip seni render 3D.",
      "Penapis, gradien sebagai hiasan, atau tindanan tekstur pada fotografi."
    ],
    "dl_name": "NAMA",
    "dl_family": "KATEGORI",
    "dl_all": "SEMUA",
    "fam": {
      "BRAND": "Jenama",
      "WATERPROOF": "Kalis air",
      "INJECTION": "Suntikan",
      "FLOORING": "Lantai",
      "SPORT": "Permukaan sukan",
      "TEMPLATES": "Templat",
      "PACKAGING": "Pembungkusan"
    },
    "foot_sections": "BAHAGIAN",
    "foot_resources": "SUMBER",
    "foot_contact": "HUBUNGI",
    "wm_sub": "Panduan Reka Bentuk",
    "foot_hq": "Taoyuan · Taiwan (Ibu Pejabat)",
    "foot_branches": "Hong Kong · Malaysia · Vietnam",
    "tds_up": "Alih bahagian ke atas",
    "tds_down": "Alih bahagian ke bawah",
    "tds_remove": "Buang bahagian",
    "br_edit_mode": "MOD SUNTING",
    "br_on": "HIDUP · ketik mana-mana teks untuk menyunting",
    "br_off": "MATI · ketik untuk mendayakan suntingan",
    "br_override_1": "suntingan manual",
    "br_override_n": "suntingan manual",
    "br_reset_lang": "Set semula {lang}",
    "br_reset_all": "Set semula semua bahasa",
    "br_confirm_lang": "Padam semua suntingan manual untuk {lang} pada {code}?",
    "br_confirm_all": "Padam semua suntingan manual untuk setiap bahasa pada {code}?",
    "confirm_yes": "Padam",
    "confirm_no": "Batal",
    "slot_replace": "Ganti",
    "slot_remove": "Buang",
    "slot_drop": "Lepaskan imej atau ketik untuk memilih",
    "platform_sub": {
      "ig_post": "Siaran",
      "ig_reel": "Reel",
      "ig_story": "Cerita",
      "fb_post": "Hantaran",
      "threads": "Kad",
      "tiktok": "Menegak",
      "yt_short": "Shorts",
      "linkedin": "Siaran",
      "rednote": "Nota",
      "wechat": "Saluran",
      "line": "VOOM",
      "zalo": "Akaun Rasmi",
      "x": "Siaran imej"
    },
    "platform_audience": {
      "ig_post": "Berasaskan estetika · 18-44 · mudah alih",
      "ig_reel": "Mudah alih · 18-34 · suapan pantas",
      "ig_story": "Pengikut setia · semakan harian",
      "fb_post": "Pelbagai umur · bermaklumat",
      "threads": "Utamakan teks · profesional 25-44",
      "tiktok": "Asli mudah alih · 18-34 · utamakan audio",
      "yt_short": "Pencari tutorial · 25-44",
      "linkedin": "B2B · penulis spesifikasi · kontraktor",
      "rednote": "Gaya hidup · 22-35 · editorial tapak bina",
      "wechat": "Pengikut saluran · 30-55 · profesional industri",
      "line": "TW · JP semakan harian · pengikut akaun rasmi",
      "zalo": "Teras VN · 25-45 · pengguna pemesej harian",
      "x": "Pencari maklumat JP · profesional industri · berteraskan berita"
    },
    "market_voice_social": {
      "tw": "Formal berwibawa · bukti teknikal",
      "hk": "Dwibahasa padat · profesional bandar",
      "my": "Bahasa Inggeris pan-Asia · pragmatik tapak bina",
      "vn": "Terus terang · berteraskan projek dan nilai",
      "jp": "Terkawal · tepat ala ketukangan",
      "ms": "Bahasa Melayu · praktikal, berteraskan projek"
    },
    "market_culture_social": {
      "tw": "Berpandukan spesifikasi, mempercayai kelayakan pengilang. Label dwibahasa dialu-alukan; unit metrik; toleransi perlu dinyatakan.",
      "hk": "Tajuk dwibahasa (Cina Tradisional + Inggeris). Ringkas, berteraskan nilai, nada kontraktor bandar. WhatsApp ialah saluran sebut harga standard.",
      "my": "Berteraskan bahasa Inggeris dengan sentuhan pelbagai bahasa. Bingkai ROI / nilai projek; kelayakan CIDB · SIRIM memberi keyakinan.",
      "vn": "Salinan utama dalam bahasa Vietnam. Harga seunit yang jelas; mesej \"Dibina untuk projek besar\"; metrik, bukan imperial.",
      "jp": "Visual utama tenang, tidak riuh. Spesifikasi tepat dan kandungan panjang membina kepercayaan; rujukan JIS / JASS dihargai; ketepatan huruf serif.",
      "ms": "Salinan bahasa Melayu untuk kontraktor tempatan, pemaju dan projek sektor awam. Kekalkan istilah teknikal dan kod produk supaya mudah dikenali."
    },
    "format_label": {
      "card_a5p": "Kad A5",
      "card_a6l": "Kad A6",
      "square": "Segi empat sama",
      "story": "Cerita",
      "banner": "Sepanduk E-mel"
    },
    "format_sub": {
      "card_a5p": "Potret · 148×210mm",
      "card_a6l": "Landskap · 148×105mm",
      "square": "1080 · E-mel · Line",
      "story": "1080×1920 · Menegak",
      "banner": "1920×1080 · Lebar"
    },
    "event_label": {
      "opening": "Majlis Perasmian",
      "launch": "Pelancaran Produk",
      "summit": "Sidang Kemuncak Pengedar",
      "exhibition": "Reruai Pameran",
      "training": "Bengkel Latihan",
      "anniversary": "Ulang Tahun",
      "dinner": "Makan Malam Rakan Kongsi"
    },
    "event_hint": {
      "opening": "Cawangan · bilik pameran · kilang",
      "launch": "Produk · sistem baharu",
      "summit": "Perhimpunan tahunan rakan kongsi",
      "exhibition": "Sambutan di pameran perdagangan",
      "training": "Aplikator · penulis spesifikasi",
      "anniversary": "Pencapaian · gala",
      "dinner": "Penghargaan · hujung tahun"
    },
    "market_voice_invite": {
      "tw": "Formal · mesra · hormat teknikal",
      "hk": "Dwibahasa · ringkas · profesional bandar",
      "my": "Utamakan BI · pan-Asia · pragmatik",
      "vn": "Terus terang · hormat · berteraskan projek",
      "jp": "Terkawal · keigo · ketepatan",
      "ms": "Bahasa Melayu · sopan · penuh hormat"
    },
    "market_culture_invite": {
      "tw": "Dwibahasa (Cina Tradisional + Inggeris) dialu-alukan untuk peringkat eksekutif. Gelaran hormat untuk VIP. Peka kalendar lunar semasa menetapkan tarikh.",
      "hk": "Cina Tradisional + Inggeris bersebelahan. RSVP bersama melalui WhatsApp + e-mel. Tepat masa, berimej premium; alamat tempat dalam bahasa Inggeris dan Cina.",
      "my": "Bahasa Inggeris utama, sentuhan ringan pelbagai bahasa. Nota katering mesra halal jika berkaitan. Pilihan pakaian smart-casual / batik.",
      "vn": "Salinan utama dalam bahasa Vietnam. Hierarki pejabat penting; sapa VIP dengan gelaran penuh. Pembukaan dengan sambutan teh adalah kebiasaan.",
      "jp": "Visual utama tenang, banyak ruang negatif. Keigo sepanjang masa. Peta / stesen terdekat dijangka. Ketepatan masa tidak boleh dikompromi.",
      "ms": "Ungkapan jemputan bahasa Melayu yang formal; katering mesra halal; RSVP melalui WhatsApp dan e-mel."
    },
    "market_name": {
      "tw": "Taiwan",
      "hk": "Hong Kong",
      "my": "Malaysia (Bahasa Inggeris)",
      "vn": "Vietnam",
      "jp": "Jepun",
      "ms": "Malaysia (Bahasa Melayu)"
    },
    "ed": {
      "saved": "Suntingan disimpan secara automatik dalam pelayar ini.",
      "edited_n": "{n} disunting",
      "restore": "Pulihkan nilai asal",
      "confirm_again": "Tekan sekali lagi untuk sahkan",
      "br_hint": "Hidupkan mod sunting di atas brosur, kemudian ketik mana-mana teks untuk mengubahnya. Kod produk mengikut senarai produk; foto diletakkan dalam slot imej setiap halaman.",
      "br_brand_note": "Butiran syarikat (baris jenama, pejabat, telefon, e-mel, halaman syarikat) terpakai pada semua produk.",
      "br_brand_n": "{n} seluruh syarikat",
      "br_reset_brand": "Set semula butiran syarikat",
      "over": "Halaman {n}: kandungan melebihi halaman sebanyak {mm} mm. Sila pendekkan teks.",
      "fit": "Halaman {n}: teks dikecilkan kepada {pct}% supaya muat.",
      "label_fallback": "{code} tiada label baldi 20 L, jadi {label} dipaparkan di sini. Produk yang dipilih untuk templat lain tidak berubah.",
      "slot_unprinted": "Tidak dieksport selagi kosong",
      "tds_hint": "Nama produk dan subtajuk dipaparkan pada pengepala TDS. Sunting teks bahagian dalam editor TDS di bawah pratonton.",
      "bleed": "Sedia cetak: lebihan 3 mm + tanda potong",
      "bleed_hint": "Untuk cetakan ofset atau fleksografi: menambah lebihan 3 mm dan tanda potong di sekeliling setiap halaman PDF.",
      "lh_cont": "sambungan",
      "lh_pages": "Surat ini sepanjang {n} halaman.",
      "label_sheet": "Helaian label pengedaran Vietnam (17 label) ↗",
      "pick_date": "Pilih tarikh (hari ditambah secara automatik)",
      "doc_lang": "Bahasa dokumen",
      "doc_lang_auto": "Sama seperti antara muka ({lang})",
      "dl_open_tmpl": "Buka dalam Templat",
      "dl_open_page": "Buka halaman",
      "dl_live": "Dijana secara langsung",
      "dl_derived": "Dijana dalam pelayar daripada PNG induk",
      "dl_palette": "4 warna jenama + skala emas, zaitun dan neutral",
      "dl_vector": "Fail vektor induk (AI / EPS / SVG / PDF) tiada dalam pustaka web ini. Sila minta daripada pasukan jenama: touchstone@touchstone-paint.com.",
      "dl_count": "{n} item",
      "dl_none": "Tiada item yang sepadan dengan penapis ini."
    },
    "platform_hook": {
      "ig_post": "Estetik yang menghentikan tatalan",
      "ig_reel": "Tarikan 1 saat, bukti 3 saat",
      "ig_story": "Pengumuman satu bingkai",
      "fb_post": "Tajuk + bukti",
      "threads": "Pembuka perbualan, tanpa melaung",
      "tiktok": "Pembukaan yang menghentikan ibu jari",
      "yt_short": "Tindihan tajuk + lencana pencipta",
      "linkedin": "Kredibiliti teknikal",
      "rednote": "Kad editorial dengan tag",
      "wechat": "Satu kenyataan nilai yang jelas",
      "line": "Pengumuman dwibahasa yang ringkas",
      "zalo": "Nilai terus · diterajui kod produk",
      "x": "Tajuk + bukti dalam satu bingkai"
    },
    "platform_cta": {
      "ig_post": "Simpan · Kongsi",
      "ig_reel": "Simpan · Ikuti",
      "ig_story": "Ketik pautan",
      "fb_post": "Komen · Kongsi",
      "threads": "Balas · Siar semula",
      "tiktok": "Suka · Simpan · Ikuti",
      "yt_short": "Langgan",
      "linkedin": "Minta lembaran data",
      "rednote": "Simpan · Ikuti",
      "wechat": "Ikuti saluran",
      "line": "Tambah akaun rasmi",
      "zalo": "Ikuti · Mesej",
      "x": "Balas · Siar semula"
    },
    "slot_restore": "Pulihkan imej automatik",
    "slot_auto": "Imej automatik · ketik Ganti untuk guna foto anda"
  }
};
  const merge = (base, over) => {
    if (Array.isArray(base)) return Array.isArray(over) && over.length === base.length ? over : base;
    if (base && typeof base === "object") {
      const out = {};
      Object.keys(base).forEach((k) => { out[k] = merge(base[k], over && over[k]); });
      return out;
    }
    return over != null && over !== "" ? over : base;
  };
  Object.keys(UI).forEach((l) => {
    if (window.TS_I18N && window.TS_I18N[l]) window.TS_I18N[l].ui = merge(UI.en, UI[l]);
  });
})();
