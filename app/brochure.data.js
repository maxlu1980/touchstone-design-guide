/* Touchstone — Brochure marketing copy + comparison matrix data.
   Per product, per language. Falls back: lang → 'en' → field-derived defaults.

   Shape:
     window.TS_BROCHURE[lang][productId] = {
       spine_subject:    string        // "Concrete, masonry and natural stone structures"
       cover_lede:       string        // big italic cover headline
       marketing_title:  string        // big italic page-2 H1
       pillars:          [{ title, desc }]   // page 2 three columns (3 items)
       comparison_caption: string      // page 3 italic eyebrow above the table
       comparison: {
         headers: [string, string, string]   // "UT-230" | "Hydro-reactive PU foam" | "Acrylate Resins"
         rows: [
           { label, self, c1, c2, check: 0 | 1 | 2 }   // check = which column shows ✔
         ]
       }
     }
   Lookup: window.TsBrochure.get(productId, lang)                              */

(function () {
  const EN = {
    "UT-230": {
      spine_subject: "Concrete, masonry and natural stone structures",
      cover_lede: "2 components, durable and flexible polyurethane injection resin for permanent sealing",
      marketing_title: "Flexible resin for permanent crack sealing",
      pillars: [
        { title: "100 % solids", desc: "No solvent or water to evaporate, so the cured resin stays dense with no shrinkage." },
        { title: "Low viscosity", desc: "260 / 150 cP (A / B) lets the resin travel into fine cracks at low pumping pressure." },
        { title: "Flexible after cure", desc: "Elongation ≥ 70 % and watertightness ≥ 2 bar let the seal follow crack movement." },
      ],
      comparison_caption: "Comparison with other injection resin types",
      comparison: {
        headers: ["UT-230", "Hydro-reactive polyurethane foam resins", "Acrylate Resins"],
        rows: [
          { label: "Injection pump",       self: "1-component or 2-component", c1: "1-component",     c2: "2-component", check: 0 },
          { label: "Viscosity",            self: "Low",                        c1: "Medium to high",  c2: "Low",         check: 0 },
          { label: "Shrinkage",            self: "No",                         c1: "Yes over time",   c2: "Yes if hydrophilic groups dry out", check: 0 },
          { label: "Pot life",             self: "Long (deep penetration)",    c1: "Medium",          c2: "Short",       check: 0 },
          { label: "Watertightness",       self: "High (dense, solid structure)", c1: "Lower (cellular foam)", c2: "Low if hydrophilic groups dry out", check: 0 },
          { label: "User friendliness",    self: "Yes (1:1 volumetric mixing)", c1: "Yes (1 or 2 component)", c2: "Multi-component mixing", check: 0 },
          { label: "Chemical resistance",  self: "High",                       c1: "Low",             c2: "Low against alkali", check: 0 },
          { label: "Adhesion",             self: "High to various substrates", c1: "Limited",             c2: "High to minerals", check: 0 },
          { label: "Transport & storage",  self: "ADR-free, non-dangerous",    c1: "Dangerous goods", c2: "Dangerous goods", check: 0 },
        ],
      },
    },
    "SM-2420": {
      spine_subject: "Concrete, masonry and natural stone structures",
      cover_lede: "3-ply waterproofing membrane system for tiled wet areas",
      marketing_title: "Seamless Waterproofing, Engineered to Endure",
      pillars: [
        { title: "Crack-bridging",   desc: "Adapts to substrate movement, maintaining a continuous waterproof seal." },
        { title: "Long service life", desc: "Designed for a minimum service life of 25 years." },
        { title: "Chemical resistant", desc: "Withstands contact with acidic and alkaline substances." },
      ],
      comparison_caption: "From membrane to corners, every detail built for long-term protection",
      comparison: {
        headers: ["SM-2420", "Sheet membrane", "Cementitious slurry"],
        rows: [
          { label: "Application",          self: "Liquid + tape system",      c1: "Sheet & adhesive", c2: "Brushable slurry", check: 0 },
          { label: "Crack-bridging",       self: "Excellent",                 c1: "Limited at seams", c2: "Limited",          check: 0 },
          { label: "Substrate adhesion",   self: "Continuous bond",           c1: "Bond only at adhesive points", c2: "Continuous bond", check: 0 },
          { label: "Penetrations & corners", self: "Pre-formed details",     c1: "Custom-cut on site", c2: "Hand-shaped", check: 0 },
          { label: "Long-term durability", self: "≥ 25 years",                c1: "Joint-dependent", c2: "Variable",        check: 0 },
          { label: "VOC emission",         self: "Nearly zero",               c1: "Adhesive-dependent", c2: "Low",          check: 0 },
        ],
      },
    },
  };

  const ZH = {
    "UT-230": {
      spine_subject: "混凝土、砌體與天然石材結構",
      cover_lede: "雙組份、耐久且柔韌之聚氨酯灌注樹脂，提供永久密封",
      marketing_title: "永久裂縫密封用的彈性樹脂",
      pillars: [
        { title: "100 % 固含量", desc: "無溶劑或水分揮發，硬化後樹脂緻密、不收縮。" },
        { title: "低黏度", desc: "A / B 劑 260 / 150 cP，可在低泵壓下流入細微裂縫。" },
        { title: "硬化後具柔韌性", desc: "伸長率 ≥ 70 %、水密性 ≥ 2 bar，密封體可隨裂縫位移。" },
      ],
      comparison_caption: "與其他灌注樹脂類型比較",
      comparison: {
        headers: ["UT-230", "水反應型 PU 發泡樹脂", "丙烯酸樹脂"],
        rows: [
          { label: "灌注機具",      self: "單組份或雙組份", c1: "單組份",     c2: "雙組份", check: 0 },
          { label: "黏度",        self: "低",            c1: "中至高",     c2: "低",     check: 0 },
          { label: "收縮",        self: "無",            c1: "隨時間收縮", c2: "親水基乾燥時收縮", check: 0 },
          { label: "可使用時間",  self: "長（深層滲透）", c1: "中等",       c2: "短",     check: 0 },
          { label: "水密性",      self: "高（緻密實心結構）", c1: "較低（多孔發泡體）", c2: "親水基乾燥時下降", check: 0 },
          { label: "易用性",      self: "1:1 體積比簡便", c1: "可單組份或雙組份", c2: "需多組份混合", check: 0 },
          { label: "耐化學性",    self: "高",            c1: "低",         c2: "對鹼性偏弱", check: 0 },
          { label: "黏著力",      self: "對多種基材高",  c1: "有限",         c2: "對礦物基材強", check: 0 },
          { label: "運輸與儲存",  self: "免 ADR、非危險品", c1: "危險品",   c2: "危險品", check: 0 },
        ],
      },
    },
    "SM-2420": {
      spine_subject: "混凝土、砌體與天然石材結構",
      cover_lede: "三層防水膜系統，專為磁磚潮濕區設計",
      marketing_title: "無縫防水，工程級耐久",
      pillars: [
        { title: "裂縫橋接",     desc: "適應基材位移，維持連續防水。" },
        { title: "長使用壽命",   desc: "設計使用壽命達 25 年。" },
        { title: "耐化學",       desc: "可耐酸鹼介質。" },
      ],
      comparison_caption: "從膜面到細節，每一處都為長期保護而設",
      comparison: {
        headers: ["SM-2420", "片材防水", "水泥基防水漿"],
        rows: [
          { label: "施工",         self: "液態 + 膠帶系統", c1: "片材與黏著劑", c2: "刷塗漿料", check: 0 },
          { label: "裂縫橋接",     self: "優異",          c1: "接縫處有限",    c2: "有限",       check: 0 },
          { label: "與基材黏著",   self: "全面黏結",      c1: "點狀黏結",      c2: "全面黏結",   check: 0 },
          { label: "穿管 / 陰陽角", self: "預製配件",     c1: "現場裁切",      c2: "手工塑形",   check: 0 },
          { label: "長期耐久",     self: "≥ 25 年",       c1: "依接縫狀態",    c2: "差異大",     check: 0 },
          { label: "VOC 排放",     self: "幾乎為零",      c1: "視黏著劑",      c2: "低",         check: 0 },
        ],
      },
    },
  };

  const JA = {
    "UT-230": {
      spine_subject: "コンクリート・組積造・天然石の構造体",
      cover_lede: "2 液型、高耐久・柔軟性ポリウレタン注入樹脂 — 恒久シール用",
      marketing_title: "恒久的なひび割れシールのための柔軟な樹脂",
      pillars: [
        { title: "固形分 100 %", desc: "蒸発する溶剤や水分がなく、硬化後も緻密で収縮しません。" },
        { title: "低粘度", desc: "A / B 液 260 / 150 cP で、低い注入圧でも微細なひび割れに入り込みます。" },
        { title: "硬化後も柔軟", desc: "伸び ≥ 70 %、水密性 ≥ 2 bar で、シールがひび割れの動きに追従します。" },
      ],
      comparison_caption: "他の注入樹脂タイプとの比較",
      comparison: {
        headers: ["UT-230", "水反応型 PU フォーム樹脂", "アクリレート樹脂"],
        rows: [
          { label: "注入ポンプ",    self: "1 液または 2 液",       c1: "1 液",           c2: "2 液",          check: 0 },
          { label: "粘度",          self: "低",                   c1: "中〜高",         c2: "低",            check: 0 },
          { label: "収縮",          self: "なし",                 c1: "経時で発生",     c2: "親水基乾燥で発生", check: 0 },
          { label: "可使時間",      self: "長（深部浸透）",         c1: "中",             c2: "短",            check: 0 },
          { label: "水密性",        self: "高（緻密・固体）",        c1: "低め（気泡構造）", c2: "親水基乾燥で低下", check: 0 },
          { label: "施工しやすさ",  self: "1:1 容積混合で容易",    c1: "1 液または 2 液", c2: "多成分の混合が必要",  check: 0 },
          { label: "耐薬品性",      self: "高",                   c1: "低",             c2: "アルカリに弱い", check: 0 },
          { label: "付着性",        self: "多種基材に高い",        c1: "限定的",           c2: "鉱物には高い",   check: 0 },
          { label: "輸送・保管",    self: "ADR 規制外・非危険物",  c1: "危険物",         c2: "危険物",         check: 0 },
        ],
      },
    },
    "SM-2420": {
      spine_subject: "コンクリート・組積造・天然石の構造体",
      cover_lede: "タイル下の湿潤エリア向け 3 層防水メンブレンシステム",
      marketing_title: "シームレスな防水、設計された耐久性",
      pillars: [
        { title: "ひび割れ追従性", desc: "下地の挙動に追従し、連続した防水を維持。" },
        { title: "長期使用寿命",   desc: "設計耐用年数 25 年以上。" },
        { title: "耐薬品性",       desc: "酸・アルカリへの暴露にも対応。" },
      ],
      comparison_caption: "メンブレンからディテールまで、長期保護を見据えた設計",
      comparison: {
        headers: ["SM-2420", "シート防水", "セメント系塗膜防水"],
        rows: [
          { label: "施工方式",      self: "液状+テープのシステム", c1: "シート+接着剤", c2: "塗布スラリー", check: 0 },
          { label: "ひび割れ追従",  self: "優れる",               c1: "接合部で制限",   c2: "限定的",        check: 0 },
          { label: "下地への付着",  self: "全面接着",             c1: "点接着",        c2: "全面接着",      check: 0 },
          { label: "貫通・入隅",    self: "成形済みパーツ",       c1: "現場カット",    c2: "手成形",        check: 0 },
          { label: "長期耐久性",    self: "≥ 25 年",              c1: "接合部依存",    c2: "ばらつきあり",  check: 0 },
          { label: "VOC 排出",      self: "ほぼゼロ",             c1: "接着剤依存",    c2: "低",            check: 0 },
        ],
      },
    },
  };

  const VI = {
    "UT-230": {
      spine_subject: "Kết cấu bê tông, khối xây và đá tự nhiên",
      cover_lede: "Nhựa Polyurethane bơm hai thành phần, đàn hồi và bền lâu cho bịt kín vĩnh viễn",
      marketing_title: "Nhựa đàn hồi để trám vết nứt vĩnh viễn",
      pillars: [
        { title: "100 % rắn", desc: "Không có dung môi hay nước bay hơi, nhựa đóng rắn đặc chắc và không co ngót." },
        { title: "Độ nhớt thấp", desc: "260 / 150 cP (A / B) giúp nhựa đi vào vết nứt nhỏ ở áp lực bơm thấp." },
        { title: "Mềm dẻo sau đóng rắn", desc: "Độ giãn dài ≥ 70 % và độ kín nước ≥ 2 bar giúp lớp trám theo chuyển động của vết nứt." },
      ],
      comparison_caption: "So sánh với các loại nhựa bơm khác",
      comparison: {
        headers: ["UT-230", "Nhựa PU phản ứng với nước (foam)", "Nhựa Acrylate"],
        rows: [
          { label: "Máy bơm",            self: "1K hoặc 2K",          c1: "1K",            c2: "2K",            check: 0 },
          { label: "Độ nhớt",            self: "Thấp",                c1: "Trung bình tới cao", c2: "Thấp",     check: 0 },
          { label: "Co ngót",            self: "Không",               c1: "Theo thời gian", c2: "Khi nhóm ưa nước khô", check: 0 },
          { label: "Thời gian sống",     self: "Dài (thẩm thấu sâu)", c1: "Trung bình",     c2: "Ngắn",         check: 0 },
          { label: "Khả năng kín nước",  self: "Cao (đặc, đặc chắc)", c1: "Thấp hơn (cấu trúc bọt)", c2: "Thấp khi khô", check: 0 },
          { label: "Dễ thi công",        self: "1:1 thể tích, đơn giản", c1: "1K hoặc 2K",  c2: "Đa thành phần", check: 0 },
          { label: "Kháng hóa chất",     self: "Cao",                 c1: "Thấp",           c2: "Kém với kiềm",  check: 0 },
          { label: "Độ bám dính",        self: "Cao với nhiều bề mặt", c1: "Hạn chế",           c2: "Cao với khoáng", check: 0 },
          { label: "Vận chuyển & lưu kho", self: "Không thuộc ADR",  c1: "Hàng nguy hiểm", c2: "Hàng nguy hiểm", check: 0 },
        ],
      },
    },
    "SM-2420": {
      spine_subject: "Kết cấu bê tông, khối xây và đá tự nhiên",
      cover_lede: "Hệ màng chống thấm 3 lớp cho khu vực ẩm dưới gạch",
      marketing_title: "Chống thấm liền mạch, thiết kế cho độ bền",
      pillars: [
        { title: "Chịu vết nứt chuyển vị", desc: "Theo chuyển vị nền, duy trì lớp chống thấm liên tục." },
        { title: "Tuổi thọ thiết kế dài",  desc: "Thiết kế ≥ 25 năm sử dụng." },
        { title: "Kháng hóa chất",         desc: "Chịu được axit và kiềm." },
      ],
      comparison_caption: "Từ màng đến chi tiết, mọi điểm đều cho bảo vệ lâu dài",
      comparison: {
        headers: ["SM-2420", "Màng dạng tấm", "Vữa chống thấm gốc xi măng"],
        rows: [
          { label: "Cách thi công",     self: "Hệ lỏng + băng dán",   c1: "Tấm + keo dán",  c2: "Vữa quét",      check: 0 },
          { label: "Chịu nứt",          self: "Tốt",                 c1: "Hạn chế ở mối nối", c2: "Hạn chế",   check: 0 },
          { label: "Bám nền",           self: "Liên tục, toàn bề mặt", c1: "Điểm",         c2: "Liên tục",      check: 0 },
          { label: "Xuyên ống / góc",   self: "Phụ kiện đúc sẵn",     c1: "Cắt tại chỗ",   c2: "Tạo hình thủ công", check: 0 },
          { label: "Bền lâu dài",       self: "≥ 25 năm",            c1: "Phụ thuộc mối nối", c2: "Khác nhau", check: 0 },
          { label: "Phát thải VOC",     self: "Gần như bằng không",  c1: "Tùy keo dán",    c2: "Thấp",          check: 0 },
        ],
      },
    },
  };

  const MS = {
    "UT-230": {
      spine_subject: "Struktur konkrit, binaan batu dan batu asli",
      cover_lede: "Resin suntikan poliuretana dua-komponen, fleksibel dan tahan lama untuk kedap kekal",
      marketing_title: "Resin fleksibel untuk pengedapan retakan kekal",
      pillars: [
        { title: "100 % pepejal", desc: "Tiada pelarut atau air untuk tersejat, jadi resin yang matang kekal padat tanpa pengecutan." },
        { title: "Kelikatan rendah", desc: "260 / 150 cP (A / B) membolehkan resin masuk ke retakan halus pada tekanan pam rendah." },
        { title: "Fleksibel selepas matang", desc: "Pemanjangan ≥ 70 % dan kekedapan air ≥ 2 bar membolehkan pengedap mengikut pergerakan retakan." },
      ],
      comparison_caption: "Perbandingan dengan jenis resin suntikan lain",
      comparison: {
        headers: ["UT-230", "Resin foam PU reaktif air", "Resin Akrilat"],
        rows: [
          { label: "Pam suntikan",         self: "1K atau 2K",          c1: "1K",            c2: "2K",            check: 0 },
          { label: "Kelikatan",            self: "Rendah",              c1: "Sederhana ke tinggi", c2: "Rendah",  check: 0 },
          { label: "Pengecutan",           self: "Tiada",               c1: "Berlaku dari masa", c2: "Bila kumpulan hidrofilik kering", check: 0 },
          { label: "Jangka hayat periuk",  self: "Panjang (tembus dalam)", c1: "Sederhana",   c2: "Pendek",        check: 0 },
          { label: "Kekedapan air",        self: "Tinggi (struktur padat)", c1: "Lebih rendah (buih bersel)", c2: "Rendah bila kering", check: 0 },
          { label: "Mesra pengguna",       self: "1:1 isipadu, mudah",  c1: "1K atau 2K",     c2: "Multi-komponen", check: 0 },
          { label: "Rintangan kimia",      self: "Tinggi",              c1: "Rendah",         c2: "Lemah pada alkali", check: 0 },
          { label: "Lekatan",              self: "Tinggi pada banyak substrat", c1: "Terhad",  c2: "Tinggi pada mineral", check: 0 },
          { label: "Pengangkutan & simpanan", self: "Bebas ADR, bukan barang merbahaya", c1: "Barang merbahaya", c2: "Barang merbahaya", check: 0 },
        ],
      },
    },
    "SM-2420": {
      spine_subject: "Struktur konkrit, binaan batu dan batu asli",
      cover_lede: "Sistem membran kalis air 3 lapis untuk kawasan basah bawah jubin",
      marketing_title: "Kalis Air Tanpa Sambungan, Direka Tahan Lama",
      pillars: [
        { title: "Tahan retak", desc: "Mengikut pergerakan substrat, kekal kedap." },
        { title: "Hayat khidmat panjang", desc: "Direka untuk ≥ 25 tahun." },
        { title: "Tahan kimia",  desc: "Kalis pendedahan asid dan alkali." },
      ],
      comparison_caption: "Dari membran ke perincian, dibina untuk perlindungan jangka panjang",
      comparison: {
        headers: ["SM-2420", "Membran helaian", "Bubur simen kalis air"],
        rows: [
          { label: "Pemasangan",        self: "Sistem cecair + pita",  c1: "Helaian + perekat", c2: "Bubur disapu", check: 0 },
          { label: "Tahan retak",       self: "Cemerlang",             c1: "Terhad pada sambungan", c2: "Terhad", check: 0 },
          { label: "Lekatan substrat",  self: "Ikatan menyeluruh",     c1: "Ikatan setempat",  c2: "Menyeluruh",  check: 0 },
          { label: "Tembus paip/sudut", self: "Aksesori pra-bentuk",   c1: "Potong di tapak",  c2: "Bentuk tangan", check: 0 },
          { label: "Tahan lama",        self: "≥ 25 tahun",            c1: "Bergantung sambungan", c2: "Berbeza-beza", check: 0 },
          { label: "Pelepasan VOC",     self: "Hampir sifar",          c1: "Bergantung perekat", c2: "Rendah",    check: 0 },
        ],
      },
    },
  };


  // Family copy for products without a dedicated brochure entry.
  const FAMILY = {
    en: {
      INJECTION:  { spine: "Cracks, joints and leaks in concrete structures", h1: "Seal the leak,", h2: "protect the structure" },
      WATERPROOF: { spine: "Roofs, wet areas, basements and water-retaining structures", h1: "Reliable waterproofing", h2: "for every project" },
      FLOORING:   { spine: "Industrial, commercial and public floors", h1: "Durable floors", h2: "built for daily use" },
      SPORT:      { spine: "Sport courts, tracks and playgrounds", h1: "Performance surfaces", h2: "for every game" },
      OTHER:      { spine: "Specialty protection for tiles, wood and building surfaces", h1: "Specialised protection", h2: "for lasting surfaces" },
    },
    zh: {
      INJECTION:  { spine: "混凝土結構之裂縫、接縫與滲漏", h1: "即時止漏", h2: "守護結構安全" },
      WATERPROOF: { spine: "屋頂、濕區、地下室與儲水結構", h1: "可靠防水", h2: "適用每一項工程" },
      FLOORING:   { spine: "工業、商業與公共空間地坪", h1: "耐用地坪", h2: "經得起日常考驗" },
      SPORT:      { spine: "球場、跑道與遊戲場", h1: "高性能運動場面", h2: "為每一場比賽而生" },
      OTHER:      { spine: "磁磚、木材與建築表面之特殊防護", h1: "專業防護", h2: "延長表面壽命" },
    },
    ja: {
      INJECTION:  { spine: "コンクリート構造物のひび割れ・目地・漏水", h1: "漏水を止め、", h2: "構造を守る" },
      WATERPROOF: { spine: "屋上・水まわり・地下室・貯水構造物", h1: "確かな防水を、", h2: "あらゆる現場に" },
      FLOORING:   { spine: "工場・商業施設・公共空間の床", h1: "長く使える床を、", h2: "日々の現場に" },
      SPORT:      { spine: "コート・トラック・遊び場", h1: "高性能サーフェスを、", h2: "すべての競技に" },
      OTHER:      { spine: "タイル・木部・建物表面の特殊保護", h1: "特殊保護で、", h2: "表面を長持ちさせる" },
    },
    vi: {
      INJECTION:  { spine: "Vết nứt, khe nối và rò rỉ trong kết cấu bê tông", h1: "Chặn rò rỉ,", h2: "bảo vệ kết cấu" },
      WATERPROOF: { spine: "Mái, khu vực ẩm ướt, tầng hầm và bể chứa nước", h1: "Chống thấm tin cậy", h2: "cho mọi công trình" },
      FLOORING:   { spine: "Sàn công nghiệp, thương mại và công cộng", h1: "Sàn bền vững", h2: "cho sử dụng hằng ngày" },
      SPORT:      { spine: "Sân thể thao, đường chạy và sân chơi", h1: "Bề mặt hiệu suất cao", h2: "cho mọi trận đấu" },
      OTHER:      { spine: "Bảo vệ chuyên dụng cho gạch, gỗ và bề mặt công trình", h1: "Bảo vệ chuyên dụng", h2: "cho bề mặt bền lâu" },
    },
    ms: {
      INJECTION:  { spine: "Retakan, sambungan dan kebocoran dalam struktur konkrit", h1: "Hentikan kebocoran,", h2: "lindungi struktur" },
      WATERPROOF: { spine: "Bumbung, kawasan basah, ruang bawah tanah dan struktur takungan air", h1: "Kalis air yang boleh dipercayai", h2: "untuk setiap projek" },
      FLOORING:   { spine: "Lantai industri, komersial dan awam", h1: "Lantai tahan lama", h2: "untuk kegunaan harian" },
      SPORT:      { spine: "Gelanggang sukan, trek dan taman permainan", h1: "Permukaan berprestasi tinggi", h2: "untuk setiap permainan" },
      OTHER:      { spine: "Perlindungan khas untuk jubin, kayu dan permukaan bangunan", h1: "Perlindungan khas", h2: "untuk permukaan yang tahan lama" },
    },
  };
  window.TS_BROCHURE = { en: EN, zh: ZH, ja: JA, vi: VI, ms: MS };

  /* Resolver — fills missing fields by deriving from product data. */
  function get(productId, lang) {
    const L = (lang || "en").toLowerCase();
    const fromLang = (window.TS_BROCHURE[L] && window.TS_BROCHURE[L][productId]) || null;
    const fromEn   = (window.TS_BROCHURE.en && window.TS_BROCHURE.en[productId]) || null;
    // Decision-maker copy (pillars, value statement) from app/brochure-copy.js.
    const cp = (window.TS_BROCHURE_COPY && window.TS_BROCHURE_COPY.products) || {};
    const copyEn = (cp.en && cp.en[productId]) || null;
    const copyL  = (cp[L] && cp[L][productId]) || null;
    return Object.assign({}, fromEn || {}, copyEn || {}, fromLang || {}, copyL || {});
  }
  // Page-3 labels ("Value for owners and specifiers", key-data caption).
  function labels(lang) {
    const L = (lang || "en").toLowerCase();
    const l = (window.TS_BROCHURE_COPY && window.TS_BROCHURE_COPY.labels) || {};
    return Object.assign({}, l.en || {}, l[L] || {});
  }
  // Indices of the product's own data-sheet specs shown as key data.
  function keySpecs(productId) {
    const k = (window.TS_BROCHURE_COPY && window.TS_BROCHURE_COPY.keys) || {};
    return k[productId] || [];
  }
  function family(key, lang) {
    const L = (lang || "en").toLowerCase();
    const t = FAMILY[L] || FAMILY.en;
    return t[key] || t.WATERPROOF;
  }
  window.TsBrochure = { get, family, labels, keySpecs };
})();
