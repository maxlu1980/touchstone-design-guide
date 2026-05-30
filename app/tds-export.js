/* Touchstone Design Guide — TDS export + auto-pagination.
   Exposes window.TdsExport with:
     paginate(p, f)            → array of {sections, isFirst} pages
     downloadTDS(fmt, fields)  → real PDF (print window) or real Word .doc
     downloadGeneric(fmt, fields, kind) → fallback downloads for other templates
*/
(function () {
  // ─────────────────────────── helpers ───────────────────────────
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const bulletWeight = (arr) => (arr || []).reduce((s, x) => s + (x || "").length + 24, 60);
  const tableWeight  = (arr) => (arr || []).reduce((s, x) => s + (x.label || "").length + (x.value || "").length + 36, 80);

  function buildSections(p, f, d) {
    const sec = (d && d.sec) || {};
    const description = p.description || f.body || "";
    const out = [];
    out.push({ n: "01", title: sec.desc || "Description",
      w: description.length + 60, kind: "para", body: description });
    out.push({ n: "02", title: sec.feat || "Features & Benefits",
      w: bulletWeight(p.features), kind: "list", body: p.features || [] });
    out.push({ n: "03", title: sec.app || "Recommended Applications",
      w: bulletWeight(p.applications), kind: "list", body: p.applications || [] });
    out.push({ n: "04", title: sec.spec || "Technical Specifications",
      w: tableWeight(p.specs), kind: "table", body: p.specs || [] });
    out.push({ n: "05", title: sec.proc || "Application Procedure",
      w: bulletWeight(p.steps_prep) + bulletWeight(p.steps_apply) + 40,
      kind: "procedure",
      body: { prep: p.steps_prep || [], apply: p.steps_apply || [],
              prepLabel: (d && d.sub_prep) || "a. Surface preparation",
              applyLabel: (d && d.sub_apply) || "b. Application" } });
    out.push({ n: "06", title: sec.pack || "Packaging",
      w: (p.packaging || f.volume || "").length + 40,
      kind: "para", body: p.packaging || f.volume || "" });
    out.push({ n: "07", title: sec.cov || "Coverage",
      w: (p.coverage || "Per system specification").length + 40,
      kind: "para", body: p.coverage || "Per system specification" });
    out.push({ n: "08", title: sec.clean || "Cleaning",
      w: (p.cleaning || "Clean tools immediately after use.").length + 40,
      kind: "para", body: p.cleaning || "Clean tools immediately after use." });
    out.push({ n: "09", title: sec.note || "Notes & Safety",
      w: bulletWeight(p.notes), kind: "list", body: p.notes || [] });
    return out;
  }

  // Distribute sections across pages.  Heuristic char-budget approximates real
  // height in 2-column A4 layout.
  function paginate(p, f, d) {
    const all = buildSections(p, f, d);
    const PAGE_FIRST = 1750; // first page is shorter — title block consumes space
    const PAGE_REST  = 2400; // remaining pages full body
    const pages = [];
    let cur = [], curW = 0, isFirst = true;
    for (const s of all) {
      const cap = isFirst ? PAGE_FIRST : PAGE_REST;
      if (cur.length > 0 && curW + s.w > cap) {
        pages.push({ sections: cur, isFirst });
        cur = []; curW = 0; isFirst = false;
      }
      cur.push(s); curW += s.w;
    }
    if (cur.length) pages.push({ sections: cur, isFirst });
    if (!pages.length) pages.push({ sections: [], isFirst: true });
    return pages;
  }

  // ─────────────────── inline-styled HTML (for export) ───────────────────
  // We render an inline-styled HTML mirror of the React preview so it is
  // bulletproof in Word and in a print-only popup.

  const SX = {
    sheet:   "background:#faf8f2;color:#000000;font-family:'Helvetica Neue',Arial,sans-serif;",
    page:    "background:#faf8f2;width:794px;min-height:1123px;margin:0 auto 12px;display:flex;flex-direction:column;box-shadow:0 6px 28px rgba(26,14,0,0.12);page-break-after:always;",
    band:    "display:flex;align-items:center;justify-content:space-between;padding:18px 36px;background:#000000;color:#fdecae;border-bottom:4px solid #ecb000;",
    brand:   "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:18px;letter-spacing:0.04em;color:#ecb000;",
    brandS:  "font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:#fdecae;margin-top:2px;",
    bandTag: "font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:#ecb000;",
    bandDoc: "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:13px;letter-spacing:0.06em;color:#faf8f2;",
    title:   "padding:24px 36px 16px;border-bottom:1px solid #e5e5e0;",
    code:    "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:14px;letter-spacing:0.18em;color:#a67b00;text-transform:uppercase;",
    rule:    "width:56px;height:3px;background:#ecb000;border:0;margin:8px 0 12px;",
    h1:      "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:30px;line-height:1.05;margin:0;color:#000000;",
    h1em:    "display:block;font-style:italic;font-weight:400;color:#3a2510;margin-top:4px;",
    lede:    "margin:12px 0 10px;max-width:680px;line-height:1.55;color:#3a2510;font-size:13px;",
    chips:   "display:flex;gap:6px;flex-wrap:wrap;",
    chip:    "background:#ecb000;color:#000000;padding:4px 10px;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;font-weight:700;",
    chipG:   "background:transparent;color:#3a2510;border:1px solid #d1cfc7;padding:4px 10px;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;",
    body:    "padding:18px 36px 24px;columns:2;column-gap:24px;flex:1;",
    sec:     "break-inside:avoid;-webkit-column-break-inside:avoid;page-break-inside:avoid;margin-bottom:14px;display:block;",
    secH:    "display:flex;align-items:center;gap:10px;margin-bottom:8px;",
    secN:    "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:11px;color:#a67b00;letter-spacing:0.1em;",
    secT:    "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#000000;",
    secR:    "flex:1;height:1px;background:#ecb000;border:0;",
    secBody: "font-size:12px;line-height:1.55;color:#3a2510;",
    li:      "padding-left:14px;position:relative;list-style:none;margin:0 0 4px;",
    bullet:  "position:absolute;left:0;top:6px;width:5px;height:5px;background:#ecb000;",
    tbl:     "width:100%;border-collapse:collapse;font-size:11.5px;",
    tr:      "border-bottom:1px solid #e5e5e0;",
    trA:     "background:#fdecae;",
    tdL:     "padding:5px 8px;vertical-align:top;color:#3a2510;width:44%;",
    tdR:     "padding:5px 8px;vertical-align:top;color:#000000;font-weight:500;text-align:right;font-family:'SF Mono',Consolas,monospace;",
    sub:     "font-weight:700;color:#000000;margin:6px 0 4px;font-size:11.5px;letter-spacing:0.04em;",
    foot:    "margin-top:auto;background:#000000;color:#fdecae;padding:14px 36px;",
    footR:   "display:flex;gap:18px;flex-wrap:wrap;font-size:10px;letter-spacing:0.1em;text-transform:uppercase;",
    footB:   "color:#ecb000;margin-right:6px;letter-spacing:0.16em;font-weight:700;",
    footA:   "margin-top:8px;font-size:9.5px;color:#fdecae;opacity:0.8;",
    footPN:  "color:#ecb000;font-weight:700;font-family:Georgia,'Times New Roman',serif;letter-spacing:0.12em;",
  };

  function renderSection(s) {
    let bodyHtml = "";
    if (s.kind === "para") {
      bodyHtml = `<div style="${SX.secBody}">${esc(s.body)}</div>`;
    } else if (s.kind === "list") {
      bodyHtml = `<ul style="margin:0;padding:0;${SX.secBody}">${
        s.body.map((x) =>
          `<li style="${SX.li}"><span style="${SX.bullet}"></span>${esc(x)}</li>`
        ).join("")
      }</ul>`;
    } else if (s.kind === "table") {
      bodyHtml = `<table style="${SX.tbl}"><tbody>${
        s.body.map((x, i) =>
          `<tr style="${SX.tr}${i % 2 === 0 ? SX.trA : ""}"><td style="${SX.tdL}">${esc(x.label)}</td><td style="${SX.tdR}">${esc(x.value)}</td></tr>`
        ).join("")
      }</tbody></table>`;
    } else if (s.kind === "procedure") {
      const prep = s.body.prep, apply = s.body.apply;
      const list = (arr) => `<ul style="margin:0 0 6px;padding:0;${SX.secBody}">${arr.map((x) =>
        `<li style="${SX.li}"><span style="${SX.bullet}"></span>${esc(x)}</li>`).join("")}</ul>`;
      bodyHtml =
        (prep.length ? `<div style="${SX.sub}">${esc(s.body.prepLabel || "a. Surface preparation")}</div>${list(prep)}` : "") +
        (apply.length ? `<div style="${SX.sub}">${esc(s.body.applyLabel || "b. Application")}</div>${list(apply)}` : "");
    }
    return `<section style="${SX.sec}">
      <header style="${SX.secH}">
        <span style="${SX.secN}">${esc(s.n)}</span>
        <span style="${SX.secT}">${esc(s.title)}</span>
        <hr style="${SX.secR}" />
      </header>${bodyHtml}
    </section>`;
  }

  function renderBand(family, d) {
    return `<header style="${SX.band}">
      <div style="display:flex;align-items:center;gap:14px;">
        <div style="${SX.brand}">TOUCHSTONE</div>
        <div>
          <div style="${SX.brandS}">${esc((d && d.manufacturer) || "Professional Building Material Manufacturer")}</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
        <span style="${SX.bandTag}">${esc(family)}</span>
        <span style="${SX.bandDoc}">${esc((d && d.tds) || "TECHNICAL DATA SHEET")}</span>
      </div>
    </header>`;
  }

  function renderTitle(p, f, family) {
    return `<section style="${SX.title}">
      <div style="${SX.code}">${esc(f.product_code)}</div>
      <hr style="${SX.rule}" />
      <h1 style="${SX.h1}">${esc(p.headline || f.title || "")}${
        p.subheadline || f.subtitle
          ? `<em style="${SX.h1em}">${esc(p.subheadline || f.subtitle)}</em>`
          : ""
      }</h1>
      <p style="${SX.lede}">${esc(p.description || f.body || "")}</p>
      <div style="${SX.chips}">
        <span style="${SX.chip}">${esc(family)}</span>
        ${p.category ? `<span style="${SX.chipG}">${esc(p.category)}</span>` : ""}
        ${p.volume   ? `<span style="${SX.chipG}">${esc(p.volume)}</span>` : ""}
      </div>
    </section>`;
  }

  function renderFooter(f, pageIdx, pageTotal, d, lang) {
    return `<footer style="${SX.foot}">
      <div style="${SX.footR}">
        <span><b style="${SX.footB}">${esc((d && d.batch) || "BATCH")}</b>${esc(f.batch || "")}</span>
        <span><b style="${SX.footB}">${esc((d && d.date) || "DATE")}</b>${esc(f.date || "")}</span>
        <span><b style="${SX.footB}">${esc((d && d.author) || "AUTHOR")}</b>${esc(f.author || "")}</span>
        <span><b style="${SX.footB}">${esc((d && d.doc) || "DOC")}</b>TDS-${esc(f.product_code)}-${(lang || "en").toUpperCase()}</span>
        <span style="margin-left:auto;${SX.footPN}">${esc((d && d.page) || "PAGE")} ${pageIdx} / ${pageTotal}</span>
      </div>
      <div style="${SX.footA}">
        Taiwan HQ: No.18, Ln. 949, Datong Rd., Gueishan Dist., Taoyuan City 33348, Taiwan · TEL +886-3-3491199 · www.touchstonepaintgroup.com
      </div>
      <div style="${SX.footA};display:flex;justify-content:space-between;">
        <span>© ${new Date().getFullYear()} Touchstone Paint Group Ltd. ${esc((d && d.rights) || "All rights reserved.")}</span>
      </div>
    </footer>`;
  }

  function renderTDSHTML(fields, sectionsOverride, langOverride) {
    const p = window.TS_PRODUCT_BY_ID?.[fields.product_code] || {};
    const lang = (langOverride || (typeof document !== "undefined" && document.documentElement.lang) || "en");
    const i18n = window.TS_I18N?.[lang] || window.TS_I18N?.en || {};
    const addr = window.TS_TDS_ADDR?.[lang] || window.TS_TDS_ADDR?.en || window.TS_TDS_ADDR.en;
    const sections = (sectionsOverride && sectionsOverride.length)
      ? sectionsOverride
      : (window.TdsClassic ? window.TdsClassic.buildSections(p, i18n, lang) : []);
    const pages = (window.TdsClassic && window.TdsClassic.paginate)
      ? window.TdsClassic.paginate(sections)
      : [{ sections, first: true }];
    return renderClassicHTML({ p, fields, pages, addr, lang });
  }

  // ── inline-styled classic TDS HTML (for PDF print + DOC export) ──
  const CX = {
    page:   "background:#faf8f2;color:#000000;font-family:'Helvetica Neue',Arial,sans-serif;width:794px;min-height:1123px;margin:0 auto 12px;padding:36px 54px 28px;display:flex;flex-direction:column;box-shadow:0 6px 28px rgba(26,14,0,0.12);page-break-after:always;position:relative;",
    head:   "display:flex;align-items:flex-start;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid #e5e5e0;margin-bottom:22px;gap:24px;",
    brand:  "display:flex;align-items:center;gap:12px;flex-shrink:0;",
    logo:   "height:44px;width:auto;",
    bname:  "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:24px;letter-spacing:0.04em;color:#000000;line-height:1;",
    bsub:   "font-size:10.5px;letter-spacing:0.08em;text-transform:uppercase;color:#3a2510;margin-top:3px;font-weight:500;",
    bulOL:  "list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;column-gap:22px;row-gap:3px;font-size:11px;color:#3e2d01;align-self:center;",
    bulLi:  "padding-left:13px;position:relative;line-height:1.45;",
    bulDot: "position:absolute;left:0;top:6px;width:5px;height:5px;background:#ecb000;border-radius:50%;",
    title:  "padding-bottom:18px;margin-bottom:20px;border-bottom:3px solid #ecb000;",
    h1:     "margin:0;font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:28px;line-height:1.18;color:#000000;",
    h1cdLine: "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:28px;line-height:1.18;color:#000000;letter-spacing:-0.005em;",
    h1Name:   "margin:6px 0 0;font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:24px;line-height:1.25;color:#000000;letter-spacing:-0.005em;",
    h1br:   "color:#3a2510;font-weight:400;",
    h1cd:   "color:#b47c01;font-weight:700;",
    h1nm:   "color:#000000;",
    tsub:   "margin-top:8px;font-family:Georgia,'Times New Roman',serif;font-style:italic;color:#3a2510;font-size:17px;",
    body:   "flex:1;display:flex;flex-direction:column;gap:18px;",
    sec:    "break-inside:avoid;page-break-inside:avoid;",
    secH:   "margin:0 0 10px;display:flex;align-items:baseline;gap:8px;font-weight:700;font-size:16px;color:#000000;",
    secN:   "color:#b47c01;font-family:Georgia,'Times New Roman',serif;font-size:15px;",
    secBody:"font-size:13px;line-height:1.6;color:#3e2d01;",
    para:   "margin:0 0 8px;",
    sub:    "margin:10px 0 6px;font-size:13px;font-weight:700;color:#000000;",
    list:   "list-style:none;padding:0;margin:0 0 4px;",
    li:     "padding-left:16px;position:relative;line-height:1.55;",
    dot:    "position:absolute;left:0;top:7px;width:6px;height:6px;background:#ecb000;border-radius:50%;",
    foot:   "margin-top:28px;padding-top:14px;border-top:1px solid #e5e5e0;display:flex;gap:22px;align-items:flex-start;",
    fbrand: "font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:14px;letter-spacing:0.06em;color:#000000;flex-shrink:0;padding-right:22px;border-right:1px solid #e5e5e0;",
    flines: "font-size:10.5px;color:#3a2510;line-height:1.55;flex:1;",
    fb:     "color:#000000;font-weight:600;margin-right:4px;",
    fweb:   "color:#b47c01;",
    pn:     "position:absolute;right:54px;bottom:8px;display:inline-flex;align-items:baseline;gap:8px;font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:#b47c01;font-weight:700;",
    pnCode: "color:#000000;font-weight:700;letter-spacing:0.08em;",
    pnSep:  "color:#9a9a93;font-weight:400;",
    pnPage: "color:#b47c01;",
    cr:     "position:absolute;left:54px;bottom:8px;font-size:9.5px;letter-spacing:0.08em;color:#3a2510;font-weight:500;white-space:nowrap;",
  };

  function bulletList(items) {
    return `<ul style="${CX.list}">${items.map((it) =>
      `<li style="${CX.li}"><span style="${CX.dot}"></span>${esc(it)}</li>`
    ).join("")}</ul>`;
  }

  function renderSectionInline(s) {
    if (!window.TdsClassic) return "";
    const blocks = window.TdsClassic.parseBody(s.body);
    return blocks.map((b) => {
      if (b.kind === "list") return bulletList(b.items);
      if (b.kind === "sub")  return `<h3 style="${CX.sub}">${esc(b.text)}</h3>`;
      return `<p style="${CX.para}">${esc(b.text)}</p>`;
    }).join("");
  }

  function renderClassicHTML({ p, fields, pages, addr, lang }) {
    const _L = (lang || "en").toLowerCase();
    const _loc = (window.TS_PRODUCTS_I18N && window.TS_PRODUCTS_I18N[_L] && window.TS_PRODUCTS_I18N[_L][fields.product_code]) || null;
    const _viLegacy = _L === "vi" ? ((window.TS_PRODUCTS_VI || {})[fields.product_code] || null) : null;
    const productNameDisplay = (((_loc && _loc.name) || (_viLegacy && _viLegacy.name) || fields.product_name || p.name || "")).replace(/\n/g, " ").replace(/\s+/g, " ").trim();
    const productSub = ((_loc && _loc.subheadline) || (_viLegacy && _viLegacy.subtitle) || fields.subtitle || p.subheadline || "");
    const headBullets = (addr.bullets || []).map((b) =>
      `<li style="${CX.bulLi}"><span style="${CX.bulDot}"></span>${esc(b)}</li>`
    ).join("");
    const logoUrl = (typeof location !== "undefined" ? location.origin + location.pathname.replace(/[^/]*$/, "") : "") + "assets/logo-mark-transparent.png";

    const pagesHtml = pages.map((pg, i) => `
      <section style="${CX.page}">
        <header style="${CX.head}">
          <div style="${CX.brand}">
            <img src="${esc(logoUrl)}" alt="" style="${CX.logo}" />
            <div>
              <div style="${CX.bname}">TOUCHSTONE</div>
              <div style="${CX.bsub}">${esc(addr.descriptor || "")}</div>
            </div>
          </div>
          <ul style="${CX.bulOL}">${headBullets}</ul>
        </header>
        ${pg.first ? `
        <section style="${CX.title}">
          <div style="${CX.h1cdLine}">
            <span style="${CX.h1br}">Touchstone</span>
            <span style="${CX.h1cd}">${esc(fields.product_code)}</span>
          </div>
          <h1 style="${CX.h1Name}">
            <span style="${CX.h1nm}">${esc(productNameDisplay)}</span>
          </h1>
          ${productSub ? `<div style="${CX.tsub}">${esc(productSub)}</div>` : ""}
        </section>
        ` : ""}
        <main style="${CX.body}">
          ${pg.sections.map((s) => `
            <section style="${CX.sec}">
              <h2 style="${CX.secH}">
                <span style="${CX.secN}">${esc(s.n)}.</span>
                <span>${esc(s.title)}</span>
              </h2>
              <div style="${CX.secBody}">${renderSectionInline(s)}</div>
            </section>
          `).join("")}
        </main>
        <footer style="${CX.foot}">
          <div style="${CX.fbrand}">TOUCHSTONE</div>
          <div style="${CX.flines}">
            <div><b style="${CX.fb}">${esc(addr.addressLabel || "")}</b> ${esc(addr.address || "")}</div>
            <div><b style="${CX.fb}">${esc(addr.telLabel || "")}</b> ${esc(addr.tel || "")}</div>
            <div><b style="${CX.fb}">${esc(addr.webLabel || "")}</b> <span style="${CX.fweb}">${esc(addr.web || "")}</span></div>
          </div>
        </footer>
        <div style="${CX.pn}">
          <span style="${CX.pnCode}">${esc(fields.product_code)}</span>
          <span style="${CX.pnSep}">·</span>
          <span style="${CX.pnPage}">${esc(addr.pageOf(i + 1, pages.length))}</span>
        </div>
        <div style="${CX.cr}">© ${new Date().getFullYear()} Touchstone Paint Group Ltd. All rights reserved.</div>
      </section>
    `).join("");

    return `<!doctype html>
<html lang="${esc(lang)}">
<head>
  <meta charset="utf-8" />
  <title>Touchstone TDS · ${esc(fields.product_code)}</title>
  <style>
    @page { size: A4; margin: 0; }
    html, body { margin: 0; padding: 0; background: #f3f1ec; }
    * { box-sizing: border-box; }
    @media print {
      body { background: #fff; }
      section[style*="page-break-after"] { box-shadow: none !important; margin: 0 !important; }
    }
  </style>
</head>
<body>
  ${pagesHtml}
</body>
</html>`;
  }

  // ─────────────────────────── downloads ───────────────────────────
  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function downloadTDS(fmt, fields, sections, lang, stem) {
    const html = renderTDSHTML(fields, sections, lang);
    const code = fields.product_code || "product";
    const base = stem || `Touchstone-TDS-${code}`;
    if (fmt === "pdf") {
      // Open a print window; user uses "Save as PDF" in print dialog.
      const w = window.open("", "_blank", "noopener,width=900,height=1100");
      if (!w) {
        // Pop-up blocked (common in sandboxed iframes) → fall back to a
        // self-contained printable HTML that auto-opens the print dialog.
        const printable = html.replace(/<\/body>/i,
          `<script>window.addEventListener("load",function(){setTimeout(function(){try{window.focus();window.print();}catch(e){}},300);});<\/script></body>`);
        triggerBlobDownload(new Blob([printable], { type: "text/html" }),
          `${base}-printable.html`);
        return;
      }
      w.document.open();
      w.document.write(html);
      w.document.write(`<script>window.addEventListener("load",function(){setTimeout(function(){try{window.focus();window.print();}catch(e){}},250);});<\/script>`);
      w.document.close();
      return;
    }
    if (fmt === "doc" || fmt === "docx") {
      // Word-HTML — Word opens .doc files containing HTML when the MIME type
      // is application/msword and the file is wrapped with MSO xmlns headers.
      const wrapped = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>Touchstone TDS ${esc(code)}</title><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml></head><body>${html.replace(/^[\s\S]*<body[^>]*>/, "").replace(/<\/body>[\s\S]*$/, "")}</body></html>`;
      triggerBlobDownload(new Blob(["\ufeff", wrapped], { type: "application/msword" }), `${base}.doc`);
      return;
    }
    if (fmt === "html") {
      triggerBlobDownload(new Blob([html], { type: "text/html" }), `${base}.html`);
      return;
    }
    // any other format → fall back to PDF print
    downloadTDS("pdf", fields);
  }

  function downloadGeneric(fmt, fields, kind, stem) {
    // Capture the on-screen preview HTML for non-TDS templates.
    const root = document.querySelector(".tmpl-canvas");
    const code = fields.product_code || "product";
    const base = stem || `Touchstone-${kind}-${code}`;
    const cssHref = location.origin +
      location.pathname.replace(/[^/]*$/, "") + "app/styles.css";
    if (fmt === "pdf") {
      const w = window.open("", "_blank", "noopener,width=1000,height=1200");
      const inner = root ? root.innerHTML : "";
      const fullHTML = `<!doctype html><html><head><meta charset="utf-8">
        <title>Touchstone · ${esc(kind)}</title>
        <link rel="stylesheet" href="${cssHref}" />
        <style>
          @page { size: A4; margin: 12mm; }
          body { margin: 0; padding: 20px; background: #fff; font-family: 'Helvetica Neue', Arial, sans-serif; }
          .tmpl-canvas { padding: 0; border: 0; min-height: 0; background: transparent; }
          .tp { box-shadow: none !important; max-width: none !important; width: 100% !important; }
        </style>
      </head><body><div class="tmpl-canvas">${inner}</div></body></html>`;
      if (!w) {
        // Pop-up blocked → deliver a printable HTML the user can open and print.
        const printable = fullHTML.replace(/<\/body>/i,
          `<script>window.addEventListener("load",function(){setTimeout(function(){try{window.focus();window.print();}catch(e){}},500);});<\/script></body>`);
        triggerBlobDownload(new Blob([printable], { type: "text/html" }),
          `${base}-printable.html`);
        return;
      }
      w.document.open();
      w.document.write(fullHTML.replace(/<\/body>/i,
        `<script>window.addEventListener("load",function(){setTimeout(function(){try{window.focus();window.print();}catch(e){}},500);});<\/script></body>`));
      w.document.close();
      return;
    }
    if (fmt === "doc" || fmt === "docx") {
      const inner = root ? root.innerHTML : "";
      const wrapped = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>Touchstone · ${esc(kind)}</title></head><body>${inner}</body></html>`;
      triggerBlobDownload(new Blob(["\ufeff", wrapped], { type: "application/msword" }), `${base}.doc`);
      return;
    }
    if (fmt === "html") {
      const inner = root ? root.innerHTML : "";
      const standalone = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${cssHref}"></head><body>${inner}</body></html>`;
      triggerBlobDownload(new Blob([standalone], { type: "text/html" }), `${base}.html`);
      return;
    }
    // Default fall-back to PDF.
    downloadGeneric("pdf", fields, kind);
  }

  window.TdsExport = { paginate, renderTDSHTML, downloadTDS, downloadGeneric };
})();
