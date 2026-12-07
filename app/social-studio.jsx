/* ─────────────────────────────────────────────────────────────────────────
   TOUCHSTONE · Brand DNA · Social Studio
   ────────────────────────────────────────────────────────────────────────
   A guided, two-step generator that produces a brand-locked social asset
   for any combination of (channel × market). The user picks the channel
   first — the studio auto-tunes resolution, aspect, layout, audience
   profile, voice, and consumer-culture treatment for the four Touchstone
   markets + Japan. Headline copy is auto-suggested from product family
   and remains editable. The image slot is optional and replaceable.

   Exports:
     - Single `.tp` page surface inside `.tmpl-canvas` so the existing
       PreviewExport pipeline (PNG / PDF capture) just works.
     - Public component:  window.SocialStudio
   ───────────────────────────────────────────────────────────────────── */
(() => {
  const { useState, useRef, useEffect, useMemo, useCallback } = React;

  // ── DEFAULT ASSET ────────────────────────────────────────────────────
  const DEFAULT_IMAGE = "assets/hero-cinematic.webp";

  // ── PLATFORMS ────────────────────────────────────────────────────────
  // Native pixel resolutions are the export-target; preview is scaled
  // visually but the .tp element stores w/h via inline style so the
  // capture-pipeline emits something close to platform-native.
  const PLATFORMS = [
    // Western
    { id: "ig_post",  region: "WESTERN", label: "Instagram", sub: "Post",   glyph: "IG",  w: 1080, h: 1080, ratio: "1:1",     layout: "square-editorial", audience: "Aesthetic-led · 18-44 · mobile",         hookNote: "Aesthetic stop-scroll",    cta: "Save · Share" },
    { id: "ig_reel",  region: "WESTERN", label: "Instagram", sub: "Reel",   glyph: "RL",  w: 1080, h: 1920, ratio: "9:16",    layout: "vertical-hook",    audience: "Mobile · 18-34 · high-velocity feed",    hookNote: "1-second hook, 3-second proof", cta: "Save · Follow" },
    { id: "ig_story", region: "WESTERN", label: "Instagram", sub: "Story",  glyph: "ST",  w: 1080, h: 1920, ratio: "9:16",    layout: "story-stack",      audience: "Returning followers · daily check-in",   hookNote: "Single-frame announcement", cta: "Tap-through link" },
    { id: "fb_post",  region: "WESTERN", label: "Facebook",  sub: "Post",   glyph: "fb",  w: 1080, h: 1080, ratio: "1:1",     layout: "square-editorial", audience: "Mixed-age · informational",              hookNote: "Headline + proof",          cta: "Comment · Share" },
    { id: "threads",  region: "WESTERN", label: "Threads",   sub: "Card",   glyph: "@",   w: 1080, h: 1080, ratio: "1:1",     layout: "text-thread",      audience: "Text-first · 25-44 professional",        hookNote: "Conversation starter, no shouting", cta: "Reply · Repost" },
    { id: "tiktok",   region: "WESTERN", label: "TikTok",    sub: "Vertical", glyph: "tt", w: 1080, h: 1920, ratio: "9:16",   layout: "vertical-hook",    audience: "Mobile-native · 18-34 · audio-first",    hookNote: "Thumb-stoppable opener",    cta: "Like · Save · Follow" },
    { id: "yt_short", region: "WESTERN", label: "YouTube",   sub: "Shorts", glyph: "YT",  w: 1080, h: 1920, ratio: "9:16",    layout: "vertical-hook",    audience: "Tutorial seekers · 25-44",               hookNote: "Title overlay + creator badge", cta: "Subscribe" },
    { id: "linkedin", region: "WESTERN", label: "LinkedIn",  sub: "Post",   glyph: "in",  w: 1200, h: 627,  ratio: "1.91:1",  layout: "wide-billboard",   audience: "B2B · spec writers · contractors",       hookNote: "Technical credibility",     cta: "Request datasheet" },
    // Asian
    { id: "rednote",  region: "ASIAN",   label: "Xiaohongshu", sub: "Note", glyph: "小红", w: 1242, h: 1660, ratio: "3:4",     layout: "lifestyle-card",   audience: "Lifestyle · 22-35 · jobsite editorial",  hookNote: "Editorial card with tags",  cta: "收藏 · Follow" },
    { id: "wechat",   region: "ASIAN",   label: "WeChat",    sub: "Channels", glyph: "WX", w: 1080, h: 1920, ratio: "9:16",   layout: "story-stack",      audience: "Channel followers · 30-55 · industry pros", hookNote: "Single clear value statement", cta: "关注视频号" },
    { id: "line",     region: "ASIAN",   label: "Line",      sub: "VOOM",   glyph: "LN",  w: 1080, h: 1080, ratio: "1:1",     layout: "square-editorial", audience: "TW · JP daily check-in · official-acct followers", hookNote: "Concise bilingual announcement", cta: "加入官方帳號" },
    { id: "zalo",     region: "ASIAN",   label: "Zalo",      sub: "Official Account", glyph: "Zo", w: 1080, h: 1080, ratio: "1:1", layout: "square-editorial", audience: "VN core · 25-45 · daily messenger users",   hookNote: "Direct value · product-code led", cta: "Quan tâm · Inbox" },
    { id: "x",        region: "ASIAN",   label: "X",         sub: "Image post", glyph: "X",  w: 1600, h: 900,  ratio: "16:9",    layout: "wide-billboard",   audience: "JP info-seekers · industry pros · news-led", hookNote: "Headline + proof in one frame",  cta: "Reply · Repost" },
  ];

  // ── MARKETS ──────────────────────────────────────────────────────────
  const MARKETS = [
    { id: "tw", code: "TW", name: "Taiwan",     native: "台灣", lang: "zh-TW", palette: "olive",  voice: "Formal authoritative · technical proof",  culture: "Spec-led, trusts manufacturer credentials. Bilingual labels welcomed; metric units; tolerances expected.",      reg: "CNS · BSMI" },
    { id: "hk", code: "HK", name: "Hong Kong",  native: "香港", lang: "zh-HK", palette: "black",  voice: "Punchy bilingual · urban-pro",            culture: "Bilingual headlines (TC + EN). Concise, value-led, urban contractor tone. WhatsApp is the standard quote channel.", reg: "BD · HKHA" },
    { id: "my", code: "MY", name: "Malaysia",   native: "MY",   lang: "en-MY", palette: "warm",   voice: "Pan-Asian English · jobsite-pragmatic",   culture: "English-led with light multilingual notes. ROI / project-value framing; CIDB · SIRIM credentials reassure.",       reg: "CIDB · SIRIM" },
    { id: "ms", code: "MY", name: "Malaysia", native: "BM",   lang: "ms",    palette: "warm",   voice: "Bahasa Melayu · practical, project-led",   culture: "Malay-language copy for local contractors, developers and public-sector projects. Keep technical terms and product codes recognizable.", reg: "CIDB · SIRIM" },
    { id: "vn", code: "VN", name: "Vietnam",    native: "VN",   lang: "vi",    palette: "brown",  voice: "Direct · project- and value-led",          culture: "Vietnamese hero copy. Clear unit pricing; \"Made for big projects\" framing; metric, no imperial.",                 reg: "TCVN" },
    { id: "jp", code: "JP", name: "Japan",      native: "日本", lang: "ja",    palette: "paper",  voice: "Restrained · craftsmanship-precise",       culture: "Quiet hero, no shouting. Precise specs and long-form trust; JIS / JASS references valued; serif precision.",      reg: "JIS · JASS" },
  ];

  // App language → default market mapping. When the user changes the
  // global language switcher at the top, the studio defaults its market
  // to the closest cultural match. User can still override after.
  const LANG_MARKET = { en: "my", zh: "tw", ja: "jp", vi: "vn", ms: "ms" };
  // Language the artwork copy is written in, per market.
  const MARKET_TEXT_LANG = { tw: "zh", hk: "zh", my: "en", ms: "ms", vn: "vi", jp: "ja" };

  // ── Studio drafts, saved in this browser ──────────────────────────────
  // Copy typed into a studio is kept per draft key (e.g. product × market)
  // and survives language, market and template switches and reloads.
  const lsRead = (key) => { try { const x = JSON.parse(localStorage.getItem(key) || "null"); return x && typeof x === "object" ? x : null; } catch (e) { return null; } };
  const lsWrite = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} };
  function usePersistedState(key, init) {
    const [v, setV] = useState(() => { const x = lsRead(key); return x != null ? x : init; });
    useEffect(() => { lsWrite(key, v); }, [key, v]);
    return [v, setV];
  }
  function useStudioDrafts(key) {
    const [all, setAll] = usePersistedState(key, {});
    const has = (dk) => !!(all[dk] && Object.keys(all[dk]).length);
    const field = (dk, k, def) => (all[dk] && Object.prototype.hasOwnProperty.call(all[dk], k) ? all[dk][k] : def);
    const set = (dk, k, v, def) => setAll((cur) => {
      const o = Object.assign({}, cur[dk]);
      if (v == null || v === def) delete o[k]; else o[k] = v;
      const n = Object.assign({}, cur);
      if (Object.keys(o).length) n[dk] = o; else delete n[dk];
      return n;
    });
    const clear = (dk) => setAll((cur) => { const n = Object.assign({}, cur); delete n[dk]; return n; });
    return { has, field, set, clear };
  }
  window.TsStudioHooks = { usePersistedState, useStudioDrafts };
  // Platform chrome printed on the artwork follows the market's language.
  const CARD_CHROME = {
    en: { reply: "Reply", repost: "Repost", like: "Like", tag: "#Construction" },
    zh: { reply: "回覆", repost: "轉發", like: "讚", tag: "#建築工程" },
    ja: { reply: "返信", repost: "リポスト", like: "いいね", tag: "#建設" },
    vi: { reply: "Trả lời", repost: "Đăng lại", like: "Thích", tag: "#XâyDựng" },
    ms: { reply: "Balas", repost: "Siar semula", like: "Suka", tag: "#Pembinaan" },
  };
  const chromeOf = (market) => CARD_CHROME[MARKET_TEXT_LANG[market && market.id] || "en"] || CARD_CHROME.en;

  // Brand-level "promote the company itself" option in the product picker.
  const BRAND_PROMO = { id: "__BRAND__", name: "TOUCHSTONE · brand promotion", family: "DEFAULT", isBrand: true };

  // ── STUDIO UI STRINGS ────────────────────────────────────────────────
  // All chrome labels (steps, AUTO-TUNED FOR YOU rows, copy field labels)
  // follow the host app language. The technical descriptors stored in
  // PLATFORMS / MARKETS (audience, voice, culture) stay in English for now.
  const SS_T = {
    en: {
      studio_eyebrow: "BRAND DNA · SOCIAL STUDIO",
      studio_title:   "A single tool. Every channel. Every market.",
      studio_lede:    "Pick what you're promoting, then a channel, then a market — the studio auto-tunes resolution, layout, audience, voice and consumer-culture treatment to Touchstone brand DNA. The active app language ({LANG}) sets the default market; drop in your own image, edit the copy, export.",
      promote:        "PROMOTE",
      brand_option:   "— TOUCHSTONE · Brand promotion —",
      step_channel:   "CHANNEL",          step_channel_q: "Where will this run?",
      step_market:    "MARKET · CONSUMER CULTURE", step_market_q: "Who will see it?",
      group_western:  "Global & Western",  group_asian:    "Asia · Greater China",
      auto_h:         "AUTO-TUNED FOR YOU",
      product_name:   "Product name",
      product_code:   "Product article code",
      resolution:     "Resolution",        native_export:  "native export",
      aspect:         "Aspect",            layout:         "Layout",
      audience:       "Target audience",   hook:           "Hook strategy",
      cta:            "CTA convention",    market:         "Market",
      voice:          "Voice",             culture:        "Consumer culture",
      regulator:      "Regulator / cred",  color:          "Color treatment",
      image_h:        "IMAGE",             copy_h:         "COPY",
      eyebrow:        "Eyebrow",           headline:       "Headline",
      headline_hint:  "(press Enter for a new line)",
      sub:            "Sub",               cta_label:      "CTA",
      btn_upload:     "Upload",            btn_replace:    "Replace",
      btn_remove:     "Remove",            btn_reset:      "Reset to default",
      btn_restore:    "Restore auto-suggested copy",
      drag_hint:      "DROP AN IMAGE ANYWHERE OVER THE CANVAS · OR USE THE IMAGE PANEL →",
      image_hint:     "JPG / PNG · drop anywhere over the canvas or click Upload. Default is the Touchstone cinematic hero.",
      drop_release:   "RELEASE TO REPLACE IMAGE",
    },
    zh: {
      studio_eyebrow: "品牌 DNA · 社群工作室",
      studio_title:   "一個工具,涵蓋所有通路與市場。",
      studio_lede:    "選擇要推廣的內容,再選通路與市場 — 工作室將依 Touchstone 品牌 DNA,自動調整解析度、版型、受眾、語調與消費文化。系統語言 ({LANG}) 將設定預設市場;可上傳圖片、編輯文案,並輸出檔案。",
      promote:        "推廣項目",
      brand_option:   "— TOUCHSTONE · 品牌推廣 —",
      step_channel:   "通路",             step_channel_q: "將投放於何處?",
      step_market:    "市場 · 消費文化",   step_market_q: "受眾是誰?",
      group_western:  "全球與西方",       group_asian:    "亞洲與大中華",
      auto_h:         "為您自動微調",
      product_name:   "推廣名稱",
      product_code:   "產品料號",
      resolution:     "解析度",           native_export:  "原生輸出",
      aspect:         "畫面比例",         layout:         "版型",
      audience:       "目標受眾",         hook:           "切入策略",
      cta:            "行動呼籲",         market:         "市場",
      voice:          "語調",             culture:        "消費文化",
      regulator:      "法規 / 認證",      color:          "色彩搭配",
      image_h:        "圖片",             copy_h:         "文案",
      eyebrow:        "副標籤",           headline:       "主標題",
      headline_hint:  "（按 Enter 換行）",
      sub:            "說明文字",         cta_label:      "行動呼籲",
      btn_upload:     "上傳",             btn_replace:    "更換",
      btn_remove:     "移除",             btn_reset:      "還原預設",
      btn_restore:    "還原自動建議文案",
      drag_hint:      "可將圖片拖曳至畫布,或於右側面板上傳 →",
      image_hint:     "JPG / PNG · 直接拖曳至畫布或點擊上傳。預設為 Touchstone 經典主視覺。",
      drop_release:   "放開以更換圖片",
    },
    ja: {
      studio_eyebrow: "BRAND DNA · ソーシャル・スタジオ",
      studio_title:   "ひとつのツールで、すべてのチャネル、すべての市場。",
      studio_lede:    "プロモートする対象を選び、チャネル、市場の順に選択 — Touchstone ブランド DNA に基づき、解像度・レイアウト・ターゲット・ボイス・消費文化を自動調整します。現在のアプリ言語 ({LANG}) で既定市場を設定。画像のアップロード、コピーの編集、書き出しが可能です。",
      promote:        "プロモート",
      brand_option:   "— TOUCHSTONE · ブランド ―",
      step_channel:   "チャネル",         step_channel_q: "どこで配信しますか?",
      step_market:    "市場 · 消費文化",   step_market_q: "誰に見せますか?",
      group_western:  "グローバル / 欧米", group_asian:    "アジア / 大中華圏",
      auto_h:         "AUTO-TUNED",
      product_name:   "製品名",
      product_code:   "製品型番",
      resolution:     "解像度",           native_export:  "ネイティブ書出し",
      aspect:         "アスペクト比",     layout:         "レイアウト",
      audience:       "ターゲット",       hook:           "フックの戦略",
      cta:            "CTA 慣例",         market:         "市場",
      voice:          "ボイス",           culture:        "消費者文化",
      regulator:      "規格 / 認証",      color:          "カラー設計",
      image_h:        "イメージ",         copy_h:         "コピー",
      eyebrow:        "サブ見出し",       headline:       "見出し",
      headline_hint:  "（Enter で改行）",
      sub:            "サブテキスト",     cta_label:      "CTA",
      btn_upload:     "アップロード",     btn_replace:    "差し替え",
      btn_remove:     "削除",             btn_reset:      "既定値に戻す",
      btn_restore:    "自動提案コピーに戻す",
      drag_hint:      "画像をキャンバスにドロップ、または右側パネルから操作してください →",
      image_hint:     "JPG / PNG · キャンバスにドロップ、または「アップロード」をクリック。既定は Touchstone シネマティック・ヒーロー。",
      drop_release:   "離して画像を差し替え",
    },
    vi: {
      studio_eyebrow: "BRAND DNA · SOCIAL STUDIO",
      studio_title:   "Một công cụ. Mọi kênh. Mọi thị trường.",
      studio_lede:    "Chọn nội dung quảng bá, kênh, rồi thị trường — studio tự động tinh chỉnh độ phân giải, bố cục, đối tượng, giọng và văn hóa tiêu dùng theo Brand DNA của Touchstone. Ngôn ngữ ứng dụng ({LANG}) thiết lập thị trường mặc định; tải ảnh, chỉnh nội dung, xuất file.",
      promote:        "QUẢNG BÁ",
      brand_option:   "— TOUCHSTONE · Quảng bá thương hiệu —",
      step_channel:   "KÊNH",            step_channel_q: "Chạy ở đâu?",
      step_market:    "THỊ TRƯỜNG · VĂN HÓA", step_market_q: "Ai sẽ xem?",
      group_western:  "Toàn cầu & phương Tây", group_asian: "Châu Á · Hoa-văn",
      auto_h:         "TỰ ĐỘNG TÙY CHỈNH",
      product_name:   "Tên sản phẩm",
      product_code:   "Mã sản phẩm",
      resolution:     "Độ phân giải",     native_export:  "xuất nguyên bản",
      aspect:         "Tỉ lệ khung",      layout:         "Bố cục",
      audience:       "Đối tượng",        hook:           "Chiến lược hook",
      cta:            "Quy chuẩn CTA",    market:         "Thị trường",
      voice:          "Giọng",            culture:        "Văn hóa tiêu dùng",
      regulator:      "Tiêu chuẩn",       color:          "Tông màu",
      image_h:        "HÌNH ẢNH",         copy_h:         "NỘI DUNG",
      eyebrow:        "Phụ đề",           headline:       "Tiêu đề",
      headline_hint:  "(nhấn Enter để xuống dòng)",
      sub:            "Mô tả",            cta_label:      "CTA",
      btn_upload:     "Tải lên",          btn_replace:    "Thay thế",
      btn_remove:     "Xóa",              btn_reset:      "Khôi phục mặc định",
      btn_restore:    "Khôi phục nội dung tự động",
      drag_hint:      "Kéo thả hình bất cứ đâu trên khung, hoặc dùng bảng IMAGE bên phải →",
      image_hint:     "JPG / PNG · kéo thả lên khung hoặc bấm Tải lên. Mặc định là hình hero Touchstone.",
      drop_release:   "Thả để thay hình",
    },
    ms: {
      studio_eyebrow: "BRAND DNA · SOCIAL STUDIO",
      studio_title:   "Satu alat. Setiap saluran. Setiap pasaran.",
      studio_lede:    "Pilih yang dipromosi, saluran, kemudian pasaran — studio melaras resolusi, susun atur, sasaran, nada dan budaya pengguna kepada DNA jenama Touchstone. Bahasa aplikasi ({LANG}) menetapkan pasaran lalai; muat naik imej, edit teks, eksport.",
      promote:        "PROMOSI",
      brand_option:   "— TOUCHSTONE · Promosi jenama —",
      step_channel:   "SALURAN",         step_channel_q: "Di mana ia akan dipaparkan?",
      step_market:    "PASARAN · BUDAYA", step_market_q: "Siapa yang akan melihat?",
      group_western:  "Global & Barat",   group_asian:   "Asia · Tionghoa Raya",
      auto_h:         "DILARAS UNTUK ANDA",
      product_name:   "Nama produk",
      product_code:   "Kod produk",
      resolution:     "Resolusi",         native_export:  "eksport asli",
      aspect:         "Nisbah",           layout:         "Susun atur",
      audience:       "Sasaran",          hook:           "Strategi hook",
      cta:            "Konvensyen CTA",   market:         "Pasaran",
      voice:          "Nada",             culture:        "Budaya pengguna",
      regulator:      "Pengawal selia",   color:          "Layanan warna",
      image_h:        "IMEJ",             copy_h:         "TEKS",
      eyebrow:        "Sub-tajuk",        headline:       "Tajuk utama",
      headline_hint:  "(tekan Enter untuk baris baharu)",
      sub:            "Subteks",          cta_label:      "CTA",
      btn_upload:     "Muat naik",        btn_replace:    "Ganti",
      btn_remove:     "Buang",            btn_reset:      "Tetapkan semula",
      btn_restore:    "Pulihkan teks auto",
      drag_hint:      "Seret imej ke kanvas, atau gunakan panel IMEJ di sebelah kanan →",
      image_hint:     "JPG / PNG · seret ke kanvas atau klik Muat naik. Lalai adalah hero Touchstone.",
      drop_release:   "LEPAS UNTUK GANTI IMEJ",
    },
  };
  const ssT = (lang) => SS_T[(lang || "en").toLowerCase()] || SS_T.en;

  // ── AUTO-SUGGEST COPY (family × market) ──────────────────────────────
  // Copy by product category × market. {code} and {name} are filled with
  // the selected product (localised to the market's language). No numeric
  // performance claims here: one row serves many products.
  const COPY = {
    INJECTION: {
      tw: { eyebrow: "裂縫灌注止漏", headline: "即時封堵\n結構長存", sub: "{name} · 專業 PU 灌注止漏系統", cta: "查看 {code} 技術資料" },
      hk: { eyebrow: "INJECTION · 灌注", headline: "Stop the leak.\n即刻止漏。", sub: "{name} · PU 灌注止漏", cta: "WhatsApp 查詢 {code}" },
      my: { eyebrow: "INJECTION RESINS", headline: "Stop the leak.\nSeal the source.", sub: "{name} · PU injection for leak sealing", cta: "See {code} datasheet" },
      ms: { eyebrow: "RESIN SUNTIKAN", headline: "Hentikan kebocoran.\nTutup puncanya.", sub: "{name} · sistem suntikan PU profesional", cta: "Lihat TDS {code}" },
      vn: { eyebrow: "NHỰA BƠM TRÁM NỨT", headline: "Bịt kín nguồn rò.\nXử lý tận gốc.", sub: "{name} · giải pháp bơm PU chống rò rỉ", cta: "Tài liệu kỹ thuật {code}" },
      jp: { eyebrow: "注入材", headline: "漏れを、\nその場で止める。", sub: "{name} · ポリウレタン系注入材", cta: "{code} の技術資料を見る" },
    },
    WATERPROOF: {
      tw: { eyebrow: "防水系統", headline: "極致防水\n為每一項工程而生", sub: "{name} · Engineered to Endure", cta: "查看 {code} 技術資料" },
      hk: { eyebrow: "WATERPROOF · 防水", headline: "Seal it once.\n滴水不漏。", sub: "{name} · 長效防水保護", cta: "WhatsApp 報價 · {code}" },
      my: { eyebrow: "WATERPROOF SYSTEM", headline: "Seal once.\nBuilt to last.", sub: "{name} · complete waterproofing systems", cta: "Request {code} datasheet" },
      ms: { eyebrow: "SISTEM KALIS AIR", headline: "Kalis air yang kukuh.\nKeyakinan berpanjangan.", sub: "{name} · sistem kalis air profesional", cta: "Dapatkan TDS {code}" },
      vn: { eyebrow: "HỆ THỐNG CHỐNG THẤM", headline: "Chống thấm bền vững.\nTự tin lâu dài.", sub: "{name} · giải pháp chống thấm chuyên nghiệp", cta: "Xem TDS {code}" },
      jp: { eyebrow: "防水システム", headline: "確かな防水を、\n長く。", sub: "{name} · 建物を守る防水システム", cta: "{code} の技術資料を見る" },
    },
    FLOORING: {
      tw: { eyebrow: "工業地坪", headline: "耐用地坪\n為產線而生", sub: "{name} · 環氧樹脂地坪系統", cta: "查看 {code} 技術資料" },
      hk: { eyebrow: "INDUSTRIAL FLOORING", headline: "Floors that\noutlast the shift.", sub: "{name} · Epoxy 環氧地坪", cta: "WhatsApp 查詢 {code}" },
      my: { eyebrow: "INDUSTRIAL FLOORING", headline: "Floors built\nfor the shift.", sub: "{name} · epoxy flooring systems", cta: "Request {code} datasheet" },
      ms: { eyebrow: "LANTAI INDUSTRI", headline: "Lantai tahan lasak\nuntuk setiap syif.", sub: "{name} · sistem lantai epoksi profesional", cta: "Dapatkan TDS {code}" },
      vn: { eyebrow: "SÀN CÔNG NGHIỆP", headline: "Sàn bền\ncho mọi ca làm việc.", sub: "{name} · hệ thống sàn epoxy", cta: "Xem TDS {code}" },
      jp: { eyebrow: "産業用フロア", headline: "現場を支える、\n長寿命フロア。", sub: "{name} · エポキシ樹脂系システム", cta: "{code} の仕様を見る" },
    },
    SPORT: {
      tw: { eyebrow: "運動場地系統", headline: "專業場地\n為每一場賽事而生", sub: "{name} · 專業運動場地解決方案", cta: "查看 {code} 技術資料" },
      hk: { eyebrow: "SPORT SURFACING · 運動場", headline: "Built for play.\n場場出色。", sub: "{name} · 專業運動場地面", cta: "WhatsApp 查詢 {code}" },
      my: { eyebrow: "SPORT SURFACING", headline: "Courts built\nfor every game.", sub: "{name} · sport-court systems", cta: "Request {code} datasheet" },
      ms: { eyebrow: "PERMUKAAN SUKAN", headline: "Gelanggang berkualiti\nuntuk setiap permainan.", sub: "{name} · sistem permukaan gelanggang sukan", cta: "Dapatkan TDS {code}" },
      vn: { eyebrow: "SÂN THỂ THAO", headline: "Mặt sân chuẩn\ncho mọi trận đấu.", sub: "{name} · hệ thống sơn sân thể thao", cta: "Xem TDS {code}" },
      jp: { eyebrow: "スポーツサーフェス", headline: "競技を支える、\n確かなコート。", sub: "{name} · スポーツコート舗装システム", cta: "{code} の技術資料を見る" },
    },
    OTHER: {
      tw: { eyebrow: "特殊表面保護", headline: "專業防護\n守護每一處細節", sub: "{name} · 表面保護解決方案", cta: "查看 {code} 技術資料" },
      hk: { eyebrow: "SPECIALTY · 表面保護", headline: "Protect the details.\n細節見真章。", sub: "{name} · 特殊表面保護", cta: "WhatsApp 查詢 {code}" },
      my: { eyebrow: "SPECIALTY PROTECTION", headline: "Protect every\nsurface.", sub: "{name} · specialty surface protection", cta: "Request {code} datasheet" },
      ms: { eyebrow: "PERLINDUNGAN KHAS", headline: "Lindungi setiap\npermukaan.", sub: "{name} · perlindungan permukaan khas", cta: "Dapatkan TDS {code}" },
      vn: { eyebrow: "BẢO VỆ BỀ MẶT", headline: "Bảo vệ\ntừng bề mặt.", sub: "{name} · giải pháp bảo vệ chuyên dụng", cta: "Xem TDS {code}" },
      jp: { eyebrow: "表面保護", headline: "細部まで、\n美しく守る。", sub: "{name} · 特殊表面保護材", cta: "{code} の技術資料を見る" },
    },
    DEFAULT: {
      tw: { eyebrow: "TOUCHSTONE", headline: "全球視野\n在地深耕", sub: "專業建材製造商 · 台灣總部", cta: "瞭解更多" },
      hk: { eyebrow: "TOUCHSTONE", headline: "Global vision.\n在地深耕。", sub: "Professional building materials · 專業建材", cta: "WhatsApp 查詢" },
      my: { eyebrow: "TOUCHSTONE", headline: "Global vision,\nlocal presence.", sub: "Professional building materials", cta: "Learn more" },
      ms: { eyebrow: "TOUCHSTONE", headline: "Visi global,\nkehadiran tempatan.", sub: "Pengilang bahan binaan profesional", cta: "Ketahui lebih lanjut" },
      vn: { eyebrow: "TOUCHSTONE", headline: "Tầm nhìn toàn cầu —\nhiện diện địa phương.", sub: "Nhà sản xuất vật liệu xây dựng chuyên nghiệp", cta: "Tìm hiểu thêm" },
      jp: { eyebrow: "TOUCHSTONE", headline: "グローバル視点、\n現地に根ざす。", sub: "プロフェッショナル建材メーカー", cta: "詳しく見る" },
    },
  };

  // ── PALETTE PER MARKET ───────────────────────────────────────────────
  // Each treatment shifts surface + accent without leaving the 5 Pantones.
  const PALETTES = {
    olive:  { bg: "var(--ts-olive-700)", surface: "var(--ts-olive-700)", ink: "var(--ts-white)",      hi: "var(--ts-gold-300)", rule: "var(--ts-gold-500)", chip: "var(--ts-gold-500)" },
    black:  { bg: "var(--ts-olive-900)", surface: "var(--ts-olive-900)", ink: "var(--ts-white)",      hi: "var(--ts-gold-300)", rule: "var(--ts-gold-500)", chip: "var(--ts-gold-300)" },
    warm:   { bg: "var(--ts-olive-700)", surface: "var(--ts-olive-700)", ink: "var(--ts-white)",      hi: "var(--ts-gold-500)", rule: "var(--ts-gold-500)", chip: "var(--ts-gold-500)" },
    brown:  { bg: "var(--ts-olive-700)", surface: "var(--ts-olive-700)", ink: "var(--ts-white)",      hi: "var(--ts-gold-300)", rule: "var(--ts-gold-700)", chip: "var(--ts-gold-700)" },
    paper:  { bg: "var(--ts-paper)",     surface: "var(--ts-paper)",    ink: "var(--ts-olive-900)",  hi: "var(--ts-gold-700)", rule: "var(--ts-gold-500)", chip: "var(--ts-gold-700)" },
  };

  // ── HOOK: image dropzone state ────────────────────────────────────────
  function useImageSlot(defaultSrc) {
    const [src, setSrc] = useState(defaultSrc);
    const [drag, setDrag] = useState(false);
    const inputRef = useRef(null);
    const onFile = useCallback((file) => {
      if (!file || !file.type || !file.type.startsWith("image/")) return;
      const r = new FileReader();
      r.onload = (e) => setSrc(e.target.result);
      r.readAsDataURL(file);
    }, []);
    const handlers = {
      onDragOver: (e) => { e.preventDefault(); setDrag(true); },
      onDragLeave: () => setDrag(false),
      onDrop: (e) => { e.preventDefault(); setDrag(false); onFile(e.dataTransfer.files && e.dataTransfer.files[0]); },
    };
    const replace = () => inputRef.current && inputRef.current.click();
    const clear = () => setSrc(defaultSrc);
    const isCustom = src !== defaultSrc;
    return { src, setSrc, drag, handlers, inputRef, replace, clear, isCustom, onFile };
  }

  // ── PREVIEW SIZING ───────────────────────────────────────────────────
  // Compute on-screen pixel dims for the .tp from native w/h, capped to
  // a comfortable preview box. The aspect ratio is preserved exactly.
  function previewDims(w, h, maxW, maxH) {
    const r = w / h;
    let H = maxH, W = H * r;
    if (W > maxW) { W = maxW; H = W / r; }
    return { W: Math.round(W), H: Math.round(H) };
  }

  // ── BRAND-DNA LAYOUTS (the asset itself, rendered inside `.tp`) ──────
  // Every layout uses brand tokens only — no invented colors. Variation
  // is purely typographic, compositional, and palette-shifted.
  //
  // DESIGN NOTE — Touchstone CIS × Apple aesthetic:
  // The brand mark + "TOUCHSTONE" wordmark are the anchor of every layout
  // (oversized for hero identification). Layouts lean into Apple-style
  // generosity: more negative space, single-idea framing, tight Georgia
  // tracking, image-dominant compositions. All spacing scales with cqw
  // so the proportions hold across every platform aspect.

  // ── Brand lockup ─────────────────────────────────────────────────────
  // Mark + "TOUCHSTONE" wordmark (and optional descriptor). Size variants
  // s / m / l / xl scale via cqw so the lockup reads at every aspect.
  // Brand descriptor under the logo, in the artwork's (market's) language.
  const BRAND_DESC = { en: "Professional building materials", zh: "專業建材製造商", ja: "プロフェッショナル建材メーカー", vi: "Nhà sản xuất vật liệu xây dựng chuyên nghiệp", ms: "Pengeluar bahan binaan profesional" };
  const MARKET_TEXT_LANG_ALL = { tw: "zh", hk: "zh", my: "en", ms: "ms", vn: "vi", jp: "ja" };
  const brandDesc = (market) => BRAND_DESC[MARKET_TEXT_LANG_ALL[market && market.id] || "en"] || BRAND_DESC.en;
  // Localised UI labels (app/i18n-ui.js → TS_I18N[lang].ui, English fallback).
  const uiOf = (l) => ((window.TS_I18N && (window.TS_I18N[(l || "en").toLowerCase()] || window.TS_I18N.en)) || {}).ui || {};
  const uiPick = (U, group, id, fallback) => (U[group] && U[group][id]) || fallback;
  function BrandLockup({ size = "lg", tone = "dark", showDesc = true, market }) {
    return (
      <div className={`ss-brand ss-brand--${size} ss-brand--${tone}`}>
        <img className="ss-brand__mark" src="assets/logo-mark-transparent.png" alt="" />
        <div className="ss-brand__text">
          <div className="ss-brand__name">TOUCHSTONE</div>
          {showDesc && (
            <div className="ss-brand__desc">
              {brandDesc(market)}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Product line — product code + name as a small stamp on the asset.
  // Hidden when the PROMOTE picker is set to TOUCHSTONE brand-only.
  function ProductLine({ product, tone = "dark" }) {
    if (!product || product.isBrand) return null;
    if (!product.code && !product.name) return null;
    return (
      <div className={`ss-l__product ss-l__product--${tone}`}>
        {product.code && <span className="ss-l__product-code">{product.code}</span>}
        {product.code && product.name && <span className="ss-l__product-sep" aria-hidden="true">·</span>}
        {product.name && <span className="ss-l__product-name">{product.name}</span>}
      </div>
    );
  }

  // (1) vertical-hook — TikTok / Reels / YT Shorts / IG Reel
  // Apple-style: huge top brand lockup (Apple homepage hero), photo full
  // bleed, headline anchored low. Minimal chrome — eyebrow lives next to
  // the lockup for an editorial banner feel.
  function LayoutVerticalHook({ copy, pal, market, platform, image, product }) {
    // Photo sits behind a dark veil regardless of market palette, so the
    // brand lockup is always rendered in the dark tone (white wordmark +
    // light-yellow descriptor + brightened mark) so it always shows.
    return (
      <div className="ss-l ss-l--hook" style={{ background: pal.bg }}>
        <div className="ss-l__bg" style={{ backgroundImage: `url(${image})` }} />
        <div className="ss-l__veil" />
        <header className="ss-l__top">
          <BrandLockup size="xl" tone="dark" showDesc={true} market={market} />
        </header>
        <div className="ss-l__hookbody">
          <span className="ss-l__eyebrow" style={{ color: pal.hi }}>{copy.eyebrow}</span>
          <h1 className="ss-l__h" style={{ color: pal.hi }}>{copy.headline}</h1>
          <hr className="ss-l__rule" style={{ background: pal.rule }} />
          <p className="ss-l__sub" style={{ color: pal.ink }}>{copy.sub}</p>
          <ProductLine product={product} tone="dark" />
        </div>
        <footer className="ss-l__foot">
          <span className="ss-l__cta" style={{ background: pal.chip, color: "var(--ts-olive-900)" }}>{copy.cta}</span>
          <span className="ss-l__market" style={{ color: pal.ink }}>{platform.label.toUpperCase()} · {market.code}</span>
        </footer>
      </div>
    );
  }

  // (2) square-editorial — IG / FB / Line / Zalo
  // Image full-bleed background; right-side translucent panel carries
  // the brand and copy. Image is decorative — never pushes the type.
  function LayoutSquareEditorial({ copy, pal, market, platform, image, product }) {
    const isDark = pal.bg !== "var(--ts-paper)";
    const overlay = isDark ? "rgba(62, 45, 1, 0.72)" : "rgba(250, 250, 247, 0.78)";
    return (
      <div className="ss-l ss-l--sqe">
        <div className="ss-l__bg" style={{ backgroundImage: `url(${image})` }} />
        <div className="ss-l__sqe-panel" style={{ background: overlay, color: pal.ink }}>
          <BrandLockup size="m" tone={isDark ? "dark" : "light"} showDesc={false} />
          <span className="ss-l__eyebrow" style={{ color: pal.hi }}>{copy.eyebrow}</span>
          <h1 className="ss-l__h ss-l__h--sqe" style={{ color: pal.hi }}>{copy.headline}</h1>
          <hr className="ss-l__rule ss-l__rule--sm" style={{ background: pal.rule }} />
          <p className="ss-l__sub" style={{ color: pal.ink }}>{copy.sub}</p>
          <ProductLine product={product} tone={isDark ? "dark" : "light"} />
          <span className="ss-l__sqe-tag" style={{ color: pal.hi }}>{platform.label.toUpperCase()} · {market.code} · {market.native}</span>
        </div>
      </div>
    );
  }

  // (3) story-stack — IG / FB Story / WeChat Channels
  // Image full-bleed background; soft dual-gradient veil so the brand
  // lockup top and the headline+CTA bottom stay readable regardless of
  // the photo's content. Lockup is always rendered dark-tone so it shows
  // over the photo regardless of market palette.
  function LayoutStoryStack({ copy, pal, market, platform, image, product }) {
    return (
      <div className="ss-l ss-l--story" style={{ background: pal.bg }}>
        <div className="ss-l__bg" style={{ backgroundImage: `url(${image})` }} />
        <div className="ss-l__veil ss-l__veil--story" />
        <header className="ss-l__story-top">
          <BrandLockup size="lg" tone="dark" showDesc={true} market={market} />
        </header>
        <div className="ss-l__story-spacer" />
        <div className="ss-l__story-text">
          <span className="ss-l__eyebrow" style={{ color: pal.hi }}>{copy.eyebrow}</span>
          <h1 className="ss-l__h ss-l__h--story" style={{ color: pal.hi }}>{copy.headline}</h1>
          <p className="ss-l__sub" style={{ color: "var(--ts-white)" }}>{copy.sub}</p>
          <ProductLine product={product} tone="dark" />
        </div>
        <footer className="ss-l__story-foot">
          <span className="ss-l__cta" style={{ background: pal.chip, color: "var(--ts-olive-900)" }}>{copy.cta}</span>
          <span className="ss-l__market" style={{ color: "var(--ts-white)" }}>{platform.label.toUpperCase()}</span>
        </footer>
      </div>
    );
  }

  // (4) text-thread — Threads
  // Image full-bleed background with a brown veil; a paper-cream "Threads
  // card" floats over it carrying the brand, handle, eyebrow, headline.
  function LayoutTextThread({ copy, pal, market, platform, image, product }) {
    return (
      <div className="ss-l ss-l--thread">
        <div className="ss-l__bg" style={{ backgroundImage: `url(${image})` }} />
        <div className="ss-l__veil ss-l__veil--thread" />
        <div className="ss-l__thread-card">
          <header className="ss-l__thread-head">
            <BrandLockup size="m" tone="light" showDesc={false} />
            <div className="ss-l__thread-meta">
              <div className="ss-l__thread-handle">@touchstone.paint · <span>{market.native}</span></div>
              <div className="ss-l__thread-loc">{market.reg} · {platform.label}</div>
            </div>
          </header>
          <div className="ss-l__thread-body">
            <span className="ss-l__eyebrow" style={{ color: "var(--ts-gold-700)" }}>{copy.eyebrow}</span>
            <h1 className="ss-l__h ss-l__h--thread" style={{ color: "var(--ts-olive-900)" }}>{copy.headline}</h1>
            <p className="ss-l__sub ss-l__sub--thread" style={{ color: "var(--ts-olive-700)" }}>{copy.sub}</p>
            <ProductLine product={product} tone="light" />
          </div>
          <footer className="ss-l__thread-foot">
            <span>↩ {chromeOf(market).reply}</span><span>↻ {chromeOf(market).repost}</span><span>♡ {chromeOf(market).like}</span>
            <span className="ss-l__thread-ts">{platform.label} · {market.code}</span>
          </footer>
        </div>
      </div>
    );
  }

  // (5) wide-billboard — LinkedIn / X
  // Image full-bleed background; left translucent panel carries the brand
  // and copy. Image is decorative — never displaces the type panel.
  function LayoutWideBillboard({ copy, pal, market, platform, image, product }) {
    const isDark = pal.bg !== "var(--ts-paper)";
    const overlay = isDark ? "rgba(62, 45, 1, 0.72)" : "rgba(250, 250, 247, 0.78)";
    return (
      <div className="ss-l ss-l--wide">
        <div className="ss-l__bg" style={{ backgroundImage: `url(${image})` }} />
        <div className="ss-l__wide-panel" style={{ background: overlay, color: pal.ink }}>
          <BrandLockup size="lg" tone={isDark ? "dark" : "light"} showDesc={true} market={market} />
          <span className="ss-l__eyebrow" style={{ color: pal.hi }}>{copy.eyebrow}</span>
          <h1 className="ss-l__h ss-l__h--wide" style={{ color: pal.hi }}>{copy.headline}</h1>
          <hr className="ss-l__rule ss-l__rule--sm" style={{ background: pal.rule }} />
          <p className="ss-l__sub" style={{ color: pal.ink }}>{copy.sub}</p>
          <ProductLine product={product} tone={isDark ? "dark" : "light"} />
          <span className="ss-l__wide-tag" style={{ color: pal.hi }}>{platform.label.toUpperCase()} · {market.code} · {market.reg}</span>
        </div>
      </div>
    );
  }

  // (6) lifestyle-card — Xiaohongshu / RedNote
  // Image full-bleed background; gold tag pinned top-left, brand lockup
  // top-right. Bottom translucent cream card carries the headline + chips.
  function LayoutLifestyleCard({ copy, pal, market, platform, image, product }) {
    const tags = [`#${copy.eyebrow.replace(/\s.*$/, "")}`, `#TOUCHSTONE`, chromeOf(market).tag];
    return (
      <div className="ss-l ss-l--rednote">
        <div className="ss-l__bg" style={{ backgroundImage: `url(${image})` }} />
        <div className="ss-l__rn-top">
          <BrandLockup size="m" tone="dark" showDesc={false} />
          <span className="ss-l__rn-tag-tr">{copy.eyebrow}</span>
        </div>
        <div className="ss-l__rn-card">
          <h1 className="ss-l__h ss-l__h--rn" style={{ color: "var(--ts-olive-900)" }}>{copy.headline}</h1>
          <p className="ss-l__sub ss-l__sub--rn" style={{ color: "var(--ts-olive-700)" }}>{copy.sub}</p>
          <ProductLine product={product} tone="light" />
          <div className="ss-l__rn-chips">
            {tags.map((tg, i) => <span key={i} className="ss-l__rn-chip">{tg}</span>)}
          </div>
          <div className="ss-l__rn-foot">
            <span>@touchstone.paint · {platform.sub}</span>
          </div>
        </div>
      </div>
    );
  }

  const LAYOUT_TABLE = {
    "vertical-hook":    LayoutVerticalHook,
    "square-editorial": LayoutSquareEditorial,
    "story-stack":      LayoutStoryStack,
    "text-thread":      LayoutTextThread,
    "wide-billboard":   LayoutWideBillboard,
    "lifestyle-card":   LayoutLifestyleCard,
  };

  // ────────────────────────────────────────────────────────────────────
  //  ROOT COMPONENT
  // ────────────────────────────────────────────────────────────────────
  function SocialStudio({ fields, lang }) {
    const T = ssT(lang);
    const inputFamily = (fields && fields.family) || "WATERPROOF";
    const inputProductCode = (fields && fields.product_code) || "";

    const [platformId, setPlatformId] = useState("tiktok");
    const [marketId,   setMarketId]   = useState(LANG_MARKET[(lang || "en").toLowerCase()] || "tw");
    const [marketTouched, setMarketTouched] = useState(false);
    // Local product/brand picker — defaults to whatever the template editor
    // had, but the studio owns this state from here on.
    const [localProductId, setLocalProductId] = useState(inputProductCode || "__BRAND__");
    const drafts = useStudioDrafts("ts.social.drafts.v1");
    const [imgHover,   setImgHover]   = useState(false);
    // Manual override for the "Regulator / cred" row — stored as a per-market
    // map so each market keeps its own edit until reset / lang flip.
    const [regOverrides, setRegOverrides] = usePersistedState("ts.social.reg.v1", {});
    // Manual override for the "Product name" row — stored per promoted item
    // (product id or __BRAND__) so each promotion keeps its own edit.
    const [productNameOverrides, setProductNameOverrides] = usePersistedState("ts.social.name.v1", {});
    // Manual override for the "Product article code" row (the SKU). Stored
    // per promoted item so each promotion keeps its own edit.
    const [productCodeOverrides, setProductCodeOverrides] = usePersistedState("ts.social.code.v1", {});

    // App-language → market auto-sync. Whenever the global language flips,
    // the studio market follows (unless the user has just picked a market
    // manually — in which case their pick wins until the next lang change).
    useEffect(() => {
      const target = LANG_MARKET[(lang || "en").toLowerCase()] || "tw";
      setMarketId(target);
      setMarketTouched(false);
    }, [lang]);

    // Resolve the family / product label from the studio-local picker.
    const picked = useMemo(() => {
      if (localProductId === "__BRAND__") return BRAND_PROMO;
      const p = (window.TS_PRODUCT_BY_ID && window.TS_PRODUCT_BY_ID[localProductId])
        || (window.TS_PRODUCTS || []).find((x) => x.id === localProductId);
      return p || BRAND_PROMO;
    }, [localProductId]);
    const family = picked.family || inputFamily || "DEFAULT";
    const productCode = picked.isBrand ? "TOUCHSTONE" : (picked.id || "");
    // Copy row: injection resins have their own; brand promotion uses DEFAULT.
    const copyKey = picked.isBrand ? "DEFAULT" : (picked.category === "Injection" ? "INJECTION" : (COPY[family] ? family : "DEFAULT"));
    // The artwork speaks the market's language, so the product name does too.
    const marketTextLang = MARKET_TEXT_LANG[marketId] || "en";
    const localName = picked.isBrand ? "" : ((window.TsProductText && window.TsProductText.get(picked.id, marketTextLang) || picked).name || picked.name || "");
    const shownCode = (productCodeOverrides[localProductId] != null) ? productCodeOverrides[localProductId] : (picked.isBrand ? "" : (picked.id || ""));

    // Auto-tune copy when product / market change (if user hasn't typed).
    const autoCopy = useMemo(() => {
      const row = (COPY[copyKey] || COPY.DEFAULT)[marketId] || COPY.DEFAULT[marketId] || COPY.DEFAULT.my;
      const fill = (x) => String(x || "").replace(/\{code\}/g, shownCode || productCode).replace(/\{name\}/g, localName);
      return { eyebrow: fill(row.eyebrow), headline: fill(row.headline), sub: fill(row.sub), cta: fill(row.cta) };
    }, [copyKey, marketId, shownCode, localName, productCode]);

    // Typed copy is kept per promoted item × market; untouched fields follow
    // the auto-tuned copy.
    const dk = localProductId + "|" + marketId;
    const touched = drafts.has(dk);
    const setF = (k) => (v) => drafts.set(dk, k, v, autoCopy[k]);
    const setHeadline = setF("headline"), setSub = setF("sub"), setEyebrow = setF("eyebrow"), setCta = setF("cta");

    const platform = PLATFORMS.find((p) => p.id === platformId) || PLATFORMS[0];
    const baseMarket = MARKETS.find((m) => m.id === marketId)     || MARKETS[0];
    // Apply per-market regulator override (drives both the AUTO-TUNED
    // row and the on-canvas tag in wide-billboard / text-thread).
    const market = (regOverrides[baseMarket.id] != null)
      ? { ...baseMarket, reg: regOverrides[baseMarket.id] }
      : baseMarket;
    const pal      = PALETTES[market.palette] || PALETTES.olive;

    const Layout = LAYOUT_TABLE[platform.layout] || LayoutVerticalHook;
    const img = useImageSlot(DEFAULT_IMAGE);

    const copy = {
      eyebrow: drafts.field(dk, "eyebrow", autoCopy.eyebrow),
      headline: drafts.field(dk, "headline", autoCopy.headline),
      sub: drafts.field(dk, "sub", autoCopy.sub),
      cta: drafts.field(dk, "cta", autoCopy.cta),
    };

    // Preview dims — adaptive to platform aspect.
    const dims = previewDims(platform.w, platform.h, 560, 560);

    const setCopyField = (setter) => (e) => { setter(String(e.target.value).replace(/\\n/g, "\n")); };
    const resetCopy = () => { drafts.clear(dk); };
    const pickMarket = (id) => { setMarketTouched(true); setMarketId(id); };

    return (
      <div className="ss-root">
        {/* ── HEADER ──────────────────────────────────────────────── */}
        <div className="ss-header">
          <div>
            <span className="ts-eyebrow ss-eyebrow">{T.studio_eyebrow}</span>
            <h2 className="ss-title">{T.studio_title}</h2>
            <p className="ss-lede">{T.studio_lede.replace("{LANG}", (lang || "en").toUpperCase())}</p>
          </div>
          <label className="ss-promote">
            <span className="ts-spine ss-promote__lbl">{T.promote}</span>
            <select className="ts-input ss-promote__sel" value={localProductId} onChange={(e) => setLocalProductId(e.target.value)}>
              <option value="__BRAND__">{T.brand_option}</option>
              {(window.TS_PRODUCTS || []).map((p) => (
                <option key={p.id} value={p.id}>{p.id} — {p.name} · {p.family}</option>
              ))}
            </select>
            <span className="ss-promote__family">
              <span>{picked.isBrand ? "BRAND" : productCode}</span>
              <span>{family}</span>
            </span>
          </label>
        </div>

        {/* ── STEP 1 · CHANNEL ────────────────────────────────────── */}
        <section className="ss-step">
          <div className="ss-step__head">
            <span className="ss-step__num">01</span>
            <div>
              <div className="ts-eyebrow">{T.step_channel}</div>
              <div className="ss-step__title">{T.step_channel_q}</div>
            </div>
          </div>
          <div className="ss-platforms">
            {["WESTERN", "ASIAN"].map((region) => (
              <div key={region} className="ss-platforms__group">
                <div className="ss-platforms__group-h">{region === "WESTERN" ? T.group_western : T.group_asian}</div>
                <div className="ss-platforms__row">
                  {PLATFORMS.filter((p) => p.region === region).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`ss-pcard${p.id === platformId ? " is-on" : ""}`}
                      onClick={() => setPlatformId(p.id)}
                    >
                      <span className={`ss-pcard__glyph ss-pcard__glyph--${p.id}`}>{p.glyph}</span>
                      <span className="ss-pcard__label">
                        <span>{p.label}</span>
                        <span className="ss-pcard__sub">{uiPick(uiOf(lang), "platform_sub", p.id, p.sub)}</span>
                      </span>
                      <span className="ss-pcard__ratio">{p.ratio}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── STEP 2 · MARKET ─────────────────────────────────────── */}
        <section className="ss-step">
          <div className="ss-step__head">
            <span className="ss-step__num">02</span>
            <div>
              <div className="ts-eyebrow">{T.step_market}</div>
              <div className="ss-step__title">{T.step_market_q}</div>
            </div>
          </div>
          <div className="ss-markets">
            {MARKETS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`ss-mcard${m.id === marketId ? " is-on" : ""}`}
                onClick={() => pickMarket(m.id)}
              >
                <span className="ss-mcard__code">{m.code}</span>
                <span className="ss-mcard__name">
                  <span>{uiPick(uiOf(lang), "market_name", m.id, m.name)}</span>
                  <span className="ss-mcard__native">{m.native}</span>
                </span>
                <span className="ss-mcard__voice">{uiPick(uiOf(lang), "market_voice_social", m.id, m.voice)}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ── STAGE: PREVIEW + AUTO-TUNE PANEL ────────────────────── */}
        <section className="ss-stage">
          <div className="ss-stage__board" {...img.handlers}>
            <input ref={img.inputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => img.onFile(e.target.files && e.target.files[0])} />

            {/* The single .tp surface — this is what gets captured */}
            <div
              className={`tp tp--studio tp--studio-${platform.layout}${imgHover ? " is-hover" : ""}`}
              style={{ width: dims.W, height: dims.H, "--ss-w": platform.w, "--ss-h": platform.h }}
              data-platform={platform.id}
              data-market={market.id}
              data-native-w={platform.w}
              data-native-h={platform.h}
              data-product={picked.isBrand ? "" : ((productCodeOverrides[localProductId] != null ? productCodeOverrides[localProductId] : picked.id) || "")}
              lang={market.lang}
              onMouseEnter={() => setImgHover(true)}
              onMouseLeave={() => setImgHover(false)}
            >
              <Layout copy={copy} pal={pal} market={market} platform={platform} image={img.src} product={{
                code: (productCodeOverrides[localProductId] != null)
                  ? productCodeOverrides[localProductId]
                  : (picked.isBrand ? "" : (picked.id || "")),
                name: (productNameOverrides[localProductId] != null) ? productNameOverrides[localProductId] : (localName || picked.name || ""),
                isBrand: !!picked.isBrand,
              }} />
              {/* Hover-reveal image controls — sits ABOVE the asset; not captured because
                  it's a sibling positioned absolutely and only visible on hover/drag. */}
              {imgHover && !img.drag && (
                <div className="ss-imghover" data-html2canvas-ignore="true">
                  <div className="ss-imghover__inner">
                    <span className="ss-imghover__h">{T.image_h}</span>
                    <div className="ss-imghover__btns">
                      <button type="button" className="ss-imghover__btn ss-imghover__btn--gold" onClick={img.replace}>
                        {img.isCustom ? T.btn_replace : T.btn_upload}
                      </button>
                      <button type="button" className="ss-imghover__btn" onClick={img.clear} disabled={!img.isCustom}>
                        {T.btn_remove}
                      </button>
                    </div>
                    <span className="ss-imghover__hint">{T.drag_hint}</span>
                  </div>
                </div>
              )}
              {img.drag && <div className="ss-dropveil" data-html2canvas-ignore="true">{T.drop_release}</div>}
            </div>

            <div className="ss-stage__board-foot">
              <span className="ts-spine">{T.drag_hint}</span>
            </div>
          </div>

          <aside className="ss-tune">
            <div className="ss-tune__h">
              <span className="ts-eyebrow">{T.auto_h}</span>
              <span className="ss-tune__bar" />
            </div>
            <dl className="ss-tune__rows">
              <div><dt>{T.product_name}</dt><dd>
                <input
                  className="ss-tune__input"
                  value={productNameOverrides[localProductId] != null ? productNameOverrides[localProductId] : (localName || picked.name || "")}
                  onChange={(e) => setProductNameOverrides((cur) => ({ ...cur, [localProductId]: e.target.value }))}
                  spellCheck={false}
                  placeholder={localName || picked.name || ""}
                />
                {productNameOverrides[localProductId] != null && (
                  <button type="button" className="ss-tune__reset" onClick={() => setProductNameOverrides((cur) => { const n = { ...cur }; delete n[localProductId]; return n; })} title={T.btn_reset}>↻</button>
                )}
              </dd></div>
              <div><dt>{T.product_code}</dt><dd>
                <input
                  className="ss-tune__input"
                  value={productCodeOverrides[localProductId] != null ? productCodeOverrides[localProductId] : (picked.isBrand ? "" : (picked.id || ""))}
                  onChange={(e) => setProductCodeOverrides((cur) => ({ ...cur, [localProductId]: e.target.value }))}
                  spellCheck={false}
                  placeholder={picked.isBrand ? "—" : (picked.id || "")}
                />
                {productCodeOverrides[localProductId] != null && (
                  <button type="button" className="ss-tune__reset" onClick={() => setProductCodeOverrides((cur) => { const n = { ...cur }; delete n[localProductId]; return n; })} title={T.btn_reset}>↻</button>
                )}
              </dd></div>
              <div><dt>{T.resolution}</dt><dd>{platform.w} × {platform.h} <span className="ss-tune__hint">{T.native_export}</span></dd></div>
              <div><dt>{T.aspect}</dt><dd>{platform.ratio}</dd></div>
              <div><dt>{T.layout}</dt><dd>{platform.layout.replace("-", " · ")}</dd></div>
              <div><dt>{T.audience}</dt><dd>{uiPick(uiOf(lang), "platform_audience", platform.id, platform.audience)}</dd></div>
              <div><dt>{T.hook}</dt><dd>{uiPick(uiOf(lang), "platform_hook", platform.id, platform.hookNote)}</dd></div>
              <div><dt>{T.cta}</dt><dd>{uiPick(uiOf(lang), "platform_cta", platform.id, platform.cta)}</dd></div>
              <div className="ss-tune__divider"><span /></div>
              <div><dt>{T.market}</dt><dd>{market.name} <span className="ss-tune__hint">{market.lang}</span></dd></div>
              <div><dt>{T.voice}</dt><dd>{uiPick(uiOf(lang), "market_voice_social", market.id, market.voice)}</dd></div>
              <div><dt>{T.culture}</dt><dd>{uiPick(uiOf(lang), "market_culture_social", market.id, market.culture)}</dd></div>
              <div><dt>{T.regulator}</dt><dd>
                <input
                  className="ss-tune__input"
                  value={regOverrides[market.id] != null ? regOverrides[market.id] : market.reg}
                  onChange={(e) => setRegOverrides((cur) => ({ ...cur, [market.id]: e.target.value }))}
                  spellCheck={false}
                />
                {regOverrides[market.id] != null && (
                  <button type="button" className="ss-tune__reset" onClick={() => setRegOverrides((cur) => { const n = { ...cur }; delete n[market.id]; return n; })} title={T.btn_reset}>↻</button>
                )}
              </dd></div>
              <div><dt>{T.color}</dt><dd>
                <span className="ss-tune__swatches">
                  <span style={{ background: pal.surface }} title="surface" />
                  <span style={{ background: pal.hi }} title="highlight" />
                  <span style={{ background: pal.rule }} title="rule" />
                  <span style={{ background: pal.ink }} title="ink" />
                </span>
                <span className="ss-tune__hint" style={{ marginLeft: 8 }}>{market.palette}</span>
              </dd></div>
            </dl>

            {/* IMAGE controls */}
            <div className="ss-control">
              <div className="ss-control__h">{T.image_h}</div>
              <div className="ss-control__row">
                <button className="ts-btn ts-btn--gold ss-btn-sm" type="button" onClick={img.replace}>{img.isCustom ? T.btn_replace : T.btn_upload}</button>
                <button className="ts-btn ts-btn--ghost ss-btn-sm" type="button" onClick={img.clear} disabled={!img.isCustom}>{T.btn_reset}</button>
              </div>
              <div className="ss-control__hint">{T.image_hint}</div>
            </div>

            {/* COPY controls */}
            <div className="ss-control">
              <div className="ss-control__h">{T.copy_h} · {market.code} · {market.lang}</div>
              <label className="ss-fld">
                <span>{T.eyebrow}</span>
                <input className="ts-input" value={copy.eyebrow} onChange={setCopyField(setEyebrow)} />
              </label>
              <label className="ss-fld">
                <span>{T.headline} <em>{T.headline_hint}</em></span>
                <textarea className="ts-input" rows={3} value={copy.headline} onChange={setCopyField(setHeadline)} />
              </label>
              <label className="ss-fld">
                <span>{T.sub}</span>
                <input className="ts-input" value={copy.sub} onChange={setCopyField(setSub)} />
              </label>
              <label className="ss-fld">
                <span>{T.cta_label}</span>
                <input className="ts-input" value={copy.cta} onChange={setCopyField(setCta)} />
              </label>
              <div className="ss-control__row">
                <button className="ts-btn ts-btn--ghost ss-btn-sm" type="button" onClick={resetCopy} disabled={!touched}>{T.btn_restore}</button>
              </div>
            </div>
          </aside>
        </section>
      </div>
    );
  }

  // Expose
  window.SocialStudio = SocialStudio;
  window.SS_PLATFORMS = PLATFORMS;
  window.SS_MARKETS   = MARKETS;

  // ── EDITABLE PDF EXPORT ──────────────────────────────────────────────
  // Clones the live .tp.tp--studio into a hidden iframe sized to a real
  // print page (mm dimensions match the platform aspect), then triggers
  // the browser's native print-to-PDF. Output: every text element stays
  // as native PDF text (selectable, copyable, editable in Acrobat / etc),
  // using the system's CJK font for Asian markets. The background image
  // is embedded as a single PNG/JPEG. CSS backdrop-filter may render as
  // a slightly stronger overlay in print — acceptable trade-off for full
  // text-editability.
  // Export (PNG / PDF / print) is handled by app/export-core.js.
})();
