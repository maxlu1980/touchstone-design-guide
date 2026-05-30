/* Touchstone Design Guide — Real asset download generator.
   Exposes window.AssetGen.download(name, fmt, opts?) which generates a REAL,
   openable file for the requested format and triggers a browser download.

   Supports: png, jpg, svg, pdf, ai, eps, docx, pptx, indd, html, txt.
   AI & INDD are written as PDF underneath (Illustrator opens PDFs; InDesign
   accepts PDFs via Place). DOCX/PPTX are real OOXML zips. EPS is real
   PostScript. PNG/JPG are canvas-rendered brand cards.

   External dependencies (CDN, loaded lazily on first use):
     • jsPDF  — for pdf / ai / indd
     • JSZip  — for docx / pptx
*/
(function () {
  const GOLD   = "#ECB000";
  const BROWN  = "#3E2D01";
  const BROWN9 = "#000000";
  const PAPER  = "#FAF8F2";
  const GOLD1  = "#FEF3B8";

  // ────────── dynamic CDN loaders ──────────
  const _loaded = {};
  function loadScript(url) {
    if (_loaded[url]) return _loaded[url];
    _loaded[url] = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = url; s.crossOrigin = "anonymous";
      s.onload = () => res();
      s.onerror = () => rej(new Error("Failed to load " + url));
      document.head.appendChild(s);
    });
    return _loaded[url];
  }
  const needJsPDF = () => loadScript("https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js");
  const needJSZip = () => loadScript("https://unpkg.com/jszip@3.10.1/dist/jszip.min.js");

  // ────────── trigger ──────────
  function triggerBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  // ────────── helpers ──────────
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function parseName(name) {
    // "SM-2420-brochure.pdf" → {base:"SM-2420-brochure", code:"SM-2420", label:"Brochure"}
    const base = String(name).replace(/\.[^.]+$/, "");
    const codeMatch = base.match(/^([A-Z]{2,3}-?\d{2,4}[A-Z]*)/);
    const code = codeMatch ? codeMatch[1] : "TOUCHSTONE";
    const rest = base.replace(/^[A-Z]{2,3}-?\d{2,4}[A-Z]*[-_]?/i, "").replace(/[-_]/g, " ").trim();
    const label = rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : "Asset";
    return { base, code, label };
  }

  function loadImage(src) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => res(img);
      img.onerror = () => rej(new Error("img load failed: " + src));
      img.src = src;
    });
  }

  // ────────── canvas-rendered brand card (for PNG / JPG) ──────────
  async function renderBrandCard({ name, family = "", opts = {} }) {
    const W = opts.width  || 1600;
    const H = opts.height || 1200;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const x = c.getContext("2d");

    // paper bg
    x.fillStyle = PAPER; x.fillRect(0, 0, W, H);

    // top brown band
    x.fillStyle = BROWN9; x.fillRect(0, 0, W, 100);
    // gold accent under band
    x.fillStyle = GOLD; x.fillRect(0, 100, W, 8);

    // brand wordmark text in band
    x.fillStyle = GOLD;
    x.font = "700 36px Georgia, 'Times New Roman', serif";
    x.textBaseline = "middle";
    x.fillText("TOUCHSTONE", 64, 50);
    x.fillStyle = "#FDECAE";
    x.font = "500 13px 'Helvetica Neue', Arial, sans-serif";
    x.fillText("PROFESSIONAL BUILDING MATERIAL MANUFACTURER", 290, 56);

    // family eyebrow top-right
    if (family) {
      x.fillStyle = GOLD;
      x.font = "700 12px 'Helvetica Neue', Arial, sans-serif";
      x.textAlign = "right";
      x.fillText(String(family).toUpperCase(), W - 64, 50);
      x.textAlign = "left";
    }

    // try to draw the real logomark
    try {
      const img = await loadImage("assets/logo-mark-transparent.png");
      const targetH = 280;
      const ratio = img.width / img.height;
      const targetW = targetH * ratio;
      x.drawImage(img, (W - targetW) / 2, 200, targetW, targetH);
    } catch (_) {
      // fall back to stylised "ts" glyph
      x.fillStyle = GOLD;
      x.font = "700 360px Georgia, serif";
      x.textAlign = "center";
      x.fillText("ts", W / 2, 480);
      x.textAlign = "left";
    }

    // gold rule
    x.fillStyle = GOLD; x.fillRect(64, 580, 120, 4);

    // asset name (display)
    const { base, code, label } = parseName(name);
    x.fillStyle = BROWN9;
    x.font = "700 56px Georgia, 'Times New Roman', serif";
    x.fillText(code, 64, 660);

    x.fillStyle = BROWN;
    x.font = "400 28px 'Helvetica Neue', Arial, sans-serif";
    x.fillText(label, 64, 710);

    x.fillStyle = "#3a2510";
    x.font = "400 16px 'Helvetica Neue', Arial, sans-serif";
    x.fillText("Touchstone Paint Group Ltd. · Global vision, local presence.", 64, 760);

    // filename mono caption
    x.fillStyle = "#6b5a3a";
    x.font = "400 13px 'SF Mono', Consolas, monospace";
    x.fillText(base, 64, 800);

    // bottom footer band
    x.fillStyle = BROWN9; x.fillRect(0, H - 80, W, 80);
    x.fillStyle = GOLD;
    x.font = "700 11px 'Helvetica Neue', Arial, sans-serif";
    x.fillText("TOUCHSTONE PAINT GROUP LTD.", 64, H - 50);
    x.fillStyle = "#FDECAE";
    x.font = "400 11px 'Helvetica Neue', Arial, sans-serif";
    x.fillText("Taiwan · Hong Kong · Malaysia · Vietnam", 64, H - 30);
    x.fillStyle = GOLD;
    x.textAlign = "right";
    x.fillText("© " + new Date().getFullYear() + " · ALL RIGHTS RESERVED", W - 64, H - 40);
    x.textAlign = "left";

    return c;
  }

  function canvasToBlob(canvas, mime, quality) {
    return new Promise((res) =>
      canvas.toBlob((b) => res(b), mime, quality)
    );
  }

  // ────────── SVG generator ──────────
  function buildSVG({ name, family = "", w = 1600, h = 1200 }) {
    const { base, code, label } = parseName(name);
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <style>
      .paper { fill: ${PAPER}; }
      .brown { fill: ${BROWN9}; }
      .gold  { fill: ${GOLD}; }
      .gold1 { fill: ${GOLD1}; }
      .h1 { font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 56px; fill: ${BROWN9}; }
      .h2 { font-family: 'Helvetica Neue', Arial, sans-serif; font-weight: 400; font-size: 28px; fill: ${BROWN}; }
      .body { font-family: 'Helvetica Neue', Arial, sans-serif; font-weight: 400; font-size: 16px; fill: #3a2510; }
      .mono { font-family: 'SF Mono', Consolas, monospace; font-size: 13px; fill: #6b5a3a; }
      .brand { font-family: Georgia, 'Times New Roman', serif; font-weight: 700; font-size: 36px; fill: ${GOLD}; }
      .brandSub { font-family: 'Helvetica Neue', Arial, sans-serif; font-weight: 500; font-size: 13px; fill: #FDECAE; letter-spacing: 0.08em; }
      .eyebrow { font-family: 'Helvetica Neue', Arial, sans-serif; font-weight: 700; font-size: 12px; fill: ${GOLD}; letter-spacing: 0.18em; }
      .footT { font-family: 'Helvetica Neue', Arial, sans-serif; font-weight: 700; font-size: 11px; fill: ${GOLD}; letter-spacing: 0.14em; }
      .footS { font-family: 'Helvetica Neue', Arial, sans-serif; font-weight: 400; font-size: 11px; fill: #FDECAE; }
    </style>
  </defs>
  <rect class="paper" width="${w}" height="${h}"/>
  <rect class="brown" x="0" y="0" width="${w}" height="100"/>
  <rect class="gold"  x="0" y="100" width="${w}" height="8"/>
  <text class="brand" x="64" y="62">TOUCHSTONE</text>
  <text class="brandSub" x="290" y="60">PROFESSIONAL BUILDING MATERIAL MANUFACTURER</text>
  ${family ? `<text class="eyebrow" x="${w - 64}" y="58" text-anchor="end">${esc(String(family).toUpperCase())}</text>` : ""}

  <!-- monogram -->
  <g transform="translate(${w/2 - 180},220)">
    <text x="0" y="280" font-family="Georgia, serif" font-weight="700" font-size="360" fill="${GOLD}" letter-spacing="-20">ts</text>
  </g>

  <rect class="gold" x="64" y="580" width="120" height="4"/>
  <text class="h1" x="64" y="660">${esc(code)}</text>
  <text class="h2" x="64" y="710">${esc(label)}</text>
  <text class="body" x="64" y="760">Touchstone Paint Group Ltd. · Global vision, local presence.</text>
  <text class="mono" x="64" y="800">${esc(base)}</text>

  <rect class="brown" x="0" y="${h - 80}" width="${w}" height="80"/>
  <text class="footT" x="64" y="${h - 50}">TOUCHSTONE PAINT GROUP LTD.</text>
  <text class="footS" x="64" y="${h - 30}">Taiwan · Hong Kong · Malaysia · Vietnam</text>
  <text class="footT" x="${w - 64}" y="${h - 40}" text-anchor="end">© ${new Date().getFullYear()} · ALL RIGHTS RESERVED</text>
</svg>`;
  }

  // ────────── EPS generator (real Encapsulated PostScript) ──────────
  function buildEPS({ name, family = "" }) {
    const { base, code, label } = parseName(name);
    // PostScript color values are 0–1
    const rgb = (hex) => {
      const n = parseInt(hex.slice(1), 16);
      return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255].map((x) => x.toFixed(3)).join(" ");
    };
    const W = 1600, H = 1200;
    const esc = (s) => String(s).replace(/([\\()])/g, "\\$1");

    return `%!PS-Adobe-3.0 EPSF-3.0
%%Creator: Touchstone Design Guide
%%Title: ${base}
%%CreationDate: ${new Date().toISOString()}
%%BoundingBox: 0 0 ${W} ${H}
%%LanguageLevel: 2
%%Pages: 1
%%EndComments

% — paper background —
${rgb(PAPER)} setrgbcolor
0 0 ${W} ${H} rectfill

% — top brown band —
${rgb(BROWN9)} setrgbcolor
0 ${H - 100} ${W} 100 rectfill

% — gold accent —
${rgb(GOLD)} setrgbcolor
0 ${H - 108} ${W} 8 rectfill

% — brand wordmark —
${rgb(GOLD)} setrgbcolor
/Times-Bold findfont 36 scalefont setfont
64 ${H - 62} moveto (TOUCHSTONE) show

% — descriptor —
0.99 0.93 0.68 setrgbcolor
/Helvetica findfont 13 scalefont setfont
290 ${H - 60} moveto (PROFESSIONAL BUILDING MATERIAL MANUFACTURER) show

% — family eyebrow —
${rgb(GOLD)} setrgbcolor
/Helvetica-Bold findfont 12 scalefont setfont
(${esc(String(family).toUpperCase())}) dup stringwidth pop
${W - 64} exch sub ${H - 58} moveto show

% — central monogram —
${rgb(GOLD)} setrgbcolor
/Times-Bold findfont 360 scalefont setfont
${W / 2 - 180} ${H - 500} moveto (ts) show

% — gold rule —
${rgb(GOLD)} setrgbcolor
64 ${H - 584} 120 4 rectfill

% — code —
${rgb(BROWN9)} setrgbcolor
/Times-Bold findfont 56 scalefont setfont
64 ${H - 660} moveto (${esc(code)}) show

% — label —
${rgb(BROWN)} setrgbcolor
/Helvetica findfont 28 scalefont setfont
64 ${H - 710} moveto (${esc(label)}) show

% — caption —
0.23 0.15 0.06 setrgbcolor
/Helvetica findfont 16 scalefont setfont
64 ${H - 760} moveto (Touchstone Paint Group Ltd. \\267 Global vision, local presence.) show

% — filename mono —
0.42 0.35 0.23 setrgbcolor
/Courier findfont 13 scalefont setfont
64 ${H - 800} moveto (${esc(base)}) show

% — footer band —
${rgb(BROWN9)} setrgbcolor
0 0 ${W} 80 rectfill
${rgb(GOLD)} setrgbcolor
/Helvetica-Bold findfont 11 scalefont setfont
64 50 moveto (TOUCHSTONE PAINT GROUP LTD.) show
0.99 0.93 0.68 setrgbcolor
/Helvetica findfont 11 scalefont setfont
64 30 moveto (Taiwan \\267 Hong Kong \\267 Malaysia \\267 Vietnam) show

${rgb(GOLD)} setrgbcolor
/Helvetica-Bold findfont 11 scalefont setfont
(\\251 ${new Date().getFullYear()} \\267 ALL RIGHTS RESERVED) dup stringwidth pop
${W - 64} exch sub 40 moveto show

%%EOF
`;
  }

  // ────────── PDF generator (via jsPDF) ──────────
  async function buildPDFBlob({ name, family = "", landscape = false }) {
    await needJsPDF();
    const { jsPDF } = window.jspdf;
    const W = landscape ? 1600 : 1200;
    const H = landscape ? 1200 : 1600;
    const pdf = new jsPDF({
      orientation: landscape ? "landscape" : "portrait",
      unit: "pt",
      format: [W, H],
      compress: true,
    });

    const { base, code, label } = parseName(name);

    // paper
    pdf.setFillColor(PAPER); pdf.rect(0, 0, W, H, "F");

    // top brown band
    pdf.setFillColor(BROWN9); pdf.rect(0, 0, W, 100, "F");
    // gold rule under
    pdf.setFillColor(GOLD); pdf.rect(0, 100, W, 8, "F");

    // brand wordmark
    pdf.setTextColor(GOLD);
    pdf.setFont("times", "bold"); pdf.setFontSize(36);
    pdf.text("TOUCHSTONE", 64, 65);

    pdf.setTextColor("#FDECAE");
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(11);
    pdf.text("PROFESSIONAL BUILDING MATERIAL MANUFACTURER", 290, 62);

    // family eyebrow
    if (family) {
      pdf.setTextColor(GOLD);
      pdf.setFont("helvetica", "bold"); pdf.setFontSize(11);
      pdf.text(String(family).toUpperCase(), W - 64, 62, { align: "right" });
    }

    // try the real logomark
    try {
      const img = await loadImage("assets/logo-mark-transparent.png");
      const targetH = 280;
      const ratio = img.width / img.height;
      const targetW = targetH * ratio;
      const tmpC = document.createElement("canvas");
      tmpC.width = img.width; tmpC.height = img.height;
      tmpC.getContext("2d").drawImage(img, 0, 0);
      pdf.addImage(tmpC.toDataURL("image/png"), "PNG", (W - targetW) / 2, 200, targetW, targetH);
    } catch (_) {
      pdf.setTextColor(GOLD);
      pdf.setFont("times", "bold"); pdf.setFontSize(360);
      pdf.text("ts", W / 2, 480, { align: "center" });
    }

    // gold rule
    pdf.setFillColor(GOLD); pdf.rect(64, 580, 120, 4, "F");

    // code
    pdf.setTextColor(BROWN9);
    pdf.setFont("times", "bold"); pdf.setFontSize(56);
    pdf.text(code, 64, 660);

    // label
    pdf.setTextColor(BROWN);
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(28);
    pdf.text(label, 64, 710);

    // caption
    pdf.setTextColor("#3a2510");
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(14);
    pdf.text("Touchstone Paint Group Ltd. · Global vision, local presence.", 64, 760);

    // filename mono
    pdf.setTextColor("#6b5a3a");
    pdf.setFont("courier", "normal"); pdf.setFontSize(11);
    pdf.text(base, 64, 800);

    // footer band
    pdf.setFillColor(BROWN9); pdf.rect(0, H - 80, W, 80, "F");
    pdf.setTextColor(GOLD);
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(10);
    pdf.text("TOUCHSTONE PAINT GROUP LTD.", 64, H - 50);
    pdf.setTextColor("#FDECAE");
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(10);
    pdf.text("Taiwan · Hong Kong · Malaysia · Vietnam", 64, H - 30);
    pdf.setTextColor(GOLD);
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(10);
    pdf.text("© " + new Date().getFullYear() + " · ALL RIGHTS RESERVED", W - 64, H - 40, { align: "right" });

    return pdf.output("blob");
  }

  // ────────── DOCX generator (real OOXML zip) ──────────
  async function buildDOCXBlob({ name, family = "" }) {
    await needJSZip();
    const JSZip = window.JSZip;
    const zip = new JSZip();
    const { base, code, label } = parseName(name);

    zip.file("[Content_Types].xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`);

    zip.folder("_rels").file(".rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

    zip.folder("word").folder("_rels").file("document.xml.rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`);

    zip.folder("word").file("styles.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault><w:rPr><w:rFonts w:ascii="Helvetica Neue" w:hAnsi="Helvetica Neue"/><w:sz w:val="22"/></w:rPr></w:rPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:styleId="Code"><w:name w:val="Code"/><w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia"/><w:b/><w:color w:val="1A0E00"/><w:sz w:val="56"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Eyebrow"><w:name w:val="Eyebrow"/><w:rPr><w:rFonts w:ascii="Helvetica Neue" w:hAnsi="Helvetica Neue"/><w:b/><w:color w:val="A67500"/><w:sz w:val="18"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Brand"><w:name w:val="Brand"/><w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia"/><w:b/><w:color w:val="F5B200"/><w:sz w:val="40"/></w:rPr></w:style>
</w:styles>`);

    const par = (text, opts = {}) => {
      const { font = "Helvetica Neue", size = 22, bold = false, color = "2C1800", spacing = 120 } = opts;
      return `<w:p><w:pPr><w:spacing w:before="0" w:after="${spacing}"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}"/>${bold ? "<w:b/>" : ""}<w:color w:val="${color}"/><w:sz w:val="${size}"/></w:rPr><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
    };

    const body = [
      par("TOUCHSTONE",                                       { font: "Georgia", size: 60, bold: true, color: "F5B200" }),
      par("Professional Building Material Manufacturer",      { size: 20, color: "3A2510" }),
      par(String(family || "BRAND").toUpperCase(),            { size: 20, bold: true, color: "A67500" }),
      par(code,                                               { font: "Georgia", size: 80, bold: true, color: "1A0E00" }),
      par(label,                                              { size: 40, color: "2C1800" }),
      par("",                                                 {}),
      par("This document is generated from the Touchstone Design Guide as a stand-in for the production " + label + " artwork for " + code + ". Replace this file with the final Touchstone-approved artwork before printing or distribution."),
      par(""),
      par("BRAND COLORS",                                     { bold: true, size: 18, color: "A67500" }),
      par("Gold  · #ECB000 — primary"),
      par("Brown · #3E2D01 — emphasis"),
      par("Paper · #FAF8F2 — surface"),
      par(""),
      par("TYPOGRAPHY",                                       { bold: true, size: 18, color: "A67500" }),
      par("Display · Georgia (bold)"),
      par("UI / Body · Helvetica Neue"),
      par(""),
      par("File: " + base,                                    { font: "Courier New", size: 18, color: "6B5A3A" }),
      par("© " + new Date().getFullYear() + " Touchstone Paint Group Ltd. — Taiwan · Hong Kong · Malaysia · Vietnam · All rights reserved.",
                                                              { size: 16, color: "6B5A3A" }),
    ].join("");

    zip.folder("word").file("document.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${body}
    <w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr>
  </w:body>
</w:document>`);

    return zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }

  // ────────── PPTX generator (real OOXML zip — single 16:9 slide) ──────────
  async function buildPPTXBlob({ name, family = "" }) {
    await needJSZip();
    const JSZip = window.JSZip;
    const zip = new JSZip();
    const { base, code, label } = parseName(name);

    // Slide is 12192000 x 6858000 EMU (16:9 widescreen).
    const SLIDE_W = 12192000;
    const SLIDE_H = 6858000;

    zip.file("[Content_Types].xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
</Types>`);

    zip.folder("_rels").file(".rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`);

    zip.folder("ppt").file("presentation.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
                xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
                xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>
  <p:sldIdLst><p:sldId id="256" r:id="rId2"/></p:sldIdLst>
  <p:sldSz cx="${SLIDE_W}" cy="${SLIDE_H}" type="screen16x9"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`);

    zip.folder("ppt").folder("_rels").file("presentation.xml.rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>
</Relationships>`);

    zip.folder("ppt").folder("theme").file("theme1.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Touchstone">
  <a:themeElements>
    <a:clrScheme name="Touchstone">
      <a:dk1><a:srgbClr val="1A0E00"/></a:dk1>
      <a:lt1><a:srgbClr val="FAFAF7"/></a:lt1>
      <a:dk2><a:srgbClr val="2C1800"/></a:dk2>
      <a:lt2><a:srgbClr val="FEF4D3"/></a:lt2>
      <a:accent1><a:srgbClr val="F5B200"/></a:accent1>
      <a:accent2><a:srgbClr val="A67500"/></a:accent2>
      <a:accent3><a:srgbClr val="FDECAE"/></a:accent3>
      <a:accent4><a:srgbClr val="3A2510"/></a:accent4>
      <a:accent5><a:srgbClr val="6B5A3A"/></a:accent5>
      <a:accent6><a:srgbClr val="E5E5E0"/></a:accent6>
      <a:hlink><a:srgbClr val="A67500"/></a:hlink>
      <a:folHlink><a:srgbClr val="6B5A3A"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="Touchstone">
      <a:majorFont><a:latin typeface="Georgia"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>
      <a:minorFont><a:latin typeface="Helvetica Neue"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Touchstone">
      <a:fillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:fillStyleLst>
      <a:lnStyleLst>
        <a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
      </a:lnStyleLst>
      <a:effectStyleLst>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
      </a:effectStyleLst>
      <a:bgFillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>`);

    zip.folder("ppt").folder("slideMasters").file("slideMaster1.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
             xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
             xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="FAFAF7"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
</p:sldMaster>`);

    zip.folder("ppt").folder("slideMasters").folder("_rels").file("slideMaster1.xml.rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`);

    zip.folder("ppt").folder("slideLayouts").file("slideLayout1.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
             xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
             xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank">
  <p:cSld name="Blank"><p:spTree>
    <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
    <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
  </p:spTree></p:cSld>
</p:sldLayout>`);

    zip.folder("ppt").folder("slideLayouts").folder("_rels").file("slideLayout1.xml.rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`);

    const tb = (id, name, x, y, cx, cy, fill, runs, anchor = "t") => {
      const fillXML = fill ? `<a:solidFill><a:srgbClr val="${fill}"/></a:solidFill>` : "<a:noFill/>";
      const paras = runs.map((r) =>
`<a:p><a:pPr algn="${r.algn || "l"}"/><a:r><a:rPr lang="en-US" sz="${r.sz || 1800}" b="${r.b ? 1 : 0}" dirty="0">
  <a:solidFill><a:srgbClr val="${r.color || "1A0E00"}"/></a:solidFill>
  <a:latin typeface="${r.font || "Helvetica Neue"}"/>
  <a:ea typeface="${r.font || "Helvetica Neue"}"/>
  <a:cs typeface="${r.font || "Helvetica Neue"}"/>
</a:rPr><a:t>${esc(r.text)}</a:t></a:r></a:p>`).join("");
      return `<p:sp>
  <p:nvSpPr><p:cNvPr id="${id}" name="${name}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
  <p:spPr>
    <a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
    <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
    ${fillXML}
  </p:spPr>
  <p:txBody>
    <a:bodyPr wrap="square" rtlCol="0" anchor="${anchor}"/>
    <a:lstStyle/>
    ${paras}
  </p:txBody>
</p:sp>`;
    };

    const rect = (id, x, y, cx, cy, fill) => `<p:sp>
  <p:nvSpPr><p:cNvPr id="${id}" name="rect${id}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
  <p:spPr>
    <a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
    <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
    <a:solidFill><a:srgbClr val="${fill}"/></a:solidFill>
    <a:ln><a:noFill/></a:ln>
  </p:spPr>
  <p:txBody><a:bodyPr/><a:lstStyle/><a:p/></p:txBody>
</p:sp>`;

    // EMU: 914400 per inch, 12700 per pt.
    const brownBand = rect(100, 0, 0, SLIDE_W, 600000, "1A0E00");
    const goldRule  = rect(101, 0, 600000, SLIDE_W, 60000, "F5B200");
    const goldRule2 = rect(102, 600000, 3500000, 900000, 40000, "F5B200");
    const footBand  = rect(103, 0, SLIDE_H - 500000, SLIDE_W, 500000, "1A0E00");

    const brandText = tb(110, "brand", 600000, 130000, 5000000, 350000, null,
      [{ text: "TOUCHSTONE", color: "F5B200", font: "Georgia", b: true, sz: 2800 }]);
    const brandSub  = tb(111, "brandSub", 3200000, 200000, 6500000, 250000, null,
      [{ text: "PROFESSIONAL BUILDING MATERIAL MANUFACTURER", color: "FDECAE", sz: 1100 }]);
    const eyebrow   = tb(112, "eyebrow", SLIDE_W - 4500000, 200000, 3800000, 250000, null,
      [{ text: String(family || "TOUCHSTONE").toUpperCase(), color: "F5B200", b: true, sz: 1200, algn: "r" }]);

    const codeText  = tb(120, "code", 600000, 2700000, 8000000, 1400000, null,
      [{ text: code, color: "1A0E00", font: "Georgia", b: true, sz: 9600 }]);
    const labelText = tb(121, "label", 600000, 3900000, 10000000, 500000, null,
      [{ text: label, color: "2C1800", sz: 3600 }]);
    const captionT  = tb(122, "caption", 600000, 4700000, 10000000, 400000, null,
      [{ text: "Touchstone Paint Group Ltd. · Global vision, local presence.", color: "3A2510", sz: 1800 }]);
    const fileT     = tb(123, "file", 600000, 5200000, 10000000, 350000, null,
      [{ text: base, color: "6B5A3A", font: "Courier New", sz: 1300 }]);

    const footL     = tb(130, "footL", 600000, SLIDE_H - 400000, 5000000, 300000, null,
      [{ text: "TOUCHSTONE PAINT GROUP LTD. · Taiwan · Hong Kong · Malaysia · Vietnam",
         color: "FDECAE", sz: 1000 }]);
    const footR     = tb(131, "footR", SLIDE_W - 5600000, SLIDE_H - 400000, 5000000, 300000, null,
      [{ text: "© " + new Date().getFullYear() + " · ALL RIGHTS RESERVED",
         color: "F5B200", b: true, sz: 1000, algn: "r" }]);

    zip.folder("ppt").folder("slides").file("slide1.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
       xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
       xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:spTree>
    <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
    <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    ${brownBand}
    ${goldRule}
    ${goldRule2}
    ${footBand}
    ${brandText}
    ${brandSub}
    ${eyebrow}
    ${codeText}
    ${labelText}
    ${captionT}
    ${fileT}
    ${footL}
    ${footR}
  </p:spTree></p:cSld>
</p:sld>`);

    zip.folder("ppt").folder("slides").folder("_rels").file("slide1.xml.rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
</Relationships>`);

    return zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
  }

  // ────────── HTML / TXT ──────────
  function buildHTML({ name, family = "" }) {
    const { base, code, label } = parseName(name);
    return `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8"/>
  <title>Touchstone · ${esc(base)}</title>
  <style>
    body { margin:0; background:${PAPER}; color:${BROWN}; font-family:'Helvetica Neue', Arial, sans-serif; }
    .band { background:${BROWN9}; color:${GOLD}; padding:18px 36px; border-bottom:4px solid ${GOLD}; display:flex; justify-content:space-between; align-items:center; }
    .brand { font-family:Georgia, serif; font-weight:700; font-size:24px; letter-spacing:.04em; }
    .ey { font-size:11px; letter-spacing:.18em; color:${GOLD}; font-weight:700; }
    main { padding:48px 64px; }
    h1 { font-family:Georgia, serif; font-weight:700; font-size:48px; color:${BROWN9}; margin:0 0 6px; }
    h2 { font-weight:400; font-size:20px; color:${BROWN}; margin:0 0 24px; }
    .rule { width:96px; height:3px; background:${GOLD}; border:0; margin:24px 0; }
    .mono { font-family:'SF Mono', Consolas, monospace; font-size:13px; color:#6b5a3a; }
    footer { background:${BROWN9}; color:#FDECAE; padding:14px 36px; font-size:11px; letter-spacing:.08em; display:flex; justify-content:space-between; }
  </style>
</head><body>
  <header class="band">
    <span class="brand">TOUCHSTONE</span>
    <span class="ey">${esc(String(family).toUpperCase())}</span>
  </header>
  <main>
    <h1>${esc(code)}</h1>
    <h2>${esc(label)}</h2>
    <hr class="rule"/>
    <p>Touchstone Paint Group Ltd. — Global vision, local presence.</p>
    <p class="mono">${esc(base)}</p>
  </main>
  <footer>
    <span>TOUCHSTONE · Taiwan · Hong Kong · Malaysia · Vietnam</span>
    <span>© ${new Date().getFullYear()} · All rights reserved.</span>
  </footer>
</body></html>`;
  }

  function buildTXT({ name, family = "" }) {
    const { base, code, label } = parseName(name);
    return `TOUCHSTONE
Professional Building Material Manufacturer
${family ? "Family: " + family + "\n" : ""}
Code  : ${code}
Item  : ${label}
File  : ${base}

This file was generated by the Touchstone Design Guide.
Replace with the final Touchstone-approved artwork before
print or distribution.

© ${new Date().getFullYear()} Touchstone Paint Group Ltd.
Taiwan · Hong Kong · Malaysia · Vietnam · All rights reserved.
`;
  }

  // ────────── public entry ──────────
  async function download(name, fmtRaw, opts = {}) {
    const fmt = String(fmtRaw || "").toLowerCase().replace(/^\./, "");
    const family = opts.family || "";
    const filename = name.toLowerCase().endsWith("." + fmt) ? name : `${name}.${fmt}`;

    try {
      if (fmt === "png") {
        const c = await renderBrandCard({ name: filename, family, opts });
        const b = await canvasToBlob(c, "image/png");
        triggerBlob(b, filename); return;
      }
      if (fmt === "jpg" || fmt === "jpeg") {
        const c = await renderBrandCard({ name: filename, family, opts });
        const b = await canvasToBlob(c, "image/jpeg", 0.92);
        triggerBlob(b, filename); return;
      }
      if (fmt === "svg") {
        const svg = buildSVG({ name: filename, family });
        triggerBlob(new Blob([svg], { type: "image/svg+xml" }), filename); return;
      }
      if (fmt === "eps") {
        const eps = buildEPS({ name: filename, family });
        triggerBlob(new Blob([eps], { type: "application/postscript" }), filename); return;
      }
      if (fmt === "pdf") {
        const b = await buildPDFBlob({ name: filename, family });
        triggerBlob(b, filename); return;
      }
      if (fmt === "ai") {
        // .ai files are PDF-compatible; Illustrator opens them.
        const b = await buildPDFBlob({ name: filename, family });
        triggerBlob(b, filename); return;
      }
      if (fmt === "indd") {
        // True INDD can't be authored client-side. Hand off a PDF-as-INDD
        // (InDesign accepts Place; user gets a sensible artboard either way).
        const b = await buildPDFBlob({ name: filename, family });
        triggerBlob(b, filename); return;
      }
      if (fmt === "doc" || fmt === "docx") {
        const b = await buildDOCXBlob({ name: filename, family });
        triggerBlob(b, filename.replace(/\.doc$/i, ".docx")); return;
      }
      if (fmt === "ppt" || fmt === "pptx") {
        const b = await buildPPTXBlob({ name: filename, family });
        triggerBlob(b, filename.replace(/\.ppt$/i, ".pptx")); return;
      }
      if (fmt === "html" || fmt === "htm") {
        triggerBlob(new Blob([buildHTML({ name: filename, family })], { type: "text/html" }), filename); return;
      }
      // unknown → plain text
      triggerBlob(new Blob([buildTXT({ name: filename, family })], { type: "text/plain" }), filename);
    } catch (err) {
      console.error("AssetGen download failed:", err);
      // Always give the user *something* — fall back to txt so the click isn't lost.
      triggerBlob(new Blob([buildTXT({ name: filename, family }) + "\n\nGeneration error: " + err.message],
        { type: "text/plain" }), filename + ".txt");
    }
  }

  window.AssetGen = { download, triggerBlob };
})();
