/* Touchstone Design Guide — structured Word (.docx) builder
   Produces real, editable Word documents (styles, headings, bullet lists,
   a specification table, header with logo, footer with page numbers)
   instead of a page picture with floating text boxes. Opens in Microsoft
   Word (Windows/Mac/iOS/Android), Google Docs, WPS and LibreOffice.

   window.TsDocx.tds({...})     → Blob   (Technical Data Sheet)
   window.TsDocx.letter({...})  → Blob   (letterhead letter)               */
(function () {
  "use strict";

  const W_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  const DRAW_NS = 'xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  const XML_HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';

  const GOLD = "ECB000", GOLD_DARK = "B47C01", INK = "1A1400", BROWN = "3E2D01", MUTED = "5F5846", RULE = "E2DCC9";

  const LANGS = {
    en: { val: "en-US", ea: "zh-TW", eaFont: "Microsoft JhengHei" },
    zh: { val: "zh-TW", ea: "zh-TW", eaFont: "Microsoft JhengHei" },
    ja: { val: "ja-JP", ea: "ja-JP", eaFont: "Yu Gothic" },
    vi: { val: "vi-VN", ea: "zh-TW", eaFont: "Microsoft JhengHei" },
    ms: { val: "ms-MY", ea: "zh-TW", eaFont: "Microsoft JhengHei" },
  };
  const langOf = (l) => LANGS[String(l || "en").slice(0, 2).toLowerCase()] || LANGS.en;

  // XML text: escape and drop characters XML 1.0 forbids.
  const x = (s) => String(s == null ? "" : s)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function run(text, o) {
    o = o || {};
    const rp = [
      o.font ? `<w:rFonts w:ascii="${o.font}" w:hAnsi="${o.font}" w:cs="${o.font}"/>` : "",
      o.bold ? "<w:b/><w:bCs/>" : "",
      o.italic ? "<w:i/><w:iCs/>" : "",
      o.caps ? "<w:caps/>" : "",
      o.color ? `<w:color w:val="${o.color}"/>` : "",
      o.spacing ? `<w:spacing w:val="${o.spacing}"/>` : "",
      o.size ? `<w:sz w:val="${o.size}"/><w:szCs w:val="${o.size}"/>` : "",
    ].join("");
    const parts = String(text == null ? "" : text).split("\n");
    return parts.map((t, i) => `${i ? '<w:r><w:br/></w:r>' : ""}<w:r>${rp ? `<w:rPr>${rp}</w:rPr>` : ""}<w:t xml:space="preserve">${x(t)}</w:t></w:r>`).join("");
  }
  function para(content, o) {
    o = o || {};
    const pp = [
      o.style ? `<w:pStyle w:val="${o.style}"/>` : "",
      o.keepNext ? "<w:keepNext/>" : "",
      o.numId ? `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${o.numId}"/></w:numPr>` : "",
      o.border ? `<w:pBdr><w:${o.border.side} w:val="single" w:sz="${o.border.sz || 8}" w:space="${o.border.space || 4}" w:color="${o.border.color || GOLD}"/></w:pBdr>` : "",
      o.tabs ? `<w:tabs>${o.tabs.map((t) => `<w:tab w:val="${t.val}" w:pos="${t.pos}"/>`).join("")}</w:tabs>` : "",
      o.spacing ? `<w:spacing ${Object.entries(o.spacing).map(([k, v]) => `w:${k}="${v}"`).join(" ")}/>` : "",
      o.jc ? `<w:jc w:val="${o.jc}"/>` : "",
    ].join("");
    return `<w:p>${pp ? `<w:pPr>${pp}</w:pPr>` : ""}${content}</w:p>`;
  }
  const field = (instr, shown, o) => `<w:fldSimple w:instr=" ${instr} ">${run(shown, o)}</w:fldSimple>`;

  function cell(content, o) {
    o = o || {};
    const borders = o.noBorder ? '<w:tcBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/></w:tcBorders>'
      : `<w:tcBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="${RULE}"/><w:right w:val="nil"/></w:tcBorders>`;
    return `<w:tc><w:tcPr><w:tcW w:w="${o.w}" w:type="dxa"/>${borders}${o.shade ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.shade}"/>` : ""}<w:vAlign w:val="${o.vAlign || "top"}"/></w:tcPr>${content || para("")}</w:tc>`;
  }
  function table(rows, widths, o) {
    o = o || {};
    const grid = widths.map((w) => `<w:gridCol w:w="${w}"/>`).join("");
    return `<w:tbl><w:tblPr><w:tblW w:w="${widths.reduce((a, b) => a + b, 0)}" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="${o.padV || 50}" w:type="dxa"/><w:left w:w="${o.padH || 80}" w:type="dxa"/><w:bottom w:w="${o.padV || 50}" w:type="dxa"/><w:right w:w="${o.padH || 80}" w:type="dxa"/></w:tblCellMar><w:tblLook w:val="0000" w:firstRow="0" w:lastRow="0" w:firstColumn="0" w:lastColumn="0" w:noHBand="1" w:noVBand="1"/></w:tblPr><w:tblGrid>${grid}</w:tblGrid>${rows.join("")}</w:tbl>`;
  }
  const row = (cells, o) => `<w:tr>${o && o.cantSplit ? "<w:trPr><w:cantSplit/></w:trPr>" : ""}${cells.join("")}</w:tr>`;

  /* ── Page geometry (A4, twips) ─────────────────────────────────────── */
  const PAGE = { w: 11906, h: 16838, top: 2100, bottom: 1900, left: 1134, right: 1134, header: 567, footer: 567 };
  const TEXT_W = PAGE.w - PAGE.left - PAGE.right;

  /* ── Package parts ─────────────────────────────────────────────────── */
  function stylesXml(L) {
    const lang = `<w:lang w:val="${L.val}" w:eastAsia="${L.ea}" w:bidi="ar-SA"/>`;
    const fonts = `<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial" w:eastAsia="${L.eaFont}"/>`;
    const head = (id, name, size, o) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="9"/><w:qFormat/><w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="${o.before}" w:after="${o.after}"/>${o.outline != null ? `<w:outlineLvl w:val="${o.outline}"/>` : ""}</w:pPr><w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia" w:cs="Georgia" w:eastAsia="${L.eaFont}"/>${o.bold ? "<w:b/><w:bCs/>" : ""}${o.italic ? "<w:i/><w:iCs/>" : ""}<w:color w:val="${o.color || INK}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr></w:style>`;
    return XML_HEAD + `<w:styles ${W_NS}>
<w:docDefaults><w:rPrDefault><w:rPr>${fonts}<w:color w:val="${BROWN}"/><w:sz w:val="19"/><w:szCs w:val="19"/>${lang}</w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="288" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
${head("Title", "Title", 30, { before: 0, after: 40, bold: false, color: INK })}
${head("Heading1", "heading 1", 34, { before: 0, after: 60, bold: true, outline: 0 })}
${head("Subtitle", "Subtitle", 21, { before: 0, after: 120, italic: true, color: MUTED })}
${head("Heading2", "heading 2", 24, { before: 300, after: 100, bold: true, outline: 1 })}
${head("Heading3", "heading 3", 20, { before: 140, after: 60, bold: true, outline: 2, color: BROWN })}
<w:style w:type="paragraph" w:styleId="ListBullet"><w:name w:val="List Bullet"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:numPr><w:numId w:val="1"/></w:numPr><w:spacing w:after="40"/><w:ind w:left="340" w:hanging="240"/></w:pPr></w:style>
<w:style w:type="paragraph" w:styleId="Small"><w:name w:val="Small"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr><w:color w:val="${MUTED}"/><w:sz w:val="15"/><w:szCs w:val="15"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Label"><w:name w:val="Label"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="160" w:after="20"/></w:pPr><w:rPr><w:b/><w:caps/><w:color w:val="${GOLD_DARK}"/><w:spacing w:val="20"/><w:sz w:val="15"/><w:szCs w:val="15"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Header"><w:name w:val="header"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:style>
<w:style w:type="paragraph" w:styleId="Footer"><w:name w:val="footer"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr><w:sz w:val="15"/><w:szCs w:val="15"/><w:color w:val="${MUTED}"/></w:rPr></w:style>
<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>
</w:styles>`;
  }
  const NUMBERING = XML_HEAD + `<w:numbering ${W_NS}>
<w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="●"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="340" w:hanging="240"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:color w:val="${GOLD}"/><w:sz w:val="14"/></w:rPr></w:lvl></w:abstractNum>
<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>
</w:numbering>`;
  function settingsXml(L) {
    return XML_HEAD + `<w:settings ${W_NS}><w:zoom w:percent="100"/><w:defaultTabStop w:val="720"/><w:characterSpacingControl w:val="doNotCompress"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat><w:themeFontLang w:val="${L.val}" w:eastAsia="${L.ea}"/></w:settings>`;
  }
  function coreXml(title, L) {
    const now = new Date().toISOString().replace(/\.\d+Z$/, "Z");
    return XML_HEAD + `<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${x(title)}</dc:title><dc:creator>Touchstone Paint Group Ltd.</dc:creator><dc:language>${L.val}</dc:language><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified></cp:coreProperties>`;
  }
  const APP_XML = XML_HEAD + '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Touchstone Design Guide</Application></Properties>';
  const CONTENT_TYPES = XML_HEAD + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Default Extension="png" ContentType="image/png"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>
<Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>
<Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>
<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>
<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`;
  const ROOT_RELS = XML_HEAD + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;
  const DOC_RELS = XML_HEAD + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>
<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>
<Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/>
<Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>
</Relationships>`;
  const HEADER_RELS = XML_HEAD + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/></Relationships>`;

  function logoInline(cx, cy) {
    return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="1" name="Touchstone logo"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="1" name="logo.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
  }

  function headerXml(addr, logo) {
    const logoW = 900, rightW = 3400, midW = TEXT_W - logoW - rightW;
    const cy = 470000, cx = logo ? Math.round(cy * logo.w / logo.h) : 0;
    const brand = para(run("TOUCHSTONE", { font: "Georgia", bold: true, size: 30, color: INK, spacing: 20 }), { style: "Header" }) +
      para(run(addr.descriptor || "", { size: 14, color: MUTED, caps: true, spacing: 10 }), { style: "Header" });
    const bullets = (addr.bullets || []).map((b) => para(run("● ", { color: GOLD, size: 12 }) + run(b, { size: 14, color: BROWN }), { style: "Header" })).join("") || para("");
    const t = table([row([
      cell(logo ? para(logoInline(cx, cy), { style: "Header" }) : para(""), { w: logoW, noBorder: true, vAlign: "center" }),
      cell(brand, { w: midW, noBorder: true, vAlign: "center" }),
      cell(bullets, { w: rightW, noBorder: true, vAlign: "center" }),
    ])], [logoW, midW, rightW], { padV: 0, padH: 40 });
    return XML_HEAD + `<w:hdr ${W_NS} ${DRAW_NS}>${t}${para("", { style: "Header", border: { side: "bottom", sz: 12, space: 6, color: GOLD }, spacing: { after: 0 } })}</w:hdr>`;
  }

  function footerXml(addr, o) {
    const lines = [
      addr.address ? run((addr.addressLabel || "") + " ", { bold: true, size: 15, color: BROWN }) + run(addr.address, { size: 15 }) : "",
      [addr.tel ? run((addr.telLabel || "") + " ", { bold: true, size: 15, color: BROWN }) + run(addr.tel, { size: 15 }) : "",
        addr.web ? run("    " + (addr.webLabel || "") + " ", { bold: true, size: 15, color: BROWN }) + run(addr.web, { size: 15, color: GOLD_DARK }) : ""].join(""),
    ].filter(Boolean);
    // "— Page {P} of {N} —" with live PAGE / NUMPAGES fields.
    const tpl = typeof addr.pageOf === "function" ? addr.pageOf("\u0001", "\u0002") : "\u0001 / \u0002";
    const pg = tpl.split(/(\u0001|\u0002)/).map((s) => s === "\u0001" ? field("PAGE", "1", { size: 15, color: GOLD_DARK, bold: true })
      : s === "\u0002" ? field("NUMPAGES", "1", { size: 15, color: GOLD_DARK, bold: true }) : (s ? run(s, { size: 15, color: GOLD_DARK }) : "")).join("");
    const right = (o.code ? run(o.code + "  ·  ", { size: 15, bold: true, color: BROWN }) : "") + pg;
    return XML_HEAD + `<w:ftr ${W_NS}>` +
      para(run("TOUCHSTONE", { font: "Georgia", bold: true, size: 16, color: INK, spacing: 20 }), { style: "Footer", border: { side: "top", sz: 6, space: 6, color: RULE } }) +
      lines.map((l) => para(l, { style: "Footer" })).join("") +
      para(run(o.copyright || "", { size: 13 }) + '<w:r><w:tab/></w:r>' + right, { style: "Footer", tabs: [{ val: "right", pos: TEXT_W }], spacing: { before: 80, after: 0 } }) +
      `</w:ftr>`;
  }

  function documentXml(bodyXml) {
    return XML_HEAD + `<w:document ${W_NS} ${DRAW_NS}><w:body>${bodyXml}<w:sectPr><w:headerReference w:type="default" r:id="rId4"/><w:footerReference w:type="default" r:id="rId5"/><w:pgSz w:w="${PAGE.w}" w:h="${PAGE.h}"/><w:pgMar w:top="${PAGE.top}" w:right="${PAGE.right}" w:bottom="${PAGE.bottom}" w:left="${PAGE.left}" w:header="${PAGE.header}" w:footer="${PAGE.footer}" w:gutter="0"/><w:cols w:space="708"/><w:docGrid w:linePitch="360"/></w:sectPr></w:body></w:document>`;
  }

  async function loadLogo(url) {
    try {
      const r = await fetch(url);
      if (!r.ok) return null;
      const buf = new Uint8Array(await r.arrayBuffer());
      // PNG IHDR: width/height at bytes 16..23
      const dv = new DataView(buf.buffer);
      return { buf, w: dv.getUint32(16), h: dv.getUint32(20) };
    } catch (e) { return null; }
  }

  async function pack({ title, lang, addr, footer, body, logoUrl }) {
    const JSZip = await window.TsExport.lib("jszip");
    const L = langOf(lang);
    const logo = await loadLogo(logoUrl || "assets/logo-mark-transparent.png");
    const zip = new JSZip();
    zip.file("[Content_Types].xml", CONTENT_TYPES);
    zip.file("_rels/.rels", ROOT_RELS);
    zip.file("docProps/core.xml", coreXml(title, L));
    zip.file("docProps/app.xml", APP_XML);
    zip.file("word/_rels/document.xml.rels", DOC_RELS);
    zip.file("word/styles.xml", stylesXml(L));
    zip.file("word/numbering.xml", NUMBERING);
    zip.file("word/settings.xml", settingsXml(L));
    zip.file("word/header1.xml", headerXml(addr || {}, logo));
    zip.file("word/_rels/header1.xml.rels", HEADER_RELS);
    zip.file("word/footer1.xml", footerXml(addr || {}, footer || {}));
    if (logo) zip.file("word/media/logo.png", logo.buf);
    else zip.file("word/media/logo.png", new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137, 0, 0, 0, 13, 73, 68, 65, 84, 120, 156, 99, 0, 1, 0, 0, 5, 0, 1, 13, 10, 45, 180, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]));
    zip.file("word/document.xml", documentXml(body));
    return zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", compression: "DEFLATE" });
  }

  /* ── TDS ───────────────────────────────────────────────────────────── */
  function blocksXml(section) {
    const parse = (window.TdsClassic && window.TdsClassic.parseBody) || ((b) => [{ kind: "para", text: b }]);
    const blocks = parse(section.body || "");
    const isSpec = section.id === "spec";
    let out = "";
    blocks.forEach((b) => {
      if (b.kind === "list" && isSpec) {
        const labelW = Math.round(TEXT_W * 0.42), valW = TEXT_W - labelW;
        const rows = b.items.map((it) => {
          const m = it.match(/^(.+?)[:：]\s*(.*)$/);
          const label = m ? m[1] : it, val = m ? m[2] : "";
          return row([
            cell(para(run(label, { bold: true, color: INK }), { spacing: { after: 0 } }), { w: labelW, shade: "FAF8F2" }),
            cell(para(run(val), { spacing: { after: 0 } }), { w: valW }),
          ], { cantSplit: true });
        });
        out += table(rows, [labelW, valW]) + para("", { spacing: { after: 60 } });
      } else if (b.kind === "list") {
        out += b.items.map((it) => para(run(it), { style: "ListBullet" })).join("");
      } else if (b.kind === "sub") {
        out += para(run(b.text), { style: "Heading3" });
      } else {
        out += para(run(b.text));
      }
    });
    return out;
  }

  async function tds({ lang, code, name, sub, sections, addr, copyright, title }) {
    let body = "";
    body += para(run("Touchstone ", { color: BROWN }) + run(code || "", { bold: true, color: GOLD_DARK }), { style: "Title" });
    if (name) body += para(run(name), { style: "Heading1" });
    if (sub) body += para(run(sub), { style: "Subtitle" });
    body += para("", { border: { side: "bottom", sz: 12, space: 1, color: GOLD }, spacing: { after: 200 } });
    (sections || []).forEach((s) => {
      body += para(run((s.n ? s.n + ".  " : ""), { color: GOLD_DARK }) + run(s.title || ""), { style: "Heading2" });
      body += blocksXml(s);
    });
    return pack({ title, lang, addr, body, footer: { code, copyright } });
  }

  /* ── Letter ────────────────────────────────────────────────────────── */
  async function letter({ lang, addr, labels, date, ref, recipient, subject, bodyText, closing, signer, signerTitle, copyright, title }) {
    const lb = labels || {};
    let body = "";
    body += para(run((lb.date || "DATE") + "  ", { bold: true, caps: true, size: 15, color: GOLD_DARK, spacing: 20 }) + run(date || "") +
      '<w:r><w:tab/></w:r>' + run((lb.ref || "REF") + "  ", { bold: true, caps: true, size: 15, color: GOLD_DARK, spacing: 20 }) + run(ref || ""),
      { tabs: [{ val: "left", pos: Math.round(TEXT_W / 2) }], spacing: { after: 240 } });
    body += para(run(lb.to || "TO"), { style: "Label" });
    body += para(run(recipient || ""), { spacing: { after: 160 } });
    body += para(run(lb.re || "SUBJECT"), { style: "Label" });
    body += para(run(subject || "", { bold: true, color: INK, size: 22 }), { spacing: { after: 240 }, border: { side: "bottom", sz: 4, space: 8, color: RULE } });
    String(bodyText || "").split(/\n/).forEach((p) => { body += para(run(p), { spacing: { after: 160, line: 300, lineRule: "auto" } }); });
    body += para(run(closing || ""), { spacing: { before: 240, after: 720 } });
    body += para(run(signer || "", { bold: true, color: INK }), { spacing: { after: 0 } });
    body += para(run(signerTitle || "", { caps: true, size: 15, color: MUTED, spacing: 20 }));
    return pack({ title, lang, addr, body, footer: { code: "", copyright } });
  }

  window.TsDocx = { tds, letter };
})();
