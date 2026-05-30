/* Touchstone Design Guide — Pixel-perfect & editable DOCX export.

   Strategy: every .tp page is split into two layers in the Word document:

   1. A full-bleed A4 background image captured with all TEXT hidden — this
      preserves every visual element (gold rules, brown bands, borders,
      bullet markers, photos, page-number chrome) at pixel-perfect fidelity.

   2. Anchored, transparent-fill TEXT BOXES laid on top at the exact pixel
      coordinates of every text element, with the on-screen font family,
      size, weight, italic, color, alignment, and letter-spacing preserved.

   The result opens in MS Word & LibreOffice looking identical to the
   on-screen preview, AND every word is editable.

   Public API: window.DocxExport
     downloadEditableDOCX(filename, rootSel?)  → triggers .docx download
*/
(function () {
  const _loaded = {};
  function loadScript(url) {
    if (_loaded[url]) return _loaded[url];
    _loaded[url] = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = url; s.crossOrigin = "anonymous";
      s.onload = () => res(); s.onerror = () => rej(new Error("Failed to load " + url));
      document.head.appendChild(s);
    });
    return _loaded[url];
  }
  const needJSZip   = () => loadScript("https://unpkg.com/jszip@3.10.1/dist/jszip.min.js");
  const needHTML2C  = () => loadScript("https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js");

  function triggerBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  // ───── XML helpers ─────
  const escXml = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&apos;");

  // ───── CSS → OOXML unit conversion ─────
  function rgbToHex(c) {
    if (!c) return "000000";
    if (c.startsWith("#")) return c.slice(1).toUpperCase().padEnd(6, "0");
    const m = c.match(/rgba?\(([^)]+)\)/i);
    if (!m) return "000000";
    const [r, g, b] = m[1].split(",").map((x) => parseFloat(x.trim()));
    const toHex = (n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0").toUpperCase();
    return `${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  // Treat fully-transparent bg colors as "no background".
  function isTransparent(c) {
    if (!c) return true;
    if (c === "transparent") return true;
    const m = c.match(/rgba?\(([^)]+)\)/i);
    if (!m) return false;
    const parts = m[1].split(",").map((x) => parseFloat(x.trim()));
    return parts.length >= 4 && parts[3] === 0;
  }

  // Walk ancestors to find the nearest opaque background color; returns hex.
  // Memoised per element via WeakMap so repeated calls in nested loops are O(1).
  function makeBgResolver(getCS) {
    const cache = new WeakMap();
    function resolve(el) {
      if (!el || el.nodeType !== 1) return "FAFAF7";
      const hit = cache.get(el);
      if (hit) return hit;
      const cs = getCS(el);
      let out;
      if (!isTransparent(cs.backgroundColor)) {
        out = rgbToHex(cs.backgroundColor);
      } else if (el.parentElement) {
        out = resolve(el.parentElement);
      } else {
        out = "FAFAF7";
      }
      cache.set(el, out);
      return out;
    }
    return resolve;
  }

  // Rec.601 perceptual luminance, 0–1.
  function luminance(hex) {
    if (!hex || hex.length < 6) return 1;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  // Pick an editor-friendly text color that contrasts the actual background
  // while staying on-brand. Light bgs (paper, gold) → brown-900. Dark bgs
  // (brown band) → paper white. Preserves visual hierarchy via size/weight
  // rather than color.
  function makeReadableColor(originalHex, bgHex) {
    const bgLum = luminance(bgHex || "FAFAF7");
    return bgLum < 0.4 ? "FAFAF7" : "1A0E00";
  }

  const pxToHalfPt = (px) => Math.max(2, Math.round((px / 1.3333) * 2));
  const pxToEMU    = (px) => Math.round(px * 9525);  // 1px @96dpi = 9525 EMU

  const isBold = (w) => {
    const n = parseInt(w, 10);
    return !isNaN(n) ? n >= 600 : /bold/i.test(String(w));
  };

  function parseFontFamily(stack) {
    if (!stack) return "Helvetica Neue";
    const first = String(stack).split(",")[0].trim().replace(/^['"]/, "").replace(/['"]$/, "");
    if (/^(serif|sans-serif|monospace|cursive|fantasy|system-ui)$/i.test(first)) return "Helvetica Neue";
    return first || "Helvetica Neue";
  }

  function parseLetterSpacing(spacing) {
    if (!spacing || spacing === "normal") return 0;
    const m = String(spacing).match(/(-?[0-9.]+)px/);
    if (!m) return 0;
    return Math.round(parseFloat(m[1]) * 15);
  }

  function mapAlign(textAlign) {
    if (textAlign === "center") return "center";
    if (textAlign === "right" || textAlign === "end") return "right";
    if (textAlign === "justify") return "both";
    return "left";
  }

  function makeStyleCache() {
    const cache = new WeakMap();
    return (el) => {
      let cs = cache.get(el);
      if (!cs) { cs = getComputedStyle(el); cache.set(el, cs); }
      return cs;
    };
  }

  // ───── inline run / paragraph property builders ─────
  function inlineRunProps(cs, bgHex) {
    const fsPx = parseFloat(cs.fontSize) || 16;
    const originalColor = rgbToHex(cs.color);
    return {
      font:    parseFontFamily(cs.fontFamily),
      sz:      pxToHalfPt(fsPx),
      bold:    isBold(cs.fontWeight),
      italic:  cs.fontStyle === "italic",
      color:   makeReadableColor(originalColor, bgHex),
      allCaps: cs.textTransform === "uppercase",
      spacing: parseLetterSpacing(cs.letterSpacing),
    };
  }

  function runPropsXml(props) {
    const parts = [];
    if (props.color)   parts.push(`<w:color w:val="${escXml(props.color)}"/>`);
    if (props.font)    parts.push(`<w:rFonts w:ascii="${escXml(props.font)}" w:hAnsi="${escXml(props.font)}" w:cs="${escXml(props.font)}"/>`);
    if (props.sz)      parts.push(`<w:sz w:val="${props.sz}"/><w:szCs w:val="${props.sz}"/>`);
    if (props.bold)    parts.push(`<w:b/><w:bCs/>`);
    if (props.italic)  parts.push(`<w:i/><w:iCs/>`);
    if (props.allCaps) parts.push(`<w:caps/>`);
    if (props.spacing) parts.push(`<w:spacing w:val="${props.spacing}"/>`);
    return parts.length ? `<w:rPr>${parts.join("")}</w:rPr>` : "";
  }

  function runXml(text, props) {
    if (!text) return "";
    return `<w:r>${runPropsXml(props)}<w:t xml:space="preserve">${escXml(text)}</w:t></w:r>`;
  }

  function paragraphXml(runs, paraProps = {}) {
    const ppr = [];
    if (paraProps.align)    ppr.push(`<w:jc w:val="${paraProps.align}"/>`);
    if (paraProps.spacing)  ppr.push(paraProps.spacing);
    const pprXml = ppr.length ? `<w:pPr>${ppr.join("")}</w:pPr>` : "";
    return `<w:p>${pprXml}${runs.join("")}</w:p>`;
  }

  // ───── gather inline runs (full descendant text of an element) ─────
  function gatherInlineRuns(el, getCS, bgHex) {
    const out = [];
    const stack = [el];
    while (stack.length) {
      const cur = stack.pop();
      if (!cur) continue;
      if (cur.nodeType === 1) {
        const cs = getCS(cur);
        if (cs.display === "none" || cs.visibility === "hidden") continue;
        const kids = cur.childNodes;
        for (let i = kids.length - 1; i >= 0; i--) stack.push(kids[i]);
      } else if (cur.nodeType === 3) {
        const raw = cur.nodeValue.replace(/\s+/g, " ");
        if (raw.replace(/\s/g, "").length === 0) continue;
        const parentCS = getCS(cur.parentElement);
        out.push({ text: raw, props: inlineRunProps(parentCS, bgHex) });
      }
    }
    // merge adjacent runs with identical props
    const merged = [];
    for (const r of out) {
      const last = merged[merged.length - 1];
      if (last && JSON.stringify(last.props) === JSON.stringify(r.props)) {
        last.text += r.text;
      } else merged.push({ text: r.text, props: r.props });
    }
    return merged;
  }

  // ───── collect text boxes per page ─────
  const SKIP_TAGS = new Set(["STYLE", "SCRIPT", "NOSCRIPT", "TEMPLATE", "BR", "HR", "IMG", "SVG", "CANVAS"]);

  // Recurse the .tp page tree; for each LEAF element that contains text
  // (a block-level element with text and no block-children-with-text),
  // collect its rect + content into a textbox descriptor.
  function collectTextBoxes(pageEl, getCS) {
    const pageRect = pageEl.getBoundingClientRect();
    const boxes = [];
    const resolveBg = makeBgResolver(getCS);

    function elementHasTextSomewhere(el) {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      while (w.nextNode()) {
        if (w.currentNode.nodeValue.replace(/\s/g, "").length) return true;
      }
      return false;
    }

    function visit(el) {
      if (!el || el.nodeType !== 1) return;
      if (SKIP_TAGS.has(el.tagName)) return;
      const cs = getCS(el);
      if (cs.display === "none" || cs.visibility === "hidden") return;

      // Find block-display children that themselves contain text — if any,
      // we recurse into them; we do not emit a box at this level.
      const blockKidsWithText = [];
      for (const child of el.children) {
        if (SKIP_TAGS.has(child.tagName)) continue;
        const ccs = getCS(child);
        if (ccs.display === "none" || ccs.visibility === "hidden") continue;
        const childIsBlock = ccs.display !== "inline" && ccs.display !== "inline-block" && ccs.display !== "contents";
        if (childIsBlock && elementHasTextSomewhere(child)) blockKidsWithText.push(child);
      }

      if (blockKidsWithText.length > 0) {
        for (const child of el.children) visit(child);
        return;
      }

      // Leaf block. Does it have any text content?
      if (!elementHasTextSomewhere(el)) return;

      // Gather inline runs (the editable text) using the leaf block's own bg
      const bgHex = resolveBg(el);
      const runs = gatherInlineRuns(el, getCS, bgHex);
      if (!runs.length) return;

      const r = el.getBoundingClientRect();
      // Pad horizontally a hair so descenders/ascenders don't clip
      const pad = 0;
      boxes.push({
        x: r.left - pageRect.left - pad,
        y: r.top  - pageRect.top  - pad,
        w: Math.max(20, r.width + pad * 2),
        h: Math.max(12, r.height + pad * 2),
        runs,
        align: mapAlign(cs.textAlign),
        verticalAlign: "top",
      });
    }

    visit(pageEl);
    return boxes;
  }

  // ───── DOCX building blocks ─────
  function imageAnchorXml({ rId, name, cxEMU, cyEMU, xEMU, yEMU, behind, id }) {
    return `<w:r>
      <w:rPr><w:noProof/></w:rPr>
      <w:drawing>
        <wp:anchor distT="0" distB="0" distL="0" distR="0"
                   simplePos="0" relativeHeight="${behind ? 0 : id + 100}" behindDoc="${behind ? 1 : 0}"
                   locked="0" layoutInCell="1" allowOverlap="1"
                   xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
          <wp:simplePos x="0" y="0"/>
          <wp:positionH relativeFrom="page"><wp:posOffset>${xEMU}</wp:posOffset></wp:positionH>
          <wp:positionV relativeFrom="page"><wp:posOffset>${yEMU}</wp:posOffset></wp:positionV>
          <wp:extent cx="${cxEMU}" cy="${cyEMU}"/>
          <wp:effectExtent l="0" t="0" r="0" b="0"/>
          <wp:wrapNone/>
          <wp:docPr id="${id}" name="${escXml(name)}"/>
          <wp:cNvGraphicFramePr/>
          <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
            <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
              <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:nvPicPr>
                  <pic:cNvPr id="${id}" name="${escXml(name)}"/>
                  <pic:cNvPicPr/>
                </pic:nvPicPr>
                <pic:blipFill>
                  <a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="${rId}"/>
                  <a:stretch><a:fillRect/></a:stretch>
                </pic:blipFill>
                <pic:spPr>
                  <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cxEMU}" cy="${cyEMU}"/></a:xfrm>
                  <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                </pic:spPr>
              </pic:pic>
            </a:graphicData>
          </a:graphic>
        </wp:anchor>
      </w:drawing>
    </w:r>`;
  }

  // Anchored, transparent-fill text box drawing — used to layer editable
  // text precisely on top of the chrome image.
  function textBoxAnchorXml({ id, xEMU, yEMU, cxEMU, cyEMU, contentXml, anchor = "t" }) {
    return `<w:r>
      <w:rPr><w:noProof/></w:rPr>
      <mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006">
        <mc:Choice xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape" Requires="wps">
          <w:drawing>
            <wp:anchor distT="0" distB="0" distL="0" distR="0"
                       simplePos="0" relativeHeight="${id + 1000}" behindDoc="0"
                       locked="0" layoutInCell="1" allowOverlap="1"
                       xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
              <wp:simplePos x="0" y="0"/>
              <wp:positionH relativeFrom="page"><wp:posOffset>${xEMU}</wp:posOffset></wp:positionH>
              <wp:positionV relativeFrom="page"><wp:posOffset>${yEMU}</wp:posOffset></wp:positionV>
              <wp:extent cx="${cxEMU}" cy="${cyEMU}"/>
              <wp:effectExtent l="0" t="0" r="0" b="0"/>
              <wp:wrapNone/>
              <wp:docPr id="${id}" name="TextBox ${id}"/>
              <wp:cNvGraphicFramePr/>
              <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
                <a:graphicData uri="http://schemas.microsoft.com/office/word/2010/wordprocessingShape">
                  <wps:wsp>
                    <wps:cNvSpPr txBox="1"/>
                    <wps:spPr>
                      <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cxEMU}" cy="${cyEMU}"/></a:xfrm>
                      <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                      <a:noFill/>
                      <a:ln><a:noFill/></a:ln>
                    </wps:spPr>
                    <wps:txbx>
                      <w:txbxContent>${contentXml}</w:txbxContent>
                    </wps:txbx>
                    <wps:bodyPr rot="0" spcFirstLastPara="0" vertOverflow="overflow" horzOverflow="overflow" wrap="square"
                                lIns="0" tIns="0" rIns="0" bIns="0" numCol="1" spcCol="0"
                                rtlCol="0" fromWordArt="0" anchor="${anchor}" anchorCtr="0" forceAA="0" compatLnSpc="1">
                      <a:prstTxWarp prst="textNoShape"><a:avLst/></a:prstTxWarp>
                      <a:noAutofit/>
                    </wps:bodyPr>
                  </wps:wsp>
                </a:graphicData>
              </a:graphic>
            </wp:anchor>
          </w:drawing>
        </mc:Choice>
        <mc:Fallback>
          <w:pict><v:rect xmlns:v="urn:schemas-microsoft-com:vml" style="display:none"/></w:pict>
        </mc:Fallback>
      </mc:AlternateContent>
    </w:r>`;
  }

  // ───── public: build & download docx ─────
  async function downloadEditableDOCX(filename, rootSel) {
    window.__step = "0-start";
    const root = document.querySelector(rootSel || ".tmpl-canvas");
    if (!root) throw new Error("No preview to capture.");
    const pages = root.querySelectorAll(".tp");
    const targets = pages.length ? [...pages] : [root];
    if (!targets.length) throw new Error("Nothing to capture.");

    window.__step = "1-load-deps";
    await needJSZip();
    await needHTML2C();
    const JSZip = window.JSZip;

    const getCS = makeStyleCache();

    window.__step = "2-collect-textboxes";
    // ── PHASE 1: collect text-box descriptors per page (BEFORE hiding text) ──
    const pageBoxes = targets.map((p) => collectTextBoxes(p, getCS));
    // Capture page dimensions for sizing in EMU
    const pageMetrics = targets.map((p) => {
      const r = p.getBoundingClientRect();
      return { wPx: r.width, hPx: r.height };
    });
    window.__step = `2.5-boxes-${pageBoxes.map(b => b.length).join(",")}`;

    // ── PHASE 2: hide all text in the preview & capture chrome-only images ──
    const hideStyle = document.createElement("style");
    hideStyle.textContent = `
      ${rootSel || ".tmpl-canvas"} .tp,
      ${rootSel || ".tmpl-canvas"} .tp * {
        color: transparent !important;
        text-shadow: none !important;
        -webkit-text-fill-color: transparent !important;
        -webkit-text-stroke-color: transparent !important;
        caret-color: transparent !important;
      }
      /* Suppress edit-mode chrome so the captured background matches the
         final design rather than the working-state UI.
         transition:none is essential — without it the 120ms box-shadow fade
         on .br-ed outraces the 50ms pre-capture settle, leaving a partially
         faded gold underline on every field in the captured chrome. */
      .br-edbar { display: none !important; }
      .br-ed[contenteditable="true"],
      .br-ed[contenteditable="true"]:hover,
      .br-ed[contenteditable="true"]:focus {
        box-shadow: none !important;
        background: transparent !important;
        outline: none !important;
        transition: none !important;
      }
      image-slot::part(empty) { display: none !important; }
      image-slot::part(ctl)   { display: none !important; opacity: 0 !important; }
      image-slot::part(ring)  { display: none !important; }
    `;
    document.head.appendChild(hideStyle);
    window.__step = "2.7-style-appended";
    // Wait a tick so the browser applies the rule before capture. Use
    // setTimeout instead of requestAnimationFrame because hidden / throttled
    // iframes (preview pane in editors) may never fire RAF.
    await new Promise((r) => setTimeout(r, 50));

    window.__step = "3-capturing";
    const chromeCanvases = [];
    try {
      for (let pi = 0; pi < targets.length; pi++) {
        window.__step = `3.${pi}-capturing-page-${pi+1}`;
        const page = targets[pi];
        const r = page.getBoundingClientRect();
        const canvas = await window.html2canvas(page, {
          backgroundColor: null,
          scale: 2,
          useCORS: true,
          allowTaint: true,
          logging: false,
          width: Math.round(r.width),
          height: Math.round(r.height),
          windowWidth: document.documentElement.clientWidth,
          windowHeight: document.documentElement.clientHeight,
        });
        window.__step = `3.${pi}-done-${canvas.width}x${canvas.height}`;
        chromeCanvases.push(canvas);
      }
      window.__step = "3.x-all-captured";
    } finally {
      hideStyle.remove();
    }
    window.__step = "4-emit-docx";

    // ── PHASE 3: emit DOCX ──
    const zip = new JSZip();

    // A4 portrait, zero margins so the background image fills bleed-to-bleed
    // and the text boxes' x/y match preview coordinates 1:1.
    const A4_W_TWIPS = 11906;
    const A4_H_TWIPS = 16838;
    const A4_W_EMU   = 7559925;
    const A4_H_EMU   = 10692130;

    // Content Types
    zip.file("[Content_Types].xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`);

    zip.folder("_rels").file(".rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

    // Add background PNGs into the zip + build relationships
    const media = zip.folder("word").folder("media");
    const relsXml = [];
    relsXml.push(`<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`);
    for (let i = 0; i < chromeCanvases.length; i++) {
      const blob = await new Promise((res) => chromeCanvases[i].toBlob(res, "image/png"));
      const buf = new Uint8Array(await blob.arrayBuffer());
      media.file(`page${i + 1}.png`, buf);
      relsXml.push(`<Relationship Id="rId${i + 10}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/page${i + 1}.png"/>`);
    }
    zip.folder("word").folder("_rels").file("document.xml.rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${relsXml.join("")}
</Relationships>`);

    // Default document styles
    zip.folder("word").file("styles.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Helvetica Neue" w:hAnsi="Helvetica Neue" w:cs="Helvetica Neue"/>
        <w:color w:val="1A0E00"/>
        <w:sz w:val="22"/><w:szCs w:val="22"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
</w:styles>`);

    // Build pages
    let drawingIdSeq = 1000;
    const pagesXml = [];
    for (let i = 0; i < targets.length; i++) {
      const { wPx, hPx } = pageMetrics[i];
      // Scale factor to convert preview px → A4 EMU
      const xScale = A4_W_EMU / wPx;
      const yScale = A4_H_EMU / hPx;

      // Background image — full-bleed A4
      const bgRId = "rId" + (i + 10);
      const bgXml = imageAnchorXml({
        rId: bgRId,
        name: `Page ${i + 1} background`,
        cxEMU: A4_W_EMU, cyEMU: A4_H_EMU,
        xEMU: 0, yEMU: 0,
        behind: true,
        id: drawingIdSeq++,
      });

      // Editable text boxes
      const boxXmls = pageBoxes[i].map((box) => {
        const xEMU = Math.max(0, Math.round(box.x * xScale));
        const yEMU = Math.max(0, Math.round(box.y * yScale));
        const cxEMU = Math.max(360000, Math.round(box.w * xScale)); // min ~0.4cm wide
        const cyEMU = Math.max(180000, Math.round(box.h * yScale)); // min ~0.2cm tall

        const runs = box.runs.map((r) => runXml(r.text, r.props));
        const contentXml = paragraphXml(runs, {
          align: box.align,
          spacing: `<w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/>`,
        });

        return textBoxAnchorXml({
          id: drawingIdSeq++,
          xEMU, yEMU, cxEMU, cyEMU,
          contentXml,
          anchor: box.verticalAlign === "center" ? "ctr" : "t",
        });
      });

      // First page: paragraph that hosts background + all text boxes.
      // Subsequent pages: separate section that auto-page-breaks.
      const isLast = i === targets.length - 1;
      const sectPr = `<w:sectPr>
        <w:pgSz w:w="${A4_W_TWIPS}" w:h="${A4_H_TWIPS}"/>
        <w:pgMar w:top="0" w:right="0" w:bottom="0" w:left="0" w:header="0" w:footer="0" w:gutter="0"/>
        <w:cols w:space="708"/>
        <w:docGrid w:linePitch="360"/>
      </w:sectPr>`;
      // Section pr goes inside the paragraph for non-last sections,
      // or under <w:body> for the last one.
      const pprBody = !isLast ? `<w:pPr>${sectPr}<w:rPr><w:sz w:val="2"/></w:rPr></w:pPr>` : `<w:pPr><w:rPr><w:sz w:val="2"/></w:rPr></w:pPr>`;
      pagesXml.push(
`<w:p>
  ${pprBody}
  ${bgXml}
  ${boxXmls.join("")}
</w:p>`
      );
    }

    // Final sectPr on body
    const finalSectPr = `<w:sectPr>
      <w:pgSz w:w="${A4_W_TWIPS}" w:h="${A4_H_TWIPS}"/>
      <w:pgMar w:top="0" w:right="0" w:bottom="0" w:left="0" w:header="0" w:footer="0" w:gutter="0"/>
      <w:cols w:space="708"/>
      <w:docGrid w:linePitch="360"/>
    </w:sectPr>`;

    zip.folder("word").file("document.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
            xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"
            xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
            xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
            xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"
            xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
            mc:Ignorable="wp14">
  <w:body>
    ${pagesXml.join("")}
    ${finalSectPr}
  </w:body>
</w:document>`);

    const blob = await zip.generateAsync({
      type: "blob",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
    triggerBlob(blob, filename);
  }

  window.DocxExport = { downloadEditableDOCX };
})();
