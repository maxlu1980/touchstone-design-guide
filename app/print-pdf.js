/* Touchstone — Editable PDF exporter (native browser print).
   ─────────────────────────────────────────────────────────────────
   Clones the live preview DOM (one or more `.tp` page surfaces) into
   a hidden iframe, links the host stylesheets, sets an `@page` rule
   matching A4 (or the page's intrinsic aspect for the Studio), and
   triggers `window.print()`. The browser's print engine produces a
   real, text-editable PDF — every text element stays as native PDF
   text (selectable, searchable, copyable, editable in Acrobat /
   Illustrator / Affinity / Preview), CJK glyphs included, because
   the browser uses the system's installed CJK fonts.

   Public:  window.PrintPdfExport
     printA4Pages(filename, rootSel?)   → A4 portrait, one page per `.tp.tp--a4`
     printAuto(filename, rootSel?)      → page size matches the first `.tp` aspect

   Limitations:
     - CSS `backdrop-filter: blur(...)` is not honoured by Chromium's
       print pipeline. The underlying overlay alpha still prints, so
       legibility is preserved — only the soft glass blur is lost.
     - Some `box-shadow` effects render with reduced fidelity in print
       (Chromium clips heavy shadows). Cosmetic only.
*/
(function () {
  // Pull every <link rel="stylesheet"> from the host doc — absolute hrefs
  // so the hidden iframe (which has no base of its own) can resolve them.
  function gatherStyles() {
    return [...document.querySelectorAll('link[rel="stylesheet"]')]
      .map((l) => `<link rel="stylesheet" href="${l.href}">`)
      .join("\n");
  }

  // Clone the visible `.tp` elements inside `rootSel`, stripping any
  // editor / hover / drag chrome tagged with `data-html2canvas-ignore`.
  // Custom elements with shadow DOM (`<image-slot>`) are flattened to a
  // plain <img> snapshot of the current visible image — `cloneNode(true)`
  // does not copy shadow DOM, so without this the print PDF would show
  // empty slots for any user-uploaded brochure imagery.
  function flattenImageSlots(liveRoot, cloneRoot) {
    const liveSlots  = [...liveRoot.querySelectorAll("image-slot")];
    const cloneSlots = [...cloneRoot.querySelectorAll("image-slot")];
    liveSlots.forEach((live, i) => {
      const target = cloneSlots[i];
      if (!target) return;
      // The image lives inside the slot's shadow root.
      const shadow = live.shadowRoot;
      const innerImg = shadow && shadow.querySelector('img[part="image"]');
      const srcAttr = live.getAttribute("src") || "";
      const src = (innerImg && innerImg.src) || srcAttr;
      // Copy the inner <img>'s computed positioning so the print mirrors
      // exactly what's on screen — image-slot uses absolute positioning +
      // width/height/transform to crop to the frame, NOT plain object-fit.
      const imgCS = innerImg ? getComputedStyle(innerImg) : null;
      // The shadow frame carries clip-path / radius for the slot's shape.
      const liveFrame = shadow && shadow.querySelector(".frame");
      const frameCS = liveFrame ? getComputedStyle(liveFrame) : null;

      const wrap = document.createElement("div");
      // Mirror the live <image-slot>'s box and positioning context so the
      // replacement occupies the same physical space inside its parent
      // layout — copy the slot's own computed position properties (most
      // slots are position:absolute;inset:0 or sit inside a flex/grid cell).
      const slotCS = getComputedStyle(live);
      const r = live.getBoundingClientRect();
      const styleAttr = target.getAttribute("style") || "";
      const computedDisp = slotCS.display || "block";
      const positioned = slotCS.position && slotCS.position !== "static";
      wrap.setAttribute("style", [
        positioned ? `position:${slotCS.position}` : "position:relative",
        positioned && slotCS.top    !== "auto" ? `top:${slotCS.top}` : "",
        positioned && slotCS.right  !== "auto" ? `right:${slotCS.right}` : "",
        positioned && slotCS.bottom !== "auto" ? `bottom:${slotCS.bottom}` : "",
        positioned && slotCS.left   !== "auto" ? `left:${slotCS.left}` : "",
        "overflow:hidden",
        `display:${computedDisp === "inline" ? "inline-block" : computedDisp}`,
        `width:${r.width}px`,
        `height:${r.height}px`,
        frameCS && frameCS.borderRadius && frameCS.borderRadius !== "0px"
          ? `border-radius:${frameCS.borderRadius}` : "",
        frameCS && frameCS.clipPath && frameCS.clipPath !== "none"
          ? `clip-path:${frameCS.clipPath}` : "",
        // Preserve any author-supplied inline style so margin/etc. survive.
        styleAttr,
      ].filter(Boolean).join(";"));
      if (target.className) wrap.className = target.className;

      if (src) {
        const img = document.createElement("img");
        img.alt = "";
        img.src = src;
        if (imgCS) {
          // Mirror the live inner-img's exact box so the user's reframe
          // (zoom + pan) renders identically in print.
          img.setAttribute("style", [
            "position:absolute",
            `left:${imgCS.left}`,
            `top:${imgCS.top}`,
            `width:${imgCS.width}`,
            `height:${imgCS.height}`,
            `transform:${imgCS.transform === "none" ? "translate(-50%,-50%)" : imgCS.transform}`,
            `object-fit:${imgCS.objectFit || "cover"}`,
            `object-position:${imgCS.objectPosition || "50% 50%"}`,
            "max-width:none",
            "-webkit-user-drag:none",
            "user-select:none",
          ].join(";"));
        } else {
          img.setAttribute("style",
            "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;");
        }
        wrap.appendChild(img);
      }
      target.replaceWith(wrap);
    });
  }

  function clonePages(rootSel) {
    const root = document.querySelector(rootSel || ".tmpl-canvas");
    if (!root) return [];
    const pages = [...root.querySelectorAll(".tp")];
    return pages.map((p) => {
      const c = p.cloneNode(true);
      c.querySelectorAll("[data-html2canvas-ignore]").forEach((n) => n.remove());
      // Strip hover state flags so the print uses the resting look.
      c.classList.remove("is-hover");
      // Drop inline width/height set on Studio pages — the print CSS
      // forces them to fill the page below.
      c.style.width = "";
      c.style.height = "";
      // Flatten <image-slot> shadow DOM into a plain <img> in the clone.
      flattenImageSlots(p, c);
      return c;
    });
  }

  // Build the print HTML doc and launch print in a hidden iframe.
  function launchPrint({ filename, pageCSS, pages, lang }) {
    const cssLinks = gatherStyles();
    const body = pages.map((c, i) =>
      `<section class="pp-page${i === pages.length - 1 ? " pp-page--last" : ""}">${c.outerHTML}</section>`,
    ).join("\n");

    const html = `<!doctype html>
<html lang="${lang || document.documentElement.lang || "en"}">
<head>
<meta charset="utf-8">
<title>${filename.replace(/\.pdf$/i, "")}</title>
<base href="${location.href}">
${cssLinks}
<style>
  ${pageCSS}
  html, body {
    margin: 0; padding: 0; background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  body { display: flex; flex-direction: column; align-items: center; gap: 0; }
  .pp-page { display: block; }
  .pp-page:not(.pp-page--last) { page-break-after: always; break-after: page; }
  @media print {
    .pp-page { page-break-inside: avoid; break-inside: avoid; }
    /* Hide any leftover editor / hover affordances */
    .ss-imghover, .ss-dropveil, .ss-stage__board-foot,
    .br-edbar, .tdsc__edit-bar { display: none !important; }
  }
</style>
</head>
<body>${body}</body>
</html>`;

    const iframe = document.createElement("iframe");
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.cssText = "position:fixed;left:-9999px;top:0;width:794px;height:1123px;border:0;pointer-events:none;";
    iframe.srcdoc = html;
    document.body.appendChild(iframe);

    iframe.addEventListener("load", () => {
      try {
        const win = iframe.contentWindow;
        if (!win) return;
        const imgs = [...win.document.images];
        const ready = Promise.all(
          imgs.map((im) => (im.complete ? Promise.resolve() : new Promise((r) => { im.onload = im.onerror = () => r(); }))),
        );
        ready.then(() => {
          setTimeout(() => {
            win.focus();
            win.print();
            setTimeout(() => iframe.remove(), 30000);
          }, 300);
        });
      } catch (err) {
        console.error("[PrintPdfExport] launch failed", err);
        iframe.remove();
      }
    }, { once: true });
  }

  // ── A4 multi-page (brochure, TDS, letterhead, etc.) ──────────────────
  function printA4Pages(filename, rootSel) {
    const pages = clonePages(rootSel || ".tmpl-canvas").filter((p) => p.classList.contains("tp--a4"));
    if (!pages.length) {
      console.warn("[PrintPdfExport] no .tp.tp--a4 pages in", rootSel);
      return;
    }
    const pageCSS = `
      @page { size: A4 portrait; margin: 0; }
      .tp.tp--a4 {
        width: 210mm !important;
        height: 297mm !important;
        min-height: 297mm !important;
        max-height: 297mm !important;
        max-width: none !important;
        aspect-ratio: auto !important;
        box-shadow: none !important;
        overflow: hidden;
      }
    `;
    launchPrint({ filename, pageCSS, pages });
  }

  // ── Single-page Auto (Studio asset) ──────────────────────────────────
  // The first .tp's aspect determines the page size; long edge is fixed
  // to 210mm so 9:16 stays a comfortable physical page.
  function printAuto(filename, rootSel) {
    const root = document.querySelector(rootSel || ".tmpl-canvas");
    const first = root && root.querySelector(".tp");
    if (!first) {
      console.warn("[PrintPdfExport] no .tp in", rootSel);
      return;
    }
    const w = first.offsetWidth, h = first.offsetHeight;
    const r = w / h;
    let pw, ph;
    if (r >= 1) { pw = 210; ph = pw / r; } else { ph = 210; pw = ph * r; }
    const pages = clonePages(rootSel || ".tmpl-canvas").slice(0, 1);
    const pageCSS = `
      @page { size: ${pw.toFixed(2)}mm ${ph.toFixed(2)}mm; margin: 0; }
      .tp {
        width: ${pw.toFixed(2)}mm !important;
        height: ${ph.toFixed(2)}mm !important;
        max-width: none !important;
        aspect-ratio: auto !important;
        box-shadow: none !important;
      }
      .tp.tp--studio { container-type: inline-size; container-name: ss; }
    `;
    launchPrint({ filename, pageCSS, pages });
  }

  // ── 90 × 55 mm business card (front + back) ──────────────────────────
  // Renders every `.tp.tp--card` inside `rootSel` as its own page in a
  // physical 90×55 landscape PDF. Used as the CJK fallback path — the
  // jsPDF-based vector exporter (BcardPdfExport) cannot embed CJK glyphs
  // from its built-in Helvetica/Times, so Japanese / Chinese / Korean
  // cards must come through this print path to pick up system CJK fonts.
  function printCards(filename, rootSel) {
    const pages = clonePages(rootSel || ".tmpl-canvas").filter((p) => p.classList.contains("tp--card"));
    if (!pages.length) {
      console.warn("[PrintPdfExport] no .tp.tp--card pages in", rootSel);
      return;
    }
    const pageCSS = `
      @page { size: 90mm 55mm landscape; margin: 0; }
      .tp.tp--card {
        width: 90mm !important;
        height: 55mm !important;
        min-height: 55mm !important;
        max-width: none !important;
        aspect-ratio: auto !important;
        box-shadow: none !important;
        overflow: hidden;
      }
    `;
    launchPrint({ filename, pageCSS, pages });
  }

  // ── 160 × 100 mm bucket label (16 × 10 cm) ───────────────────────────
  // Prints the `.tp.tp--label` artwork as an editable, vector, print-ready
  // PDF at its exact physical size. The label is laid out on a fixed
  // 720×450 px canvas, so we keep that intrinsic size and scale it uniformly
  // to 160×100 mm (720px → 160mm ⇒ 0.8399). Text stays native PDF text
  // (selectable / editable); vector rules and fills print at full device
  // resolution. CJK locales pick up the system fonts automatically.
  function printLabel(filename, rootSel) {
    const pages = clonePages(rootSel || ".tmpl-canvas").filter((p) => p.classList.contains("tp--label"));
    if (!pages.length) {
      console.warn("[PrintPdfExport] no .tp.tp--label in", rootSel);
      return;
    }
    const SCALE = 160 / 25.4 * 96 / 720;   // 160mm in px ÷ 720px canvas ≈ 0.8399
    const pageCSS = `
      @page { size: 160mm 100mm; margin: 0; }
      .pp-page { width: 160mm; height: 100mm; overflow: hidden; }
      .tp.tp--label {
        width: 720px !important;
        height: 450px !important;
        max-width: none !important;
        aspect-ratio: auto !important;
        box-shadow: none !important;
        transform: scale(${SCALE.toFixed(5)});
        transform-origin: top left;
      }
      .tp--label .tp__legal { display: none !important; }
    `;
    launchPrint({ filename, pageCSS, pages: pages.slice(0, 1) });
  }

  window.PrintPdfExport = { printA4Pages, printAuto, printCards, printLabel };
})();
