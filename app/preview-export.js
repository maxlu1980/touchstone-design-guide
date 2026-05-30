/* Touchstone Design Guide — Pixel-faithful preview export.
   Captures each `.tp` (page surface) inside `.tmpl-canvas` exactly as
   it appears on screen, then bundles the captures into a real PDF or a
   real DOCX. No layout amendments, no text reflow — what you see is
   what you get.

   Public API: window.PreviewExport
     captureAll(selector?)         → Promise<{canvas, w, h}[]>
     downloadPDF(filename, sel?)   → triggers PDF download
     downloadDOCX(filename, sel?)  → triggers DOCX download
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
  const needHTML2C = () => loadScript("https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js");
  const needJsPDF  = () => loadScript("https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js");
  const needJSZip  = () => loadScript("https://unpkg.com/jszip@3.10.1/dist/jszip.min.js");

  function triggerBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  // CSS that suppresses on-screen edit affordances during capture so the
  // exported file matches a "final / production" view rather than a "working /
  // editing" view. Removed in a finally{} so the live preview is restored even
  // if html2canvas throws.
  const CAPTURE_SUPPRESS_CSS = `
    /* Hide the brochure edit-mode toolbar */
    .br-edbar { display: none !important; }
    /* Remove the contenteditable underline / focus border on editable text.
       transition:none is essential — without it the 120ms box-shadow fade
       outraces the 50ms pre-capture settle and html2canvas still sees a
       partially-faded gold underline on every field. */
    .br-ed[contenteditable="true"],
    .br-ed[contenteditable="true"]:hover,
    .br-ed[contenteditable="true"]:focus {
      box-shadow: none !important;
      background: transparent !important;
      outline: none !important;
      transition: none !important;
    }
    /* image-slot: hide the empty-state "Drop a hero photo" chrome and the
       hover controls so the slot area stays clean. */
    image-slot::part(empty) { display: none !important; }
    image-slot::part(ctl)   { display: none !important; opacity: 0 !important; }
    image-slot::part(ring)  { display: none !important; }
  `;

  function applySuppression() {
    const style = document.createElement("style");
    style.setAttribute("data-touchstone-capture", "1");
    style.textContent = CAPTURE_SUPPRESS_CSS;
    document.head.appendChild(style);
    return style;
  }

  // ───── capture every .tp inside the preview, at 2× DPR for crisp output ─────
  async function captureAll(rootSel) {
    await needHTML2C();
    const root = document.querySelector(rootSel || ".tmpl-canvas");
    if (!root) return [];
    const pages = root.querySelectorAll(".tp");
    const targets = pages.length ? [...pages] : [root];

    const suppressStyle = applySuppression();
    // give the browser a tick to apply the rule before capture
    await new Promise((r) => setTimeout(r, 50));

    const out = [];
    try {
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        const canvas = await window.html2canvas(el, {
          backgroundColor: null,
          scale: 2,
          useCORS: true,
          allowTaint: true,
          logging: false,
          width: w, height: h,
          windowWidth: document.documentElement.clientWidth,
          windowHeight: document.documentElement.clientHeight,
        });
        out.push({ canvas, w, h });
      }
    } finally {
      suppressStyle.remove();
    }
    return out;
  }

  // ───── PDF: one page per .tp, sized to A4 when the capture is A4-shaped
  //         (within 1.5% of 210×297mm aspect), otherwise to capture pixels ─────
  async function downloadPDF(filename, rootSel) {
    const captures = await captureAll(rootSel);
    if (!captures.length) throw new Error("Nothing to capture.");
    await needJsPDF();
    const { jsPDF } = window.jspdf;

    // A4 aspect = 210/297 = 0.70711. Tolerance 1.5% covers both rounding and
    // the legacy 820×1160 surfaces that are within a hair of A4 too.
    const A4_ASPECT = 210 / 297;
    const isA4 = (cap) => Math.abs((cap.w / cap.h) - A4_ASPECT) / A4_ASPECT < 0.015;

    // Decide page size from the FIRST capture so the PDF document size is
    // consistent. If first page is A4, all pages emit at A4 mm.
    const first = captures[0];
    const useA4 = isA4(first);

    const pdf = useA4
      ? new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true })
      : new jsPDF({
          orientation: first.w >= first.h ? "landscape" : "portrait",
          unit: "px", format: [first.w, first.h],
          hotfixes: ["px_scaling"], compress: true,
        });

    captures.forEach((cap, i) => {
      if (i > 0) {
        if (useA4) {
          pdf.addPage("a4", "portrait");
        } else {
          pdf.addPage([cap.w, cap.h], cap.w >= cap.h ? "landscape" : "portrait");
        }
      }
      const dataURL = cap.canvas.toDataURL("image/jpeg", 0.92);
      if (useA4) {
        // Full-bleed A4: 210mm × 297mm.
        pdf.addImage(dataURL, "JPEG", 0, 0, 210, 297, undefined, "FAST");
      } else {
        pdf.addImage(dataURL, "JPEG", 0, 0, cap.w, cap.h, undefined, "FAST");
      }
    });

    triggerBlob(pdf.output("blob"), filename);
  }

  // ───── DOCX: image-per-page, page size = capture size ─────
  async function downloadDOCX(filename, rootSel) {
    const captures = await captureAll(rootSel);
    if (!captures.length) throw new Error("Nothing to capture.");
    await needJSZip();
    const JSZip = window.JSZip;
    const zip = new JSZip();

    // Convert each capture to PNG bytes
    const pngs = [];
    for (const cap of captures) {
      const blob = await new Promise((res) => cap.canvas.toBlob(res, "image/png"));
      const buf = new Uint8Array(await blob.arrayBuffer());
      pngs.push({ buf, w: cap.w, h: cap.h });
    }

    // Word units: 1 inch = 914400 EMU; 1 inch = 1440 twips; 96 px = 1 inch.
    // A4 = 210×297mm = 11906×16838 twips = 7559925×10692130 EMU.
    // Detect A4 captures and emit the document at exact A4 page size;
    // otherwise fall back to capture pixel size.
    const PX_PER_IN = 96;
    const first = pngs[0];
    const A4_ASPECT = 210 / 297;
    const isA4 = Math.abs((first.w / first.h) - A4_ASPECT) / A4_ASPECT < 0.015;

    const A4_W_TWIPS = 11906;   // 210 mm
    const A4_H_TWIPS = 16838;   // 297 mm
    const A4_W_EMU   = 7559925; // 210 mm
    const A4_H_EMU   = 10692130;// 297 mm

    const pageW_twips = isA4 ? A4_W_TWIPS : Math.round((first.w / PX_PER_IN) * 1440);
    const pageH_twips = isA4 ? A4_H_TWIPS : Math.round((first.h / PX_PER_IN) * 1440);

    // [Content_Types].xml
    zip.file("[Content_Types].xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`);

    zip.folder("_rels").file(".rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

    // media + relationships
    const media = zip.folder("word").folder("media");
    pngs.forEach((p, i) => media.file(`page${i + 1}.png`, p.buf));

    const relsXml = pngs.map((_, i) =>
      `<Relationship Id="rId${i + 10}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/page${i + 1}.png"/>`
    ).join("");

    zip.folder("word").folder("_rels").file("document.xml.rels",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${relsXml}
</Relationships>`);

    // build paragraphs — each image is a FLOATING (anchored) full-page picture
    // positioned at the page origin so it fills the page bleed-edge to
    // bleed-edge. The host paragraph is a 1-twip-tall stub so it doesn't
    // create extra vertical flow that pushes content onto a blank page.
    //
    // The previous version used inline (wp:inline) images which Word
    // treats as in-line content + a trailing paragraph mark — that mark
    // pushes content over a page boundary on a same-size image, producing
    // a blank page after every real page. Anchored images don't have that
    // problem.
    const paras = pngs.map((p, i) => {
      const cxEMU = isA4 ? A4_W_EMU : Math.round(p.w / PX_PER_IN * 914400);
      const cyEMU = isA4 ? A4_H_EMU : Math.round(p.h / PX_PER_IN * 914400);
      const rId = "rId" + (i + 10);
      // pageBreakBefore on every paragraph after the first → 1 page per image,
      // no extra blank pages because there's no separate page-break paragraph.
      const pageBreakPpr = i > 0 ? "<w:pageBreakBefore/>" : "";
      return `
<w:p>
  <w:pPr>
    <w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/>
    ${pageBreakPpr}
    <w:rPr><w:sz w:val="2"/><w:szCs w:val="2"/></w:rPr>
  </w:pPr>
  <w:r>
    <w:rPr><w:noProof/><w:sz w:val="2"/><w:szCs w:val="2"/></w:rPr>
    <w:drawing>
      <wp:anchor distT="0" distB="0" distL="0" distR="0"
                 simplePos="0" relativeHeight="${i + 1}" behindDoc="0"
                 locked="0" layoutInCell="1" allowOverlap="1"
                 xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
        <wp:simplePos x="0" y="0"/>
        <wp:positionH relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionH>
        <wp:positionV relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionV>
        <wp:extent cx="${cxEMU}" cy="${cyEMU}"/>
        <wp:effectExtent l="0" t="0" r="0" b="0"/>
        <wp:wrapNone/>
        <wp:docPr id="${i + 1}" name="Page ${i + 1}"/>
        <wp:cNvGraphicFramePr/>
        <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
          <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
            <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
              <pic:nvPicPr>
                <pic:cNvPr id="${i + 1}" name="page${i + 1}.png"/>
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
  </w:r>
</w:p>`;
    }).join("");

    zip.folder("word").file("document.xml",
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
            xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
            xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
  <w:body>
    ${paras}
    <w:sectPr>
      <w:pgSz w:w="${pageW_twips}" w:h="${pageH_twips}"/>
      <w:pgMar w:top="0" w:right="0" w:bottom="0" w:left="0" w:header="0" w:footer="0" w:gutter="0"/>
      <w:cols w:space="708"/>
      <w:docGrid w:linePitch="360"/>
    </w:sectPr>
  </w:body>
</w:document>`);

    const blob = await zip.generateAsync({
      type: "blob",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
    triggerBlob(blob, filename);
  }

  window.PreviewExport = { captureAll, downloadPDF, downloadDOCX };
})();
