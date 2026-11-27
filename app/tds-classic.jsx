/* Touchstone TDS · Classic layout (matches source product TDS PDF)
   ─ TOUCHSTONE header + brand bullets
   ─ Product title  (Touchstone {code} {name})
   ─ Numbered sections — each fully user-editable
   ─ Contact footer + page indicator                                       */

/* eslint-disable */
(function () {
  const { useState: tdsUS, useEffect: tdsUE, useMemo: tdsUM, useRef: tdsUR } = React;

  /* ─────────────────── localised contact / brand strip ─────────────────── */
  window.TS_TDS_ADDR = {
    en: {
      descriptor: "Professional Building Material Manufacturer",
      bullets: ["Waterproofing / Flooring", "Structure Reinforcement", "Sport Field", "Runway"],
      addressLabel: "Address:",
      address: "Taiwan HQ — No. 18, Ln. 949, Datong Rd., Gueishan Dist., Taoyuan City 33348, Taiwan",
      telLabel: "Tel:",
      tel: "+886-3-3491199",
      webLabel: "Website:",
      web: "www.touchstonepaintgroup.com",
      pageOf: (a, b) => `— ${a} of ${b} —`,
    },
    zh: {
      descriptor: "專業建材製造商",
      bullets: ["防水 / 地坪", "結構補強", "運動場", "跑道"],
      addressLabel: "地址：",
      address: "台灣總部 — 33348 台灣桃園市龜山區大同路 949 巷 18 號",
      telLabel: "電話：",
      tel: "+886-3-3491199",
      webLabel: "網站：",
      web: "www.touchstonepaintgroup.com",
      pageOf: (a, b) => `— 第 ${a} 頁，共 ${b} 頁 —`,
    },
    ja: {
      descriptor: "建設化学のプロフェッショナルメーカー",
      bullets: ["防水 / 床材", "構造補強", "スポーツフィールド", "滑走路"],
      addressLabel: "住所：",
      address: "台湾本社 — 33348 台湾 桃園市亀山区大同路 949 巷 18 号",
      telLabel: "TEL：",
      tel: "+886-3-3491199",
      webLabel: "Web：",
      web: "www.touchstonepaintgroup.com",
      pageOf: (a, b) => `— ${a} / ${b} ページ —`,
    },
    vi: {
      descriptor: "Nhà sản xuất vật liệu xây dựng chuyên nghiệp",
      bullets: ["Chống thấm / Sàn", "Gia cố kết cấu", "Sân thể thao", "Đường băng"],
      addressLabel: "Địa chỉ:",
      address: "Trụ sở chính Đài Loan — Số 18, Ngõ 949, đường Đại Đồng, Quận Quy Sơn, TP. Đào Viên 33348, Đài Loan",
      telLabel: "ĐT:",
      tel: "+886-3-3491199",
      webLabel: "Trang web:",
      web: "www.touchstonepaintgroup.com",
      pageOf: (a, b) => `— Trang ${a} / ${b} —`,
    },
    ms: {
      descriptor: "Pengeluar Bahan Binaan Profesional",
      bullets: ["Kalis Air / Lantai", "Pengukuhan Struktur", "Padang Sukan", "Landasan"],
      addressLabel: "Alamat:",
      address: "Ibu Pejabat Taiwan — No. 18, Lorong 949, Jalan Datong, Daerah Gueishan, Bandar Taoyuan 33348, Taiwan",
      telLabel: "Tel:",
      tel: "+886-3-3491199",
      webLabel: "Laman:",
      web: "www.touchstonepaintgroup.com",
      pageOf: (a, b) => `— Halaman ${a} / ${b} —`,
    },
  };

  /* ───────────────────────── body parser ─────────────────────────
     Each section's body is a single string.  Recognized line shapes:
        ● bullet line          ▸ bullet item       (also • * – -)
        a. Sub-heading:        ▸ sub-heading       (also "## sub")
        plain line             ▸ paragraph (consecutive plain lines join)
        empty line             ▸ paragraph break
     A bullet inside a sub-heading run becomes a nested bullet list.   */
  function parseBody(body) {
    if (body == null) return [];
    const lines = String(body).split(/\r?\n/);
    const blocks = [];
    let list = null, para = null;
    const flush = () => {
      if (list) { blocks.push({ kind: "list", items: list }); list = null; }
      if (para != null) { blocks.push({ kind: "para", text: para }); para = null; }
    };
    for (const raw of lines) {
      const trimmed = raw.trim();
      const bullet = trimmed.match(/^[●•*▪‣◆◇▸▶○⚫]\s*(.+)$/) || trimmed.match(/^[–—\-]\s+(.+)$/);
      if (bullet) {
        if (para != null) flush();
        list = list || [];
        list.push(bullet[1].trim());
        continue;
      }
      if (/^##\s+/.test(trimmed) || /^[a-z0-9]\.\s+.+[:：]\s*$/i.test(trimmed)) {
        flush();
        blocks.push({ kind: "sub", text: trimmed.replace(/^##\s+/, "") });
        continue;
      }
      if (!trimmed) { flush(); continue; }
      if (list) flush();
      para = para ? para + " " + trimmed : trimmed;
    }
    flush();
    return blocks;
  }

  /* ───────────────────────── build defaults from a product ───────────────────────── */
  function bulletJoin(arr) { return (arr || []).map((x) => "● " + x).join("\n"); }

  function buildSections(p, t, langOverride) {
    const sec  = t?.templates?.doc?.sec || {};
    const subPrep = t?.templates?.doc?.sub_prep  || "a. Surface preparation:";
    const subApply= t?.templates?.doc?.sub_apply || "b. Application:";
    if (!p) return [];

    const lang = (langOverride || (typeof document !== "undefined" && document.documentElement.lang) || "en").toLowerCase();
    // Localised overrides for the current language (en/zh/ja/vi/ms).
    // English stays on the base product (products.js is the EN source of truth).
    const loc = (window.TS_PRODUCTS_I18N && window.TS_PRODUCTS_I18N[lang] && window.TS_PRODUCTS_I18N[lang][p.id]) || null;
    // Vietnamese has an additional legacy bag (TS_PRODUCTS_VI) carried over
    // from the source PDF — keep using it as a fallback.
    const viLegacy = lang === "vi" ? ((window.TS_PRODUCTS_VI || {})[p.id] || null) : null;
    // Auto-translation cache — used for products without hand-written i18n.
    const auto = (window.TsAutoTranslate && window.TsAutoTranslate.get) ? window.TsAutoTranslate.get(p.id, lang) : null;
    const pick = (key) => {
      if (loc && loc[key] != null && !(Array.isArray(loc[key]) && !loc[key].length)) return loc[key];
      if (viLegacy && viLegacy[key] != null && !(Array.isArray(viLegacy[key]) && !viLegacy[key].length)) return viLegacy[key];
      if (auto && auto[key] != null && !(Array.isArray(auto[key]) && !auto[key].length)) return auto[key];
      return p[key];
    };

    const sections = [];
    let n = 1;
    const add = (id, title, body) => {
      if (body == null || body === "" || (Array.isArray(body) && !body.length)) return;
      sections.push({ id, n: String(n++), title, body: typeof body === "string" ? body : bulletJoin(body) });
    };

    add("desc",  sec.desc  || "Description",            pick("description"));
    add("feat",  sec.feat  || "Features & Benefits",    pick("features"));
    add("app",   sec.app   || "Recommended Applications", pick("applications"));
    add("spec",  sec.spec  || "Technical Specifications",
      (pick("specs") || []).map((s) => s.label ? `● ${s.label}: ${s.value}` : `● ${s}`).join("\n"));

    const prep  = pick("steps_prep")  || [];
    const apply = pick("steps_apply") || [];
    if (prep.length || apply.length) {
      const lines = [];
      if (prep.length)  { lines.push(subPrep);  prep.forEach((x) => lines.push("● " + x)); }
      if (apply.length) { lines.push(subApply); apply.forEach((x) => lines.push("● " + x)); }
      add("proc", sec.proc || "Application Procedure", lines.join("\n"));
    }

    add("pack",  sec.pack  || "Packaging",  pick("packaging") || pick("volume"));
    add("cov",   sec.cov   || "Coverage",   pick("coverage"));
    add("clean", sec.clean || "Cleaning",   pick("cleaning"));
    add("note",  sec.note  || "Notes & Safety", pick("notes"));

    return sections;
  }

  function buildProductTitle(p, fields, lang) {
    const L = (lang || "en").toLowerCase();
    const loc = (window.TS_PRODUCTS_I18N && window.TS_PRODUCTS_I18N[L] && window.TS_PRODUCTS_I18N[L][fields.product_code]) || null;
    const viLegacy = L === "vi" ? ((window.TS_PRODUCTS_VI || {})[fields.product_code] || null) : null;
    const auto = (window.TsAutoTranslate && window.TsAutoTranslate.get) ? window.TsAutoTranslate.get(fields.product_code, L) : null;
    const localisedName = (loc && loc.name) || (viLegacy && viLegacy.name) || (auto && auto.name) || null;
    const name = localisedName || fields.product_name || p?.name || "";
    return `Touchstone ${fields.product_code} ${name}`.trim();
  }

  /* ───────────────────────── PREVIEW ─────────────────────────
     Pagination — splits sections across A4 pages.

     We use real DOM measurement: render every section once into a hidden
     "probe" .tdsc, measure each section's offsetHeight, then greedily pack
     them into pages of available height. This handles CJK / VI line wraps
     correctly where the old character-count heuristic guessed wrong.

     The character-count heuristic below is kept only as a synchronous
     fallback (used by the static HTML exporter where there is no DOM yet). */
  const PAGE_BUDGET_FIRST = 1750;
  const PAGE_BUDGET       = 2400;
  const A4_PAGE_HEIGHT_PX = 1123;  /* 794px width × √2 = 1123px ≈ A4 @ 96dpi */

  function weighSec(s) {
    return (s.body || "").length + (s.title || "").length + 90;
  }
  function paginate(sections) {
    const pages = [];
    let cur = [], curW = 0, first = true;
    for (const s of sections) {
      const cap = first ? PAGE_BUDGET_FIRST : PAGE_BUDGET;
      if (cur.length && curW + weighSec(s) > cap) {
        pages.push({ sections: cur, first });
        cur = []; curW = 0; first = false;
      }
      cur.push(s);
      curW += weighSec(s);
    }
    if (cur.length) pages.push({ sections: cur, first });
    if (!pages.length) pages.push({ sections: [], first: true });
    return pages;
  }

  /* Real height-based pagination. Inputs:
       secHeights[i]  measured offsetHeight of sections[i]
       caps.first     available body height on page 1 (header + title + footer reserved)
       caps.rest      available body height on later pages (header + footer reserved)
       gap            gap between sections in the body                                 */
  function paginateByHeight(sections, secHeights, caps, gap) {
    const out = [];
    let cur = [], curH = 0;
    sections.forEach((s, i) => {
      const isPage1 = out.length === 0;
      const cap = isPage1 ? caps.first : caps.rest;
      const addH = (cur.length ? gap : 0) + (secHeights[i] || 0);
      // If a single section overflows the page on its own, give it its own
      // page anyway — splitting mid-section is worse than overflowing.
      if (cur.length && curH + addH > cap) {
        out.push({ sections: cur, first: out.length === 0 });
        cur = []; curH = 0;
      }
      cur.push(s);
      curH += addH || (secHeights[i] || 0);
    });
    if (cur.length) out.push({ sections: cur, first: out.length === 0 });
    if (!out.length) out.push({ sections: [], first: true });
    return out;
  }

  function ParsedBody({ body }) {
    const blocks = parseBody(body);
    return (
      <>
        {blocks.map((b, i) => {
          if (b.kind === "list") return (
            <ul className="tdsc__list" key={i}>
              {b.items.map((it, j) => <li key={j}>{it}</li>)}
            </ul>
          );
          if (b.kind === "sub")  return <h3 className="tdsc__sec-sub" key={i}>{b.text}</h3>;
          return <p className="tdsc__sec-para" key={i}>{b.text}</p>;
        })}
      </>
    );
  }

  function TdsClassicPreview({ p, fields, sections, lang }) {
    const i18n = window.TS_I18N?.[lang] || window.TS_I18N?.en || {};
    const addr = window.TS_TDS_ADDR?.[lang] || window.TS_TDS_ADDR?.en;
    const productTitle = buildProductTitle(p, fields, lang);
    const loc = (window.TS_PRODUCTS_I18N && window.TS_PRODUCTS_I18N[lang] && window.TS_PRODUCTS_I18N[lang][fields.product_code]) || null;
    const viLegacy = lang === "vi" ? ((window.TS_PRODUCTS_VI || {})[fields.product_code] || null) : null;
    const auto = (window.TsAutoTranslate && window.TsAutoTranslate.get) ? window.TsAutoTranslate.get(fields.product_code, lang) : null;
    const productSub = (loc && loc.subheadline) || (viLegacy && viLegacy.subtitle) || (auto && auto.subheadline) ||
                       fields.subtitle || p?.subheadline || "";
    const productName = (loc && loc.name) || (viLegacy && viLegacy.name) || (auto && auto.name) ||
                        fields.product_name || p?.name || "";

    // ── Measurement-driven pagination ─────────────────────────────────
    const probeRef = tdsUR(null);
    const [pages, setPages] = tdsUS(() => paginate(sections));

    tdsUE(() => {
      const probe = probeRef.current;
      if (!probe) return;

      // Measure header/title/footer to compute available body height per page
      const headEl  = probe.querySelector(".tdsc__head");
      const titleEl = probe.querySelector(".tdsc__title");
      const footEl  = probe.querySelector(".tdsc__foot");

      // Reserved space includes the element's own height + the gap to
      // the next region (.tdsc has 36px top + 28px bottom padding;
      // .tdsc__head has margin-bottom: 22px; .tdsc__title has margin-bottom: 20px;
      // .tdsc__foot has margin-top: 28px; and the bottom row carries
      // copyright + page indicator at ~24px.)
      const PADDING_TOP    = 36;
      const PADDING_BOTTOM = 28;
      const HEAD_GAP       = 22;
      const TITLE_GAP      = 20;
      const FOOT_GAP       = 28;
      const BOTTOM_ROW     = 24;     // copyright + page number row
      const SAFETY         = 16;     // px buffer to avoid edge clipping
      const BODY_SEC_GAP   = 18;

      const headH  = headEl  ? headEl.offsetHeight  + HEAD_GAP  : 110;
      const titleH = titleEl ? titleEl.offsetHeight + TITLE_GAP : 80;
      const footH  = footEl  ? footEl.offsetHeight  + FOOT_GAP  + BOTTOM_ROW : 110;

      const reservedBase = PADDING_TOP + PADDING_BOTTOM + headH + footH + SAFETY;
      const caps = {
        first: Math.max(0, A4_PAGE_HEIGHT_PX - reservedBase - titleH),
        rest:  Math.max(0, A4_PAGE_HEIGHT_PX - reservedBase),
      };

      const secEls = probe.querySelectorAll("[data-tdsc-sec]");
      const heights = Array.from(secEls).map((el) => el.offsetHeight);

      setPages(paginateByHeight(sections, heights, caps, BODY_SEC_GAP));
    }, [sections, lang, productName, productSub, fields.product_code]);

    // Stable JSX for a single .tdsc page (used by both probe and real pages)
    const renderHead = () => (
      <header className="tdsc__head">
        <div className="tdsc__head-brand">
          <img src="assets/logo-mark-transparent.png" alt="" className="tdsc__head-logo" />
          <div>
            <div className="tdsc__head-name">TOUCHSTONE</div>
            <div className="tdsc__head-sub">{addr.descriptor}</div>
          </div>
        </div>
        <ul className="tdsc__head-bullets">
          {(addr.bullets || []).map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      </header>
    );

    const renderTitle = () => (
      <section className="tdsc__title">
        <div className="tdsc__title-codeline">
          <span className="tdsc__title-brand">Touchstone</span>{" "}
          <span className="tdsc__title-code">{fields.product_code}</span>
        </div>
        <h1 className="tdsc__title-h1">
          <span className="tdsc__title-name">{productName}</span>
        </h1>
        {productSub && <div className="tdsc__title-sub">{productSub}</div>}
      </section>
    );

    const renderFoot = () => (
      <footer className="tdsc__foot">
        <div className="tdsc__foot-brand">TOUCHSTONE</div>
        <div className="tdsc__foot-lines">
          <div><b>{addr.addressLabel}</b> {addr.address}</div>
          <div><b>{addr.telLabel}</b> {addr.tel}</div>
          <div><b>{addr.webLabel}</b> <span className="tdsc__foot-web">{addr.web}</span></div>
        </div>
      </footer>
    );

    const renderSection = (s, attrs = {}) => (
      <section className="tdsc__sec" key={s.id} {...attrs}>
        <h2 className="tdsc__sec-h">
          <span className="tdsc__sec-n">{s.n}.</span>
          <span className="tdsc__sec-t">{s.title}</span>
        </h2>
        <div className="tdsc__sec-body">
          <ParsedBody body={s.body} />
        </div>
      </section>
    );

    const year = new Date().getFullYear();
    const rights = (i18n.templates && i18n.templates.doc && i18n.templates.doc.rights) || "All rights reserved.";
    const copyright = `© ${year} Touchstone Paint Group Ltd. ${rights}`;

    return (
      <div className="tds-doc tdsc-doc">
        {/* Hidden measurement probe — renders every section flat so we can
            read real DOM heights. Same width + styling as real pages. */}
        <div className="tdsc-probe-wrap" aria-hidden="true">
          <article ref={probeRef} className="tdsc tdsc--probe">
            {renderHead()}
            {renderTitle()}
            <main className="tdsc__body">
              {sections.map((s) => renderSection(s, { "data-tdsc-sec": "" }))}
            </main>
            {renderFoot()}
          </article>
        </div>

        {/* Real visible pages, packed by measured heights */}
        {pages.map((pg, idx) => (
          <article className="tp tp--a4 tdsc" key={idx}>
            {renderHead()}
            {pg.first && renderTitle()}
            <main className="tdsc__body">
              {pg.sections.map((s) => renderSection(s))}
            </main>
            {renderFoot()}
            <div className="tdsc__copyright">{copyright}</div>
            <div className="tdsc__pn">
              <span className="tdsc__pn-code">{fields.product_code}</span>
              <span className="tdsc__pn-sep">·</span>
              <span className="tdsc__pn-page">{addr.pageOf(idx + 1, pages.length)}</span>
            </div>
          </article>
        ))}
      </div>
    );
  }

  /* ───────────────────────── EDITOR ───────────────────────── */
  function TdsSectionsEditor({ sections, setSections, t, lang, onResetFromProduct }) {
    const tt = t?.templates || {};
    const update = (i, key, val) => {
      const next = sections.slice();
      next[i] = { ...next[i], [key]: val };
      setSections(next);
    };
    const renumber = (arr) => arr.map((s, k) => ({ ...s, n: String(k + 1) }));
    const remove = (i) => setSections(renumber(sections.filter((_, j) => j !== i)));
    const add = () => setSections(renumber([...sections, { id: "custom-" + Date.now(), n: String(sections.length + 1), title: "—", body: "" }]));
    const move = (i, dir) => {
      const j = i + dir;
      if (j < 0 || j >= sections.length) return;
      const next = sections.slice();
      [next[i], next[j]] = [next[j], next[i]];
      setSections(renumber(next));
    };

    const labels = {
      en: { sections: "Document sections", add: "+ Add section", reset: "Reset from product", hint: "One bullet per line — start with ●, •, * or –. Sub-headings: a. Surface preparation:" },
      zh: { sections: "文件章節", add: "＋新增章節", reset: "依產品重設", hint: "每行一條,以 ● / • / – 開頭視為項目;字尾為「:」的小標題自動辨識。" },
      ja: { sections: "セクション", add: "＋追加", reset: "製品から再生成", hint: "1 行 1 項目。● / • / – で箇条書き。末尾「:」で見出し。" },
      vi: { sections: "Các phần của tài liệu", add: "+ Thêm phần", reset: "Tải lại từ sản phẩm", hint: "Mỗi dòng một mục — bắt đầu bằng ●, •, * hoặc –. Tiêu đề phụ: a. Chuẩn bị bề mặt:" },
      ms: { sections: "Bahagian dokumen", add: "+ Tambah bahagian", reset: "Set semula daripada produk", hint: "Satu butir setiap baris — mula dengan ●, •, * atau –. Sub-tajuk: a. Penyediaan permukaan:" },
    }[lang] || { sections: "Sections", add: "+ Add", reset: "Reset", hint: "" };

    return (
      <div className="tdsc-edit">
        <div className="tdsc-edit__head">
          <span className="ts-eyebrow">{labels.sections}</span>
          <div className="tdsc-edit__head-actions">
            <button className="ts-btn ts-btn--ghost-sm" onClick={onResetFromProduct}>{labels.reset}</button>
            <button className="ts-btn ts-btn--gold-sm"  onClick={add}>{labels.add}</button>
          </div>
        </div>
        <div className="tdsc-edit__hint">{labels.hint}</div>
        <div className="tdsc-edit__list">
          {sections.map((s, i) => (
            <div className="tdsc-edit__sec" key={s.id}>
              <div className="tdsc-edit__sec-h">
                <span className="tdsc-edit__sec-n">{s.n}</span>
                <input className="ts-input tdsc-edit__title" value={s.title}
                       onChange={(e) => update(i, "title", e.target.value)} />
                <div className="tdsc-edit__sec-actions">
                  <button className="tdsc-edit__icon" title="Move up"   onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
                  <button className="tdsc-edit__icon" title="Move down" onClick={() => move(i, +1)} disabled={i === sections.length - 1}>↓</button>
                  <button className="tdsc-edit__icon tdsc-edit__icon--rm" title="Remove" onClick={() => remove(i)}>✕</button>
                </div>
              </div>
              <textarea
                className="ts-input tdsc-edit__body"
                rows={Math.max(3, Math.min(12, (s.body || "").split("\n").length))}
                value={s.body}
                onChange={(e) => update(i, "body", e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Localised product name + subtitle exactly as the preview shows them.
  function titleParts(p, fields, lang) {
    const L = (lang || "en").toLowerCase();
    const loc = (window.TS_PRODUCTS_I18N && window.TS_PRODUCTS_I18N[L] && window.TS_PRODUCTS_I18N[L][fields.product_code]) || null;
    const viLegacy = L === "vi" ? ((window.TS_PRODUCTS_VI || {})[fields.product_code] || null) : null;
    const auto = (window.TsAutoTranslate && window.TsAutoTranslate.get) ? window.TsAutoTranslate.get(fields.product_code, L) : null;
    const sub = (loc && loc.subheadline) || (viLegacy && viLegacy.subtitle) || (auto && auto.subheadline) || fields.subtitle || (p && p.subheadline) || "";
    const name = (loc && loc.name) || (viLegacy && viLegacy.name) || (auto && auto.name) || fields.product_name || (p && p.name) || "";
    return { name, sub };
  }

  /* ───────────────────────── export ───────────────────────── */
  window.TdsClassic = {
    parseBody, buildSections, buildProductTitle, titleParts,
    paginate, paginateByHeight,
    TdsClassicPreview, TdsSectionsEditor,
    PAGE_BUDGET_FIRST, PAGE_BUDGET, A4_PAGE_HEIGHT_PX,
  };
})();
