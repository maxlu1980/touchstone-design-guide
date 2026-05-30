/* ─────────────────────────────────────────────────────────────────────────
   TOUCHSTONE · Brand DNA · Invitation Studio
   ────────────────────────────────────────────────────────────────────────
   A guided generator for branded event invitations: opening ceremonies,
   product launches, distributor summits, anniversaries, trade-show
   receptions. Same architecture as Social Studio — pick an event type,
   a format, and a market; the studio auto-tunes layout, paper size,
   audience tone, and culturally-appropriate copy. Every field is
   directly editable. Background image is uploadable, replaceable,
   removable, and drop-anywhere on the canvas.

   Public component:  window.InvitationStudio
   Native print PDF:  window.InvitationStudioExport.printPDF(name)
   ───────────────────────────────────────────────────────────────────── */
(() => {
  const { useState, useRef, useEffect, useMemo, useCallback } = React;

  const DEFAULT_IMAGE = "assets/hero-cinematic.png";

  // ── FORMATS ──────────────────────────────────────────────────────────
  // Native pixel resolutions for export. The preview is visually scaled
  // but the .tp stores native w/h so the PrintPDF pipeline emits a real
  // physical page (A5 / square / banner / story).
  const FORMATS = [
    { id: "card_a5p", group: "PRINT",   label: "A5 Card",        sub: "Portrait · 148×210mm",   glyph: "A5",  w: 1240, h: 1748, ratio: "5:7",     layout: "editorial-portrait", paper: "Coated 250 gsm · gold spot",        useCase: "Mailed / handed at event" },
    { id: "card_a6l", group: "PRINT",   label: "A6 Card",        sub: "Landscape · 148×105mm",  glyph: "A6",  w: 1748, h: 1240, ratio: "7:5",     layout: "banner-wide",        paper: "Coated 250 gsm",                    useCase: "Place card · table card" },
    { id: "square",   group: "DIGITAL", label: "Square",         sub: "1080 · Email · Line",    glyph: "□",   w: 1080, h: 1080, ratio: "1:1",     layout: "square-poster",      paper: "Digital · email-friendly",          useCase: "Email · WhatsApp · Line" },
    { id: "story",    group: "DIGITAL", label: "Story",          sub: "1080×1920 · Vertical",   glyph: "9:16", w: 1080, h: 1920, ratio: "9:16",   layout: "vertical-hero",      paper: "Digital · social story",            useCase: "IG / Line / WeChat story" },
    { id: "banner",   group: "DIGITAL", label: "Email Banner",   sub: "1920×1080 · Wide",       glyph: "16:9",w: 1920, h: 1080, ratio: "16:9",    layout: "banner-wide",        paper: "Digital · email hero",              useCase: "Email · Slide title" },
  ];

  // ── EVENT TYPES ──────────────────────────────────────────────────────
  // Each event type tunes the eyebrow / host phrasing / CTA convention.
  // The actual copy comes from the COPY table below (per-market).
  const EVENTS = [
    { id: "opening",     glyph: "✦", label: "Opening Ceremony",  hint: "Branch · showroom · factory" },
    { id: "launch",      glyph: "◆", label: "Product Launch",     hint: "New product · system" },
    { id: "summit",      glyph: "◇", label: "Distributor Summit", hint: "Annual partner gathering" },
    { id: "exhibition",  glyph: "▣", label: "Exhibition Booth",   hint: "Trade-show reception" },
    { id: "training",    glyph: "▤", label: "Training Workshop",  hint: "Applicators · spec writers" },
    { id: "anniversary", glyph: "✕", label: "Anniversary",        hint: "Milestone · gala" },
    { id: "dinner",      glyph: "○", label: "Partner Dinner",     hint: "Appreciation · year-end" },
  ];

  // ── MARKETS ──────────────────────────────────────────────────────────
  const MARKETS = [
    { id: "tw", code: "TW", name: "Taiwan",     native: "台灣", lang: "zh-TW", palette: "olive",  voice: "Formal · cordial · technical-respect",  culture: "Bilingual (TC + EN) is welcomed for executive-level. Honorifics for VIPs. Lunar-calendar awareness for date framing.", reg: "RSVP · 請回覆" },
    { id: "hk", code: "HK", name: "Hong Kong",  native: "香港", lang: "zh-HK", palette: "black",  voice: "Bilingual · concise · urban-pro",       culture: "TC + EN side-by-side. WhatsApp + email co-RSVP. Punctual, premium framing; venue address in both English and Chinese.",   reg: "RSVP · 敬請賜覆" },
    { id: "my", code: "MY", name: "Malaysia",   native: "MY",   lang: "en-MY", palette: "warm",   voice: "English-led · pan-Asian · pragmatic",   culture: "English primary, light multilingual touches. Halal-aware catering note where relevant. Smart-casual / batik options.",       reg: "Kindly RSVP" },
    { id: "vn", code: "VN", name: "Vietnam",    native: "VN",   lang: "vi",    palette: "brown",  voice: "Direct · respectful · project-led",     culture: "Vietnamese hero copy. Office hierarchy matters; address VIP by full title. Tea-reception openings are standard.",            reg: "Vui lòng xác nhận" },
    { id: "jp", code: "JP", name: "Japan",      native: "日本", lang: "ja",    palette: "paper",  voice: "Restrained · keigo · precision",        culture: "Quiet hero, plenty of negative space. Keigo throughout. Map / nearest station expected. Punctuality non-negotiable.",         reg: "ご出席のほどお願い申し上げます" },
  ];

  const LANG_MARKET = { en: "my", zh: "tw", ja: "jp", vi: "vn", ms: "my" };

  // ── STUDIO UI STRINGS ────────────────────────────────────────────────
  const IS_T = {
    en: {
      studio_eyebrow: "BRAND DNA · INVITATION STUDIO",
      studio_title:   "Branded invitations. Every event. Every market.",
      studio_lede:    "Pick an event, a format, and a market — the studio auto-tunes paper size, layout, audience tone, and culturally-appropriate copy. The active app language ({LANG}) sets the default market; drop your hero image anywhere on the canvas, edit every field, export as a print-ready PDF.",
      step_event:    "EVENT",            step_event_q:   "What are you hosting?",
      step_format:   "FORMAT",           step_format_q:  "How will it be delivered?",
      step_market:   "MARKET · CONSUMER CULTURE", step_market_q: "Who will receive it?",
      group_print:   "Print",            group_digital:  "Digital",
      auto_h:        "AUTO-TUNED FOR YOU",
      format:        "Format",           resolution:     "Native size",
      paper:         "Paper / medium",   use_case:       "Use case",
      aspect:        "Aspect",           layout:         "Layout",
      market:        "Market",           voice:          "Voice",
      culture:       "Consumer culture", rsvp:           "RSVP convention",
      color:         "Color treatment",
      image_h:       "HERO IMAGE",       copy_h:         "INVITATION COPY",
      eyebrow:       "Eyebrow",          host:           "Host line",
      title:         "Event title",      title_hint:     "(use \\n for line breaks)",
      tagline:       "Tagline",          date:           "Date",
      time:          "Time",             venue:          "Venue",
      address:       "Address",          dress:          "Dress code",
      rsvp_label:    "RSVP details",     cta:            "CTA",
      btn_upload:    "Upload",           btn_replace:    "Replace",
      btn_remove:    "Remove",           btn_reset:      "Reset to default",
      btn_restore:   "Restore auto-suggested copy",
      drag_hint:     "DROP AN IMAGE ANYWHERE OVER THE CANVAS · OR USE THE IMAGE PANEL →",
      image_hint:    "JPG / PNG · drop anywhere over the canvas or click Upload. Default is the Touchstone cinematic hero.",
      drop_release:  "RELEASE TO REPLACE IMAGE",
    },
    zh: {
      studio_eyebrow: "品牌 DNA · 邀請函工作室",
      studio_title:   "品牌邀請函 — 每場活動、每個市場。",
      studio_lede:    "選擇活動類型、版型與市場 — 工作室將自動調整紙張尺寸、排版、語氣與符合在地文化的文案。系統語言 ({LANG}) 將設定預設市場;可拖曳主視覺至畫布、編輯所有欄位,並輸出可列印 PDF。",
      step_event:    "活動",            step_event_q:   "您要舉辦哪類活動?",
      step_format:   "版型",            step_format_q:  "如何遞送?",
      step_market:   "市場 · 消費文化",  step_market_q:  "受邀對象是誰?",
      group_print:   "印刷",            group_digital:  "數位",
      auto_h:        "為您自動微調",
      format:        "版型",            resolution:     "原生尺寸",
      paper:         "紙材 / 媒介",      use_case:       "使用情境",
      aspect:        "畫面比例",         layout:         "排版",
      market:        "市場",            voice:          "語調",
      culture:       "消費文化",         rsvp:           "回覆習慣",
      color:         "色彩搭配",
      image_h:       "主視覺",           copy_h:         "邀請文案",
      eyebrow:       "副標籤",           host:           "邀請主體",
      title:         "活動名稱",         title_hint:     "(換行請使用 \\n)",
      tagline:       "標語",            date:           "日期",
      time:          "時間",            venue:          "場地",
      address:       "地址",            dress:          "服裝建議",
      rsvp_label:    "回覆方式",         cta:            "行動呼籲",
      btn_upload:    "上傳",            btn_replace:    "更換",
      btn_remove:    "移除",            btn_reset:      "還原預設",
      btn_restore:   "還原自動建議文案",
      drag_hint:     "可將圖片拖曳至畫布,或於右側面板上傳 →",
      image_hint:    "JPG / PNG · 直接拖曳至畫布或點擊上傳。預設為 Touchstone 經典主視覺。",
      drop_release:  "放開以更換圖片",
    },
    ja: {
      studio_eyebrow: "BRAND DNA · インビテーション・スタジオ",
      studio_title:   "ブランド招待状。すべてのイベント、すべての市場。",
      studio_lede:    "イベント、フォーマット、市場の順に選択 — 用紙サイズ、レイアウト、トーン、文化に応じたコピーを自動調整します。現在のアプリ言語 ({LANG}) で既定市場を設定。ヒーロー画像はキャンバスにドラッグ可能、全項目を編集し、印刷用 PDF を書き出せます。",
      step_event:    "イベント",       step_event_q:   "どのようなイベントですか?",
      step_format:   "フォーマット",   step_format_q:  "どのように届けますか?",
      step_market:   "市場 · 消費文化", step_market_q:  "受け手は誰ですか?",
      group_print:   "印刷",          group_digital:  "デジタル",
      auto_h:        "AUTO-TUNED",
      format:        "フォーマット",   resolution:     "ネイティブサイズ",
      paper:         "用紙 / 媒体",    use_case:       "用途",
      aspect:        "アスペクト比",   layout:         "レイアウト",
      market:        "市場",          voice:          "ボイス",
      culture:       "消費者文化",     rsvp:           "RSVP 慣例",
      color:         "カラー設計",
      image_h:       "ヒーロー画像",   copy_h:         "招待状コピー",
      eyebrow:       "サブ見出し",     host:           "主催",
      title:         "イベント名",     title_hint:     "(改行は \\n)",
      tagline:       "タグライン",     date:           "日付",
      time:          "時間",          venue:          "会場",
      address:       "住所",          dress:          "ドレスコード",
      rsvp_label:    "RSVP",          cta:            "CTA",
      btn_upload:    "アップロード",   btn_replace:    "差し替え",
      btn_remove:    "削除",          btn_reset:      "既定値に戻す",
      btn_restore:   "自動提案コピーに戻す",
      drag_hint:     "画像をキャンバスにドロップ、または右側パネルから操作してください →",
      image_hint:    "JPG / PNG · キャンバスにドロップ、または「アップロード」をクリック。既定は Touchstone シネマティック・ヒーロー。",
      drop_release:  "離して画像を差し替え",
    },
    vi: {
      studio_eyebrow: "BRAND DNA · INVITATION STUDIO",
      studio_title:   "Thiệp mời theo thương hiệu. Mọi sự kiện. Mọi thị trường.",
      studio_lede:    "Chọn sự kiện, định dạng và thị trường — studio tự động tinh chỉnh khổ giấy, bố cục, giọng văn và nội dung phù hợp văn hóa. Ngôn ngữ ứng dụng ({LANG}) thiết lập thị trường mặc định; kéo hình hero vào khung, chỉnh từng nội dung, xuất PDF in.",
      step_event:    "SỰ KIỆN",        step_event_q:   "Bạn tổ chức sự kiện gì?",
      step_format:   "ĐỊNH DẠNG",      step_format_q:  "Gửi đi như thế nào?",
      step_market:   "THỊ TRƯỜNG · VĂN HÓA", step_market_q: "Ai sẽ nhận?",
      group_print:   "In ấn",          group_digital:  "Kỹ thuật số",
      auto_h:        "TỰ ĐỘNG TÙY CHỈNH",
      format:        "Định dạng",      resolution:     "Kích thước gốc",
      paper:         "Giấy / phương tiện", use_case:    "Trường hợp dùng",
      aspect:        "Tỉ lệ",          layout:         "Bố cục",
      market:        "Thị trường",     voice:          "Giọng",
      culture:       "Văn hóa",        rsvp:           "Quy ước hồi đáp",
      color:         "Tông màu",
      image_h:       "HÌNH HERO",      copy_h:         "NỘI DUNG THIỆP",
      eyebrow:       "Phụ đề",         host:           "Chủ trì",
      title:         "Tên sự kiện",    title_hint:     "(xuống dòng dùng \\n)",
      tagline:       "Tagline",        date:           "Ngày",
      time:          "Giờ",           venue:          "Địa điểm",
      address:       "Địa chỉ",        dress:          "Trang phục",
      rsvp_label:    "Hồi đáp",        cta:            "CTA",
      btn_upload:    "Tải lên",        btn_replace:    "Thay thế",
      btn_remove:    "Xóa",            btn_reset:      "Khôi phục mặc định",
      btn_restore:   "Khôi phục nội dung tự động",
      drag_hint:     "Kéo thả hình bất cứ đâu trên khung, hoặc dùng bảng HÌNH bên phải →",
      image_hint:    "JPG / PNG · kéo thả lên khung hoặc bấm Tải lên. Mặc định là hình hero Touchstone.",
      drop_release:  "Thả để thay hình",
    },
    ms: {
      studio_eyebrow: "BRAND DNA · INVITATION STUDIO",
      studio_title:   "Jemputan berjenama. Setiap acara. Setiap pasaran.",
      studio_lede:    "Pilih acara, format, dan pasaran — studio melaras saiz kertas, susun atur, nada, dan teks yang sesuai budaya. Bahasa aplikasi ({LANG}) menetapkan pasaran lalai; seret imej hero ke kanvas, edit setiap medan, eksport PDF sedia cetak.",
      step_event:    "ACARA",          step_event_q:   "Apa yang anda anjurkan?",
      step_format:   "FORMAT",         step_format_q:  "Bagaimana ia disampaikan?",
      step_market:   "PASARAN · BUDAYA", step_market_q: "Siapa penerima?",
      group_print:   "Cetakan",        group_digital:  "Digital",
      auto_h:        "DILARAS UNTUK ANDA",
      format:        "Format",         resolution:     "Saiz asli",
      paper:         "Kertas / media", use_case:       "Kegunaan",
      aspect:        "Nisbah",         layout:         "Susun atur",
      market:        "Pasaran",        voice:          "Nada",
      culture:       "Budaya",         rsvp:           "Konvensyen RSVP",
      color:         "Layanan warna",
      image_h:       "IMEJ HERO",      copy_h:         "TEKS JEMPUTAN",
      eyebrow:       "Sub-tajuk",      host:           "Penganjur",
      title:         "Tajuk acara",    title_hint:     "(gunakan \\n untuk pemisah baris)",
      tagline:       "Tagline",        date:           "Tarikh",
      time:          "Masa",          venue:          "Tempat",
      address:       "Alamat",         dress:          "Pakaian",
      rsvp_label:    "RSVP",           cta:            "CTA",
      btn_upload:    "Muat naik",      btn_replace:    "Ganti",
      btn_remove:    "Buang",          btn_reset:      "Tetapkan semula",
      btn_restore:   "Pulihkan teks auto",
      drag_hint:     "Seret imej ke kanvas, atau gunakan panel IMEJ di sebelah kanan →",
      image_hint:    "JPG / PNG · seret ke kanvas atau klik Muat naik. Lalai adalah hero Touchstone.",
      drop_release:  "LEPAS UNTUK GANTI IMEJ",
    },
  };
  const isT = (lang) => IS_T[(lang || "en").toLowerCase()] || IS_T.en;

  // ── AUTO-SUGGESTED COPY (event × market) ─────────────────────────────
  // Each entry returns a full draft invitation. The user can override
  // every field; switching event / market refreshes the draft only if
  // the user has not yet typed (see `touched` state).
  const COPY = {
    opening: {
      tw: { eyebrow: "盛大開幕",         host: "TOUCHSTONE 誠摯邀請您",        title: "新據點開幕\n剪綵典禮",       tagline: "Sustainable Protection · Lasting Confidence",      date: "2026 年 9 月 18 日(週五)", time: "下午 3:00 – 7:00",         venue: "TOUCHSTONE 桃園展示中心",   address: "桃園市龜山區大同路 949 巷 18 號", dress: "商務正式",        rsvp: "請於 9 月 10 日前回覆 · events@touchstone-paint.com", cta: "敬請光臨" },
      hk: { eyebrow: "GRAND OPENING",   host: "TOUCHSTONE cordially invites you", title: "Showroom\nGrand Opening",   tagline: "新陳列館開幕禮",                                   date: "Friday, 18 September 2026", time: "3:00 – 7:00 PM",            venue: "Touchstone HK Showroom",     address: "Room C02, 12/F, Ka Wing Factory Bldg, 19-21 Ng Fong St, San Po Kong, HK", dress: "Business attire", rsvp: "RSVP by 10 Sep · WhatsApp +852 9000 0000",            cta: "敬請賜覆" },
      my: { eyebrow: "GRAND OPENING",   host: "TOUCHSTONE cordially invites you", title: "Branch Office\nGrand Opening", tagline: "Sustainable Protection · Lasting Confidence",   date: "Friday, 18 September 2026", time: "3:00 – 7:00 PM",            venue: "Touchstone Malaysia Office", address: "No. 72-1, Jln PJU 1/3B, Sunway Mas Commercial Center, 47301 PJ, Selangor", dress: "Smart casual",    rsvp: "Kindly RSVP by 10 Sep · events@touchstone-paint.com", cta: "We look forward to seeing you" },
      vn: { eyebrow: "LỄ KHAI TRƯƠNG",  host: "TOUCHSTONE trân trọng kính mời",   title: "Khai trương\nChi nhánh mới", tagline: "Tầm nhìn toàn cầu — hiện diện địa phương",          date: "Thứ Sáu, 18 tháng 9 năm 2026", time: "15:00 – 19:00",      venue: "Touchstone Việt Nam",         address: "SAV3-18.09, The Sun Avenue, 28 Mai Chí Thọ, An Phú, TP. Thủ Đức, TP.HCM",  dress: "Trang trọng",     rsvp: "Vui lòng xác nhận trước 10/9 · events@touchstone-paint.com", cta: "Hân hạnh đón tiếp" },
      jp: { eyebrow: "オープニング",     host: "TOUCHSTONE よりご案内申し上げます", title: "オフィス\nオープニング・セレモニー", tagline: "確かな防水。25年のあんしん。",                       date: "2026年9月18日(金)",           time: "15:00 – 19:00",          venue: "タッチストーン 東京オフィス", address: "東京都港区(詳細は別途お送りいたします)",                                dress: "ビジネスフォーマル", rsvp: "9月10日までに events@touchstone-paint.com までお願いいたします",            cta: "ご来場をお待ちしております" },
    },
    launch: {
      tw: { eyebrow: "新品發表",         host: "TOUCHSTONE 邀您一同見證",       title: "SM-2420\n防水系統新品發表", tagline: "Engineered to Endure · 25 年設計壽命",              date: "2026 年 10 月 24 日(週五)", time: "下午 2:00 – 5:00",        venue: "台北國際會議中心 101 室",   address: "台北市信義路五段 1 號",                                                   dress: "商務便裝",        rsvp: "請於 10 月 17 日前回覆 · events@touchstone-paint.com", cta: "立即報名" },
      hk: { eyebrow: "PRODUCT LAUNCH",  host: "TOUCHSTONE invites you to",       title: "SM-2420\nLaunch Event",       tagline: "Seal it once. 滴水不漏。",                          date: "Friday, 24 October 2026", time: "2:00 – 5:00 PM",            venue: "Convention Centre, Wan Chai",  address: "1 Expo Drive, Wan Chai, HK",                                              dress: "Business casual", rsvp: "RSVP by 17 Oct · WhatsApp +852 9000 0000",                cta: "Register now" },
      my: { eyebrow: "PRODUCT LAUNCH",  host: "TOUCHSTONE invites you to",       title: "SM-2420\nWaterproofing Launch", tagline: "Seal once. Trust for 25 years.",                    date: "Friday, 24 October 2026", time: "2:00 – 5:00 PM",            venue: "Touchstone Innovation Hub",    address: "No. 72-1, Jln PJU 1/3B, Sunway Mas Commercial Center, PJ",                dress: "Smart casual",    rsvp: "Kindly RSVP by 17 Oct · events@touchstone-paint.com",     cta: "Register your seat" },
      vn: { eyebrow: "RA MẮT SẢN PHẨM", host: "TOUCHSTONE trân trọng kính mời",  title: "SM-2420\nRa mắt hệ chống thấm", tagline: "Chống thấm bền vững. Tự tin lâu dài.",              date: "Thứ Sáu, 24 tháng 10 năm 2026", time: "14:00 – 17:00",     venue: "Trung tâm hội nghị TP.HCM",    address: "92-96 Nguyễn Huệ, Q.1, TP.HCM",                                           dress: "Lịch sự",         rsvp: "Vui lòng xác nhận trước 17/10 · events@touchstone-paint.com", cta: "Đăng ký ngay" },
      jp: { eyebrow: "新製品発表",        host: "TOUCHSTONE よりご案内申し上げます", title: "SM-2420\n防水システム発表会", tagline: "25年、確かな防水。",                                date: "2026年10月24日(金)",         time: "14:00 – 17:00",          venue: "東京コンベンションセンター",   address: "東京都港区台場 2 丁目",                                                  dress: "ビジネスカジュアル", rsvp: "10月17日までに events@touchstone-paint.com まで",                              cta: "お申し込み" },
    },
    summit: {
      tw: { eyebrow: "經銷商峰會",       host: "TOUCHSTONE 全球經銷商部",         title: "2026 年度\n經銷商峰會",      tagline: "Global vision · 在地實踐",                          date: "2026 年 11 月 14 – 15 日",   time: "全日",                     venue: "台北萬豪酒店",                address: "台北市中山區樂群二路 199 號",                                            dress: "商務正式",        rsvp: "請於 10 月 31 日前確認出席",                                 cta: "確認出席" },
      hk: { eyebrow: "PARTNER SUMMIT",  host: "TOUCHSTONE Distributor Network", title: "2026 Annual\nPartner Summit",  tagline: "Global vision, local presence.",                    date: "14 – 15 November 2026",     time: "Full day",                  venue: "Grand Hyatt, Wan Chai",        address: "1 Harbour Rd, Wan Chai, Hong Kong",                                       dress: "Business attire", rsvp: "Confirm by 31 Oct · partners@touchstone-paint.com",       cta: "Confirm attendance" },
      my: { eyebrow: "PARTNER SUMMIT",  host: "TOUCHSTONE Distributor Network", title: "2026 Annual\nPartner Summit",  tagline: "Global vision, local presence.",                    date: "14 – 15 November 2026",     time: "Full day",                  venue: "Mandarin Oriental KL",         address: "Kuala Lumpur City Centre, 50088 KL",                                      dress: "Business attire", rsvp: "Confirm by 31 Oct · partners@touchstone-paint.com",       cta: "Confirm attendance" },
      vn: { eyebrow: "HỘI NGHỊ NPP",    host: "Hệ thống nhà phân phối TOUCHSTONE", title: "Hội nghị nhà phân phối\n2026", tagline: "Tầm nhìn toàn cầu — hiện diện địa phương",       date: "14 – 15 / 11 / 2026",         time: "Cả ngày",                  venue: "Sheraton Sài Gòn",             address: "88 Đồng Khởi, Q.1, TP.HCM",                                               dress: "Trang trọng",     rsvp: "Xác nhận trước 31/10 · partners@touchstone-paint.com",    cta: "Xác nhận tham dự" },
      jp: { eyebrow: "パートナーサミット", host: "TOUCHSTONE パートナーネットワーク", title: "2026年度\nパートナーサミット", tagline: "グローバル視点、現地に根ざす。",                    date: "2026年11月14 – 15日",         time: "終日",                     venue: "ザ・ペニンシュラ東京",          address: "東京都千代田区有楽町 1-8-1",                                              dress: "ビジネスフォーマル", rsvp: "10月31日までにご確認をお願いいたします",                                       cta: "ご出席を" },
    },
    exhibition: {
      tw: { eyebrow: "展覽邀請",         host: "TOUCHSTONE 展覽團隊",            title: "台北建材展\n邀請參觀",        tagline: "全系列防水、灌注、地坪解決方案",                    date: "2026 年 12 月 4 – 7 日",     time: "10:00 – 17:00",            venue: "台北南港展覽館 2 館 · A 區 1024", address: "台北市南港區經貿二路 2 號",                                     dress: "便裝",            rsvp: "歡迎隨時蒞臨展位",                                          cta: "蒞臨展位 A1024" },
      hk: { eyebrow: "EXHIBITION",       host: "TOUCHSTONE Exhibition Team",      title: "HK Build Expo\nBooth Visit",   tagline: "Full waterproofing · injection · flooring",         date: "4 – 7 December 2026",        time: "10am – 5pm",                venue: "HKCEC · Hall 3, Booth A1024",  address: "1 Expo Drive, Wan Chai, HK",                                              dress: "Casual",          rsvp: "Walk-ins welcome · WhatsApp for VIP tour",                cta: "Visit Booth A1024" },
      my: { eyebrow: "EXHIBITION",       host: "TOUCHSTONE Exhibition Team",      title: "ARCHIDEX 2026\nBooth Visit",   tagline: "Full waterproofing · injection · flooring",         date: "4 – 7 December 2026",        time: "10am – 5pm",                venue: "KLCC · Hall 4, Booth A1024",    address: "Kuala Lumpur Convention Centre",                                         dress: "Smart casual",    rsvp: "Walk-ins welcome · events@touchstone-paint.com",          cta: "Visit Booth A1024" },
      vn: { eyebrow: "TRIỂN LÃM",        host: "Đội triển lãm TOUCHSTONE",        title: "VietBuild 2026\nMời tham quan", tagline: "Chống thấm · Bơm trám · Sàn công nghiệp",            date: "4 – 7 / 12 / 2026",            time: "9:00 – 17:00",             venue: "SECC · Gian A1024",             address: "799 Nguyễn Văn Linh, Q.7, TP.HCM",                                       dress: "Lịch sự",         rsvp: "Vui lòng inbox để được hướng dẫn VIP",                    cta: "Ghé gian A1024" },
      jp: { eyebrow: "展示会",           host: "TOUCHSTONE 展示会チーム",         title: "ジャパン建築展\nブース来場のご案内", tagline: "防水・注入・床材ソリューション",                  date: "2026年12月4 – 7日",          time: "10:00 – 17:00",            venue: "東京ビッグサイト · A1024 ブース", address: "東京都江東区有明 3-11-1",                                                dress: "平服",            rsvp: "ご来場前にご一報いただけますと幸いです",                                       cta: "A1024 ブースへ" },
    },
    training: {
      tw: { eyebrow: "技術研習",          host: "TOUCHSTONE 技術部",              title: "施工技術\n研習工作坊",        tagline: "從膜材到角隅、衣領到膠帶 — 細節決定壽命",            date: "2026 年 9 月 26 日(週六)", time: "上午 9:00 – 下午 4:00",   venue: "TOUCHSTONE 訓練中心",         address: "桃園市龜山區大同路 949 巷 18 號",                                       dress: "工地服 · 安全鞋",  rsvp: "請於 9 月 18 日前報名 · training@touchstone-paint.com",   cta: "立即報名" },
      hk: { eyebrow: "TECHNICAL TRAINING", host: "TOUCHSTONE Technical Dept.",     title: "Applicator\nWorkshop",         tagline: "Membrane · corners · collars · tape",               date: "Saturday, 26 September 2026", time: "9 AM – 4 PM",              venue: "Touchstone HK Training Room",   address: "Room C02, 12/F, Ka Wing Factory Bldg, San Po Kong",                       dress: "Site wear",       rsvp: "RSVP by 18 Sep · training@touchstone-paint.com",         cta: "Sign up" },
      my: { eyebrow: "TECHNICAL TRAINING", host: "TOUCHSTONE Technical Dept.",     title: "Applicator\nWorkshop",         tagline: "Membrane · corners · collars · tape",               date: "Saturday, 26 September 2026", time: "9 AM – 4 PM",              venue: "Touchstone Innovation Hub",     address: "No. 72-1, Jln PJU 1/3B, Sunway Mas, PJ",                                 dress: "Site wear",       rsvp: "Kindly RSVP by 18 Sep · training@touchstone-paint.com",   cta: "Sign up" },
      vn: { eyebrow: "ĐÀO TẠO KỸ THUẬT", host: "Phòng kỹ thuật TOUCHSTONE",        title: "Đào tạo\nThi công ứng dụng", tagline: "Màng · góc · cổ ống · băng dán — chi tiết quyết định",  date: "Thứ Bảy, 26 / 9 / 2026",     time: "9:00 – 16:00",             venue: "Trung tâm đào tạo Touchstone",  address: "SAV3-18.09, The Sun Avenue, TP. Thủ Đức",                                dress: "Đồ công trường",   rsvp: "Đăng ký trước 18/9 · training@touchstone-paint.com",      cta: "Đăng ký" },
      jp: { eyebrow: "技術研修",          host: "TOUCHSTONE 技術部",              title: "施工技術\nワークショップ",     tagline: "メンブレン・コーナー・カラー・テープ — 細部が寿命を決める",  date: "2026年9月26日(土)",        time: "9:00 – 16:00",             venue: "タッチストーン トレーニングセンター", address: "東京都港区(詳細別途)",                                                  dress: "現場着用",        rsvp: "9月18日までにお申し込みください",                                              cta: "お申し込み" },
    },
    anniversary: {
      tw: { eyebrow: "週年慶典",          host: "TOUCHSTONE 全體同仁誠摯邀請",      title: "30 週年\n慶祝酒會",            tagline: "Thirty years of engineered trust",                  date: "2026 年 12 月 12 日(週六)", time: "晚上 7:00 – 10:00",       venue: "台北君悅大酒店 · 凱悅廳",      address: "台北市信義區松壽路 2 號",                                                 dress: "正式禮服",        rsvp: "請於 11 月 28 日前回覆 · anniversary@touchstone-paint.com", cta: "敬請光臨" },
      hk: { eyebrow: "ANNIVERSARY",       host: "TOUCHSTONE proudly invites you",  title: "30th\nAnniversary Gala",        tagline: "Thirty years of engineered trust",                  date: "Saturday, 12 December 2026", time: "7:00 – 10:00 PM",         venue: "Grand Hyatt Hong Kong · Grand Ballroom", address: "1 Harbour Rd, Wan Chai, HK",                                  dress: "Black tie",       rsvp: "RSVP by 28 Nov · anniversary@touchstone-paint.com",      cta: "Reply requested" },
      my: { eyebrow: "ANNIVERSARY",       host: "TOUCHSTONE proudly invites you",  title: "30th\nAnniversary Gala",        tagline: "Thirty years of engineered trust",                  date: "Saturday, 12 December 2026", time: "7:00 – 10:00 PM",         venue: "Mandarin Oriental KL · Grand Ballroom",  address: "Kuala Lumpur City Centre",                                              dress: "Black tie",       rsvp: "Kindly RSVP by 28 Nov · anniversary@touchstone-paint.com", cta: "Reply requested" },
      vn: { eyebrow: "KỶ NIỆM",          host: "TOUCHSTONE trân trọng kính mời",   title: "Lễ kỷ niệm\n30 năm",            tagline: "Ba mươi năm vững niềm tin",                         date: "Thứ Bảy, 12 / 12 / 2026",    time: "19:00 – 22:00",           venue: "Park Hyatt Saigon",            address: "2 Lam Sơn, Q.1, TP.HCM",                                                  dress: "Lễ phục",         rsvp: "Xác nhận trước 28/11 · anniversary@touchstone-paint.com", cta: "Hồi đáp" },
      jp: { eyebrow: "周年記念",          host: "TOUCHSTONE 一同より謹んでご案内申し上げます", title: "30周年\n記念ガラ・パーティー", tagline: "ものづくりの信頼、30年。",                 date: "2026年12月12日(土)",        time: "19:00 – 22:00",           venue: "ザ・ペニンシュラ東京 · ザ・ボールルーム", address: "東京都千代田区有楽町 1-8-1",                                              dress: "ブラックタイ",     rsvp: "11月28日までにお願い申し上げます",                                              cta: "ご出席を" },
    },
    dinner: {
      tw: { eyebrow: "感謝晚宴",          host: "TOUCHSTONE 業務部誠摯邀請",        title: "夥伴感謝\n年終晚宴",          tagline: "感謝您過去一年的同行",                              date: "2026 年 12 月 19 日(週五)", time: "晚上 6:30 – 9:30",        venue: "台北福華大飯店 · 江南春",       address: "台北市仁愛路三段 160 號",                                                dress: "商務正式",        rsvp: "請於 12 月 5 日前回覆 · events@touchstone-paint.com",    cta: "敬請光臨" },
      hk: { eyebrow: "APPRECIATION DINNER", host: "TOUCHSTONE Sales · cordially",   title: "Partner\nAppreciation Dinner",  tagline: "Thank you for a year together",                     date: "Friday, 19 December 2026",   time: "6:30 – 9:30 PM",          venue: "Hong Kong Club · 5/F",         address: "1 Jackson Rd, Central, HK",                                              dress: "Business attire", rsvp: "RSVP by 5 Dec · events@touchstone-paint.com",            cta: "Reply requested" },
      my: { eyebrow: "APPRECIATION DINNER", host: "TOUCHSTONE Sales · cordially",   title: "Partner\nAppreciation Dinner",  tagline: "Thank you for a year together",                     date: "Friday, 19 December 2026",   time: "6:30 – 9:30 PM",          venue: "Shangri-La KL · The Crystal Ballroom", address: "11 Jalan Sultan Ismail, 50250 KL",                              dress: "Smart formal",    rsvp: "Kindly RSVP by 5 Dec · events@touchstone-paint.com",      cta: "Reply requested" },
      vn: { eyebrow: "TIỆC TRI ÂN",      host: "Phòng kinh doanh TOUCHSTONE",       title: "Tiệc tri ân\nKhách hàng",      tagline: "Cảm ơn một năm đồng hành",                          date: "Thứ Sáu, 19 / 12 / 2026",    time: "18:30 – 21:30",           venue: "Khách sạn REX Saigon",          address: "141 Nguyễn Huệ, Q.1, TP.HCM",                                            dress: "Trang trọng",     rsvp: "Xác nhận trước 5/12 · events@touchstone-paint.com",       cta: "Hồi đáp" },
      jp: { eyebrow: "感謝の夕べ",         host: "TOUCHSTONE 営業部より謹んで",       title: "パートナー\n感謝の夕べ",        tagline: "一年のご愛顧に、心より感謝を込めて。",              date: "2026年12月19日(金)",       time: "18:30 – 21:30",           venue: "ホテルニューオータニ · 鶴の間", address: "東京都千代田区紀尾井町 4-1",                                              dress: "ビジネスフォーマル", rsvp: "12月5日までにご返信をお願い申し上げます",                                       cta: "ご出席を" },
    },
  };

  // ── PALETTE PER MARKET ───────────────────────────────────────────────
  const PALETTES = {
    olive:  { bg: "var(--ts-olive-700)", ink: "var(--ts-white)",     hi: "var(--ts-gold-300)", rule: "var(--ts-gold-500)", chip: "var(--ts-gold-500)" },
    black:  { bg: "var(--ts-olive-900)", ink: "var(--ts-white)",     hi: "var(--ts-gold-300)", rule: "var(--ts-gold-500)", chip: "var(--ts-gold-300)" },
    warm:   { bg: "var(--ts-olive-700)", ink: "var(--ts-white)",     hi: "var(--ts-gold-500)", rule: "var(--ts-gold-500)", chip: "var(--ts-gold-500)" },
    brown:  { bg: "var(--ts-olive-700)", ink: "var(--ts-white)",     hi: "var(--ts-gold-300)", rule: "var(--ts-gold-700)", chip: "var(--ts-gold-700)" },
    paper:  { bg: "var(--ts-paper)",     ink: "var(--ts-olive-900)", hi: "var(--ts-gold-700)", rule: "var(--ts-gold-500)", chip: "var(--ts-gold-700)" },
  };

  // ── IMAGE-SLOT HOOK (shared shape with Social Studio) ────────────────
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
    const remove = () => setSrc("");
    const isCustom = src !== defaultSrc;
    const hasImage = !!src;
    return { src, setSrc, drag, handlers, inputRef, replace, clear, remove, isCustom, hasImage, onFile };
  }

  function previewDims(w, h, maxW, maxH) {
    const r = w / h;
    let H = maxH, W = H * r;
    if (W > maxW) { W = maxW; H = W / r; }
    return { W: Math.round(W), H: Math.round(H) };
  }

  // ── BRAND LOCKUP ─────────────────────────────────────────────────────
  function BrandLockup({ size = "lg", tone = "dark", market }) {
    return (
      <div className={`ss-brand ss-brand--${size} ss-brand--${tone}`}>
        <img className="ss-brand__mark" src="assets/logo-mark-transparent.png" alt="" />
        <div className="ss-brand__text">
          <div className="ss-brand__name">TOUCHSTONE</div>
          <div className="ss-brand__desc">
            Professional building materials{market ? ` · ${market.native}` : ""}
          </div>
        </div>
      </div>
    );
  }

  // ── LAYOUTS ──────────────────────────────────────────────────────────
  // Each layout mounts inside `.tp.tp--invite`; container queries size all
  // type via cqw so proportions hold across A5 / square / banner / story.

  // Detail row primitive: small caps eyebrow + value, separated by a hairline.
  function DetailRow({ label, value, pal }) {
    if (!value) return null;
    return (
      <div className="iv-det">
        <span className="iv-det__l" style={{ color: pal.hi }}>{label}</span>
        <span className="iv-det__v" style={{ color: pal.ink }}>{value}</span>
      </div>
    );
  }

  // (1) editorial-portrait — A5 print card, single-column.
  // Top half: image, gold rule, eyebrow + title. Bottom: details grid.
  function LayoutEditorialPortrait({ copy, pal, market, format, image, T }) {
    return (
      <div className="iv-l iv-l--port" style={{ background: pal.bg }}>
        {image && (
          <>
            <div className="iv-l__bg" style={{ backgroundImage: `url(${image})` }} />
            <div className="iv-l__veil" />
          </>
        )}
        <header className="iv-l__top">
          <BrandLockup size="m" tone="dark" market={market} />
          <span className="iv-l__eyebrow" style={{ color: pal.hi }}>{copy.eyebrow}</span>
        </header>
        <div className="iv-l__body">
          <hr className="iv-l__rule" style={{ background: pal.rule }} />
          <p className="iv-l__host" style={{ color: pal.ink }}>{copy.host}</p>
          <h1 className="iv-l__h" style={{ color: pal.hi }}>{copy.title}</h1>
          <p className="iv-l__tag" style={{ color: pal.ink }}>{copy.tagline}</p>
        </div>
        <div className="iv-l__details">
          <DetailRow label={T.date}    value={copy.date}    pal={pal} />
          <DetailRow label={T.time}    value={copy.time}    pal={pal} />
          <DetailRow label={T.venue}   value={copy.venue}   pal={pal} />
          <DetailRow label={T.address} value={copy.address} pal={pal} />
          <DetailRow label={T.dress}   value={copy.dress}   pal={pal} />
        </div>
        <footer className="iv-l__foot">
          <span className="iv-l__rsvp" style={{ color: pal.ink }}>{copy.rsvp}</span>
          <span className="iv-l__cta" style={{ background: pal.chip, color: "var(--ts-olive-900)" }}>{copy.cta}</span>
        </footer>
      </div>
    );
  }

  // (2) square-poster — center-aligned, image as a top band, type below.
  function LayoutSquarePoster({ copy, pal, market, format, image, T }) {
    return (
      <div className="iv-l iv-l--sq" style={{ background: pal.bg }}>
        {image && (
          <>
            <div className="iv-l__bg" style={{ backgroundImage: `url(${image})` }} />
            <div className="iv-l__veil iv-l__veil--sq" />
          </>
        )}
        <div className="iv-l__sq-stack">
          <header className="iv-l__sq-top">
            <BrandLockup size="m" tone="dark" market={market} />
            <span className="iv-l__eyebrow" style={{ color: pal.hi }}>{copy.eyebrow}</span>
          </header>
          <p className="iv-l__host iv-l__host--sq" style={{ color: pal.ink }}>{copy.host}</p>
          <h1 className="iv-l__h iv-l__h--sq" style={{ color: pal.hi }}>{copy.title}</h1>
          <hr className="iv-l__rule" style={{ background: pal.rule }} />
          <p className="iv-l__tag iv-l__tag--sq" style={{ color: pal.ink }}>{copy.tagline}</p>
          <div className="iv-l__sq-dets">
            <DetailRow label={T.date}  value={copy.date}  pal={pal} />
            <DetailRow label={T.time}  value={copy.time}  pal={pal} />
            <DetailRow label={T.venue} value={copy.venue} pal={pal} />
            <DetailRow label={T.dress} value={copy.dress} pal={pal} />
          </div>
          <footer className="iv-l__sq-foot">
            <span className="iv-l__rsvp" style={{ color: pal.ink }}>{copy.rsvp}</span>
            <span className="iv-l__cta" style={{ background: pal.chip, color: "var(--ts-olive-900)" }}>{copy.cta}</span>
          </footer>
        </div>
      </div>
    );
  }

  // (3) banner-wide — A6 landscape print, email banner, 16:9 deck title.
  // Image right, type left, two-column layout.
  function LayoutBannerWide({ copy, pal, market, format, image, T }) {
    return (
      <div className="iv-l iv-l--wide" style={{ background: pal.bg }}>
        {image && (
          <div className="iv-l__wide-img" style={{ backgroundImage: `url(${image})` }}>
            <div className="iv-l__wide-img-fade" />
          </div>
        )}
        <div className="iv-l__wide-text">
          <header className="iv-l__wide-top">
            <BrandLockup size="m" tone="dark" market={market} />
            <span className="iv-l__eyebrow" style={{ color: pal.hi }}>{copy.eyebrow}</span>
          </header>
          <p className="iv-l__host" style={{ color: pal.ink }}>{copy.host}</p>
          <h1 className="iv-l__h iv-l__h--wide" style={{ color: pal.hi }}>{copy.title}</h1>
          <hr className="iv-l__rule" style={{ background: pal.rule }} />
          <p className="iv-l__tag" style={{ color: pal.ink }}>{copy.tagline}</p>
          <div className="iv-l__wide-dets">
            <DetailRow label={T.date}  value={copy.date}  pal={pal} />
            <DetailRow label={T.time}  value={copy.time}  pal={pal} />
            <DetailRow label={T.venue} value={copy.venue} pal={pal} />
          </div>
          <footer className="iv-l__wide-foot">
            <span className="iv-l__rsvp" style={{ color: pal.ink }}>{copy.rsvp}</span>
            <span className="iv-l__cta" style={{ background: pal.chip, color: "var(--ts-olive-900)" }}>{copy.cta}</span>
          </footer>
        </div>
      </div>
    );
  }

  // (4) vertical-hero — 9:16 story.
  function LayoutVerticalHero({ copy, pal, market, format, image, T }) {
    return (
      <div className="iv-l iv-l--vert" style={{ background: pal.bg }}>
        {image && (
          <>
            <div className="iv-l__bg" style={{ backgroundImage: `url(${image})` }} />
            <div className="iv-l__veil iv-l__veil--vert" />
          </>
        )}
        <header className="iv-l__top">
          <BrandLockup size="lg" tone="dark" market={market} />
          <span className="iv-l__eyebrow" style={{ color: pal.hi }}>{copy.eyebrow}</span>
        </header>
        <div className="iv-l__vert-body">
          <p className="iv-l__host" style={{ color: pal.ink }}>{copy.host}</p>
          <h1 className="iv-l__h iv-l__h--vert" style={{ color: pal.hi }}>{copy.title}</h1>
          <hr className="iv-l__rule" style={{ background: pal.rule }} />
          <p className="iv-l__tag" style={{ color: pal.ink }}>{copy.tagline}</p>
          <div className="iv-l__vert-dets">
            <DetailRow label={T.date}    value={copy.date}    pal={pal} />
            <DetailRow label={T.time}    value={copy.time}    pal={pal} />
            <DetailRow label={T.venue}   value={copy.venue}   pal={pal} />
            <DetailRow label={T.address} value={copy.address} pal={pal} />
          </div>
        </div>
        <footer className="iv-l__foot">
          <span className="iv-l__rsvp" style={{ color: pal.ink }}>{copy.rsvp}</span>
          <span className="iv-l__cta" style={{ background: pal.chip, color: "var(--ts-olive-900)" }}>{copy.cta}</span>
        </footer>
      </div>
    );
  }

  const LAYOUT_TABLE = {
    "editorial-portrait": LayoutEditorialPortrait,
    "square-poster":      LayoutSquarePoster,
    "banner-wide":        LayoutBannerWide,
    "vertical-hero":      LayoutVerticalHero,
  };

  // ────────────────────────────────────────────────────────────────────
  //  ROOT COMPONENT
  // ────────────────────────────────────────────────────────────────────
  function InvitationStudio({ lang }) {
    const T = isT(lang);

    const [eventId,  setEventId]  = useState("opening");
    const [formatId, setFormatId] = useState("card_a5p");
    const [marketId, setMarketId] = useState(LANG_MARKET[(lang || "en").toLowerCase()] || "tw");

    // Editable copy state — null means "use auto-suggested copy".
    const [eyebrow,  setEyebrow]  = useState(null);
    const [host,     setHost]     = useState(null);
    const [title,    setTitle]    = useState(null);
    const [tagline,  setTagline]  = useState(null);
    const [date,     setDate]     = useState(null);
    const [time,     setTime]     = useState(null);
    const [venue,    setVenue]    = useState(null);
    const [address,  setAddress]  = useState(null);
    const [dress,    setDress]    = useState(null);
    const [rsvp,     setRsvp]     = useState(null);
    const [cta,      setCta]      = useState(null);
    const [touched,  setTouched]  = useState(false);
    const [imgHover, setImgHover] = useState(false);
    const [rsvpOverrides, setRsvpOverrides] = useState({});

    // App-language → market auto-sync.
    useEffect(() => {
      const target = LANG_MARKET[(lang || "en").toLowerCase()] || "tw";
      setMarketId(target);
      setTouched(false);
    }, [lang]);

    // Auto-suggested copy for the chosen event × market.
    const autoCopy = useMemo(() => {
      const ev = COPY[eventId] || COPY.opening;
      return ev[marketId] || ev.my || COPY.opening.my;
    }, [eventId, marketId]);

    useEffect(() => {
      if (touched) return;
      setEyebrow(autoCopy.eyebrow);
      setHost(autoCopy.host);
      setTitle(autoCopy.title);
      setTagline(autoCopy.tagline);
      setDate(autoCopy.date);
      setTime(autoCopy.time);
      setVenue(autoCopy.venue);
      setAddress(autoCopy.address);
      setDress(autoCopy.dress);
      setRsvp(autoCopy.rsvp);
      setCta(autoCopy.cta);
    }, [autoCopy, touched]);

    const format     = FORMATS.find((f) => f.id === formatId)  || FORMATS[0];
    const baseMarket = MARKETS.find((m) => m.id === marketId)  || MARKETS[0];
    const market = (rsvpOverrides[baseMarket.id] != null)
      ? { ...baseMarket, reg: rsvpOverrides[baseMarket.id] }
      : baseMarket;
    const pal = PALETTES[market.palette] || PALETTES.olive;

    const Layout = LAYOUT_TABLE[format.layout] || LayoutEditorialPortrait;
    const img = useImageSlot(DEFAULT_IMAGE);

    const copy = {
      eyebrow: eyebrow != null ? eyebrow : autoCopy.eyebrow,
      host:    host    != null ? host    : autoCopy.host,
      title:   title   != null ? title   : autoCopy.title,
      tagline: tagline != null ? tagline : autoCopy.tagline,
      date:    date    != null ? date    : autoCopy.date,
      time:    time    != null ? time    : autoCopy.time,
      venue:   venue   != null ? venue   : autoCopy.venue,
      address: address != null ? address : autoCopy.address,
      dress:   dress   != null ? dress   : autoCopy.dress,
      rsvp:    rsvp    != null ? rsvp    : autoCopy.rsvp,
      cta:     cta     != null ? cta     : autoCopy.cta,
    };

    // Visual preview cap — print formats get a taller box; landscape
    // formats get a wider box so the right-side text panel has room.
    const isPortrait = format.h > format.w;
    const isLandscape = format.w > format.h * 1.4;
    const dims = previewDims(
      format.w,
      format.h,
      isLandscape ? 820 : 620,
      isPortrait ? 720 : 540
    );

    const onCopy = (setter) => (e) => { setTouched(true); setter(e.target.value); };
    const resetCopy = () => { setTouched(false); };

    return (
      <div className="ss-root is-root">
        {/* ── HEADER ──────────────────────────────────────────────── */}
        <div className="ss-header">
          <div>
            <span className="ts-eyebrow ss-eyebrow">{T.studio_eyebrow}</span>
            <h2 className="ss-title">{T.studio_title}</h2>
            <p className="ss-lede">{T.studio_lede.replace("{LANG}", (lang || "en").toUpperCase())}</p>
          </div>
        </div>

        {/* ── STEP 1 · EVENT ──────────────────────────────────────── */}
        <section className="ss-step">
          <div className="ss-step__head">
            <span className="ss-step__num">01</span>
            <div>
              <div className="ts-eyebrow">{T.step_event}</div>
              <div className="ss-step__title">{T.step_event_q}</div>
            </div>
          </div>
          <div className="is-events">
            {EVENTS.map((ev) => (
              <button
                key={ev.id}
                type="button"
                className={`is-event${ev.id === eventId ? " is-on" : ""}`}
                onClick={() => { setEventId(ev.id); setTouched(false); }}
              >
                <span className="is-event__glyph">{ev.glyph}</span>
                <span className="is-event__label">
                  <span>{ev.label}</span>
                  <span className="is-event__hint">{ev.hint}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ── STEP 2 · FORMAT ─────────────────────────────────────── */}
        <section className="ss-step">
          <div className="ss-step__head">
            <span className="ss-step__num">02</span>
            <div>
              <div className="ts-eyebrow">{T.step_format}</div>
              <div className="ss-step__title">{T.step_format_q}</div>
            </div>
          </div>
          <div className="ss-platforms">
            {["PRINT", "DIGITAL"].map((group) => (
              <div key={group} className="ss-platforms__group">
                <div className="ss-platforms__group-h">{group === "PRINT" ? T.group_print : T.group_digital}</div>
                <div className="ss-platforms__row">
                  {FORMATS.filter((f) => f.group === group).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`ss-pcard${f.id === formatId ? " is-on" : ""}`}
                      onClick={() => setFormatId(f.id)}
                    >
                      <span className="ss-pcard__glyph is-pcard__glyph">{f.glyph}</span>
                      <span className="ss-pcard__label">
                        <span>{f.label}</span>
                        <span className="ss-pcard__sub">{f.sub}</span>
                      </span>
                      <span className="ss-pcard__ratio">{f.ratio}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── STEP 3 · MARKET ─────────────────────────────────────── */}
        <section className="ss-step">
          <div className="ss-step__head">
            <span className="ss-step__num">03</span>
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
                onClick={() => { setMarketId(m.id); setTouched(false); }}
              >
                <span className="ss-mcard__code">{m.code}</span>
                <span className="ss-mcard__name">
                  <span>{m.name}</span>
                  <span className="ss-mcard__native">{m.native}</span>
                </span>
                <span className="ss-mcard__voice">{m.voice}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ── STAGE: PREVIEW + AUTO-TUNE PANEL ────────────────────── */}
        <section className="ss-stage">
          <div className="ss-stage__board" {...img.handlers}>
            <input ref={img.inputRef} type="file" accept="image/*" style={{ display: "none" }}
              onChange={(e) => img.onFile(e.target.files && e.target.files[0])} />

            <div
              className={`tp tp--invite tp--invite-${format.layout}${imgHover ? " is-hover" : ""}`}
              style={{ width: dims.W, height: dims.H, "--ss-w": format.w, "--ss-h": format.h }}
              data-format={format.id}
              data-market={market.id}
              data-event={eventId}
              onMouseEnter={() => setImgHover(true)}
              onMouseLeave={() => setImgHover(false)}
            >
              <Layout copy={copy} pal={pal} market={market} format={format} image={img.src} T={T} />

              {imgHover && !img.drag && (
                <div className="ss-imghover" data-html2canvas-ignore="true">
                  <div className="ss-imghover__inner">
                    <span className="ss-imghover__h">{T.image_h}</span>
                    <div className="ss-imghover__btns">
                      <button type="button" className="ss-imghover__btn ss-imghover__btn--gold" onClick={img.replace}>
                        {img.isCustom ? T.btn_replace : T.btn_upload}
                      </button>
                      <button type="button" className="ss-imghover__btn" onClick={img.remove} disabled={!img.hasImage}>
                        {T.btn_remove}
                      </button>
                      <button type="button" className="ss-imghover__btn" onClick={img.clear} disabled={img.src === DEFAULT_IMAGE}>
                        {T.btn_reset}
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
              <div><dt>{T.format}</dt>     <dd>{format.label} · {format.sub}</dd></div>
              <div><dt>{T.resolution}</dt> <dd>{format.w} × {format.h} <span className="ss-tune__hint">px</span></dd></div>
              <div><dt>{T.aspect}</dt>     <dd>{format.ratio}</dd></div>
              <div><dt>{T.layout}</dt>     <dd>{format.layout.replace(/-/g, " · ")}</dd></div>
              <div><dt>{T.paper}</dt>      <dd>{format.paper}</dd></div>
              <div><dt>{T.use_case}</dt>   <dd>{format.useCase}</dd></div>
              <div className="ss-tune__divider"><span /></div>
              <div><dt>{T.market}</dt>     <dd>{market.name} <span className="ss-tune__hint">{market.lang}</span></dd></div>
              <div><dt>{T.voice}</dt>      <dd>{market.voice}</dd></div>
              <div><dt>{T.culture}</dt>    <dd>{market.culture}</dd></div>
              <div><dt>{T.rsvp}</dt><dd>
                <input
                  className="ss-tune__input"
                  value={rsvpOverrides[baseMarket.id] != null ? rsvpOverrides[baseMarket.id] : baseMarket.reg}
                  onChange={(e) => setRsvpOverrides((cur) => ({ ...cur, [baseMarket.id]: e.target.value }))}
                  spellCheck={false}
                />
                {rsvpOverrides[baseMarket.id] != null && (
                  <button type="button" className="ss-tune__reset"
                    onClick={() => setRsvpOverrides((cur) => { const n = { ...cur }; delete n[baseMarket.id]; return n; })}
                    title={T.btn_reset}>↻</button>
                )}
              </dd></div>
              <div><dt>{T.color}</dt><dd>
                <span className="ss-tune__swatches">
                  <span style={{ background: pal.bg }} title="surface" />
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
                <button className="ts-btn ts-btn--gold ss-btn-sm"  type="button" onClick={img.replace}>{img.isCustom ? T.btn_replace : T.btn_upload}</button>
                <button className="ts-btn ts-btn--ghost ss-btn-sm" type="button" onClick={img.remove} disabled={!img.hasImage}>{T.btn_remove}</button>
                <button className="ts-btn ts-btn--ghost ss-btn-sm" type="button" onClick={img.clear} disabled={img.src === DEFAULT_IMAGE}>{T.btn_reset}</button>
              </div>
              <div className="ss-control__hint">{T.image_hint}</div>
            </div>

            {/* COPY controls */}
            <div className="ss-control">
              <div className="ss-control__h">{T.copy_h} · {market.code} · {market.lang}</div>
              <label className="ss-fld">
                <span>{T.eyebrow}</span>
                <input className="ts-input" value={copy.eyebrow} onChange={onCopy(setEyebrow)} />
              </label>
              <label className="ss-fld">
                <span>{T.host}</span>
                <input className="ts-input" value={copy.host} onChange={onCopy(setHost)} />
              </label>
              <label className="ss-fld">
                <span>{T.title} <em>{T.title_hint}</em></span>
                <textarea className="ts-input" rows={3} value={copy.title} onChange={onCopy(setTitle)} />
              </label>
              <label className="ss-fld">
                <span>{T.tagline}</span>
                <input className="ts-input" value={copy.tagline} onChange={onCopy(setTagline)} />
              </label>
              <div className="is-fld-row">
                <label className="ss-fld">
                  <span>{T.date}</span>
                  <input className="ts-input" value={copy.date} onChange={onCopy(setDate)} />
                </label>
                <label className="ss-fld">
                  <span>{T.time}</span>
                  <input className="ts-input" value={copy.time} onChange={onCopy(setTime)} />
                </label>
              </div>
              <label className="ss-fld">
                <span>{T.venue}</span>
                <input className="ts-input" value={copy.venue} onChange={onCopy(setVenue)} />
              </label>
              <label className="ss-fld">
                <span>{T.address}</span>
                <textarea className="ts-input" rows={2} value={copy.address} onChange={onCopy(setAddress)} />
              </label>
              <div className="is-fld-row">
                <label className="ss-fld">
                  <span>{T.dress}</span>
                  <input className="ts-input" value={copy.dress} onChange={onCopy(setDress)} />
                </label>
                <label className="ss-fld">
                  <span>{T.cta}</span>
                  <input className="ts-input" value={copy.cta} onChange={onCopy(setCta)} />
                </label>
              </div>
              <label className="ss-fld">
                <span>{T.rsvp_label}</span>
                <textarea className="ts-input" rows={2} value={copy.rsvp} onChange={onCopy(setRsvp)} />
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

  window.InvitationStudio = InvitationStudio;
  window.IS_FORMATS = FORMATS;
  window.IS_MARKETS = MARKETS;
  window.IS_EVENTS  = EVENTS;

  // ── EDITABLE PDF EXPORT (native print, system CJK fonts) ─────────────
  function printEditablePDF(filename) {
    const tp = document.querySelector(".tmpl-canvas .tp.tp--invite");
    if (!tp) { console.warn("[InvitationStudioExport] no .tp.tp--invite found"); return; }

    const tpClone = tp.cloneNode(true);
    tpClone.querySelectorAll("[data-html2canvas-ignore]").forEach((n) => n.remove());

    const w = tp.offsetWidth, h = tp.offsetHeight;
    const ratio = w / h;
    let pageW, pageH;
    if (ratio >= 1) { pageW = 210; pageH = pageW / ratio; }
    else            { pageH = 210; pageW = pageH * ratio; }

    const cssLinks = [...document.querySelectorAll('link[rel="stylesheet"]')]
      .map((l) => `<link rel="stylesheet" href="${l.href}">`).join("\n");

    const lang = document.documentElement.lang || "en";

    const printHtml = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${filename.replace(/\.pdf$/i, "")}</title>
<base href="${location.href}">
${cssLinks}
<style>
  @page { size: ${pageW.toFixed(2)}mm ${pageH.toFixed(2)}mm; margin: 0; }
  html, body { margin: 0; padding: 0; background: #ffffff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { display: grid; place-items: center; min-height: 100vh; }
  .tp.tp--invite {
    width: ${pageW.toFixed(2)}mm !important;
    height: ${pageH.toFixed(2)}mm !important;
    max-width: none !important;
    aspect-ratio: auto !important;
    box-shadow: none !important;
    container-type: inline-size;
    container-name: iv;
  }
  @media print {
    .ss-imghover, .ss-dropveil, .ss-stage__board-foot { display: none !important; }
  }
</style>
</head>
<body>${tpClone.outerHTML}</body>
</html>`;

    const iframe = document.createElement("iframe");
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.cssText = "position:fixed;left:-9999px;top:0;width:794px;height:1123px;border:0;pointer-events:none;";
    iframe.srcdoc = printHtml;
    document.body.appendChild(iframe);

    const launch = () => {
      try {
        const win = iframe.contentWindow;
        if (!win) return;
        const imgs = [...win.document.images];
        const ready = Promise.all(imgs.map((im) => (im.complete ? Promise.resolve() : new Promise((r) => { im.onload = im.onerror = () => r(); }))));
        ready.then(() => {
          setTimeout(() => {
            win.focus(); win.print();
            setTimeout(() => iframe.remove(), 30000);
          }, 250);
        });
      } catch (err) {
        console.error("[InvitationStudioExport] print failed", err);
        iframe.remove();
      }
    };
    iframe.addEventListener("load", launch, { once: true });
  }

  window.InvitationStudioExport = { printPDF: printEditablePDF };
})();
