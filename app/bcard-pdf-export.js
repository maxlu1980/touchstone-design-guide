/* Touchstone — Vector PDF exporter for the Business Card.
   ─────────────────────────────────────────────────────────
   Reads the live DOM of `.tmpl-canvas .tp` (front + back) and reconstructs
   the card as a real text-based PDF: jsPDF native pdf.text() for every text
   node (selectable / editable / vector at any zoom), pdf.line() for the
   diagonal stroke and dashed separator, pdf.circle() for the gold bullets,
   and pdf.addImage() only for actual <img> raster content (the logo and a
   user-uploaded QR). The QR placeholder (when no user upload) is redrawn as
   vector rects so the unfilled card also prints at infinite resolution.

   Public:
     window.BcardPdfExport.download(filename, rootSel?)

   Caveats:
     - jsPDF's built-in fonts (Helvetica, Times, Courier) cover Latin-1 and
       Latin Extended-A. CJK glyphs will appear as boxes / question marks
       unless a CJK TTF is registered first. Callers that target zh / ja
       should fall back to the raster path until a CJK font is embedded.
*/
(function () {
  const _loaded = {};
  function loadScript(url) {
    if (_loaded[url]) return _loaded[url];
    _loaded[url] = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = url;
      s.crossOrigin = "anonymous";
      s.onload = () => res();
      s.onerror = () => rej(new Error("Failed to load " + url));
      document.head.appendChild(s);
    });
    return _loaded[url];
  }
  const needJsPDF = () => loadScript("https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js");

  // Standard 90×55 mm card. Matches `.tp--card` aspect-ratio: 90/55.
  const CARD_W = 90;
  const CARD_H = 55;

  // ── helpers ─────────────────────────────────────────────────────────────
  function triggerBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  // Parse a CSS color string (rgb / rgba / #hex) into [r,g,b].
  function parseRGB(str) {
    if (!str) return [0, 0, 0];
    const m = str.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const p = m[1].split(",").map((s) => parseFloat(s));
      return [p[0] || 0, p[1] || 0, p[2] || 0];
    }
    const h = str.replace("#", "").trim();
    if (/^[0-9a-fA-F]{6}$/.test(h)) {
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    if (/^[0-9a-fA-F]{3}$/.test(h)) {
      const r = h[0], g = h[1], b = h[2];
      return [parseInt(r + r, 16), parseInt(g + g, 16), parseInt(b + b, 16)];
    }
    return [0, 0, 0];
  }

  function pickFontFamily(family) {
    const f = (family || "").toLowerCase();
    if (f.indexOf("georgia") >= 0 || f.indexOf("times") >= 0 || f.indexOf("serif") >= 0 && f.indexOf("sans") < 0) {
      return "times";
    }
    if (f.indexOf("courier") >= 0 || f.indexOf("mono") >= 0) {
      return "courier";
    }
    return "helvetica";
  }
  function pickFontStyle(weight, italic) {
    const w = parseInt(weight || "400", 10);
    const bold = w >= 600;
    return bold ? italic ? "bolditalic" : "bold" : italic ? "italic" : "normal";
  }

  // Walk every text node inside `root`, yielding (node, parent element, computed style).
  function* iterTextNodes(root) {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while (n = tw.nextNode()) {
      const el = n.parentElement;
      if (!el) continue;
      const cs = window.getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none" || parseFloat(cs.opacity) === 0) continue;
      yield { node: n, el, cs };
    }
  }

  // Get the rendered <img> inside an <image-slot> shadow DOM, if filled.
  function getSlotFilledImage(slot) {
    if (!slot || !slot.shadowRoot) return null;
    // `data-filled` is set by image-slot when the user has uploaded an image
    // (placeholder fallback via `src` attr does NOT set data-filled).
    if (!slot.hasAttribute("data-filled")) return null;
    const img = slot.shadowRoot.querySelector(".frame img");
    if (!img || !img.src || img.style.display === "none") return null;
    return img;
  }

  // Convert an SVG (data URL or text) → PNG data URL by drawing it to a canvas
  // at 4× the slot size for crisp print. Used only as a fallback when we
  // can't decode the placeholder pattern programmatically.
  async function svgToPng(svgSrc, wPx, hPx) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = wPx;
        canvas.height = hPx;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, wPx, hPx);
        res(canvas.toDataURL("image/png"));
      };
      img.onerror = rej;
      img.src = svgSrc;
    });
  }

  // Deterministic 21×21 fake-QR pattern (matches the React QRPlaceholder).
  function buildQRPattern() {
    const N = 21;
    const finder = (gx, gy) => (x, y) => {
      const dx = x - gx, dy = y - gy;
      if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;
      if (dx === 0 || dx === 6 || dy === 0 || dy === 6) return 1;
      if (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4) return 1;
      return 0;
    };
    const finders = [finder(0, 0), finder(N - 7, 0), finder(0, N - 7)];
    const noise = (x, y) => (x * 73856093 ^ y * 19349663 ^ (x + y) * 83492791) >>> 5 & 1;
    const out = [];
    for (let y = 0; y < N; y++) {
      const row = [];
      for (let x = 0; x < N; x++) {
        let v = null;
        for (const fn of finders) { const r = fn(x, y); if (r !== null) { v = r; break; } }
        if (v === null) {
          if (y === 6 && x >= 7 && x <= N - 8) v = x % 2 === 0 ? 1 : 0;
          else if (x === 6 && y >= 7 && y <= N - 8) v = y % 2 === 0 ? 1 : 0;
          else v = noise(x, y);
        }
        row.push(v);
      }
      out.push(row);
    }
    return out;
  }

  // ── per-face rendering ─────────────────────────────────────────────────
  async function buildFace(pdf, face, isFirstPage) {
    if (!isFirstPage) pdf.addPage([CARD_W, CARD_H], "landscape");

    const faceRect = face.getBoundingClientRect();
    const sx = CARD_W / faceRect.width; // mm per CSS px (x)
    const sy = CARD_H / faceRect.height; // mm per CSS px (y)

    // Background: white sheet.
    pdf.setFillColor(255, 255, 255);
    pdf.rect(0, 0, CARD_W, CARD_H, "F");

    // ── 1. Raster <img> elements (the logo). Skip QR placeholder img inside shadow DOM.
    const imgs = face.querySelectorAll("img");
    for (const img of imgs) {
      const r = img.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      if (!img.src) continue;
      try {
        const fmt = img.src.match(/^data:image\/([a-z]+)/i);
        const format = fmt ? fmt[1].toUpperCase() : "PNG";
        pdf.addImage(img.src, format === "JPEG" ? "JPEG" : format === "WEBP" ? "WEBP" : "PNG",
        (r.left - faceRect.left) * sx,
        (r.top - faceRect.top) * sy,
        r.width * sx,
        r.height * sy,
        undefined,
        "FAST");
      } catch (e) {
        console.warn("[bcard-pdf] failed to embed img:", img.src, e);
      }
    }

    // ── 2. Vector SVG lines (front diagonal slash). preserveAspectRatio=none.
    const svgs = face.querySelectorAll("svg");
    for (const svg of svgs) {
      const sr = svg.getBoundingClientRect();
      if (sr.width < 1 || sr.height < 1) continue;
      const vb = (svg.getAttribute("viewBox") || "0 0 100 100").trim().split(/\s+/).map(parseFloat);
      const vbw = vb[2] || 100;
      const vbh = vb[3] || 100;
      const lines = svg.querySelectorAll("line");
      for (const ln of lines) {
        const x1u = parseFloat(ln.getAttribute("x1") || "0");
        const y1u = parseFloat(ln.getAttribute("y1") || "0");
        const x2u = parseFloat(ln.getAttribute("x2") || "0");
        const y2u = parseFloat(ln.getAttribute("y2") || "0");
        const x1px = x1u / vbw * sr.width;
        const y1px = y1u / vbh * sr.height;
        const x2px = x2u / vbw * sr.width;
        const y2px = y2u / vbh * sr.height;
        const csLn = window.getComputedStyle(ln);
        const stroke = parseRGB(csLn.stroke);
        pdf.setDrawColor(stroke[0], stroke[1], stroke[2]);
        pdf.setLineWidth(0.18);
        pdf.line(
          (sr.left - faceRect.left + x1px) * sx,
          (sr.top - faceRect.top + y1px) * sy,
          (sr.left - faceRect.left + x2px) * sx,
          (sr.top - faceRect.top + y2px) * sy);
      }
    }

    // ── 3. Pseudo-element fixtures (dashed separator, footer hairline, bullet dots).
    //
    // CSS pseudo-elements aren't real DOM, so we draw them by reading the
    // hosting element's position + the brand tokens from CSS variables.
    const goldStr = window.getComputedStyle(document.documentElement).getPropertyValue("--ts-gold-500").trim() || "#F5B200";
    const gold600 = window.getComputedStyle(document.documentElement).getPropertyValue("--ts-gold-600").trim() || "#D89F00";
    const goldRGB = parseRGB(goldStr.startsWith("#") || goldStr.startsWith("rgb") ? goldStr : "#F5B200");
    const gold6RGB = parseRGB(gold600.startsWith("#") || gold600.startsWith("rgb") ? gold600 : "#D89F00");
    const grayBorder = window.getComputedStyle(document.documentElement).getPropertyValue("--ts-gray-200").trim() || "#E5E2D8";
    const grayRGB = parseRGB(grayBorder.startsWith("#") || grayBorder.startsWith("rgb") ? grayBorder : "#E5E2D8");

    // Dashed gold separator: vertical line at the centre column gap of .bcard-back__body
    const body = face.querySelector(".bcard-back__body");
    if (body) {
      // Find the dashed strip's actual rendered position. It lives in grid-column:2
      // between left (person) and right (contact) columns. We infer the X by
      // taking the midpoint between the right edge of .bcard-back__person and
      // the left edge of .bcard-back__contact.
      const person = body.querySelector(".bcard-back__person");
      const contact = body.querySelector(".bcard-back__contact");
      if (person && contact) {
        const pr = person.getBoundingClientRect();
        const cr = contact.getBoundingClientRect();
        const x = (pr.right + cr.left) / 2;
        const y1 = body.getBoundingClientRect().top + 4;
        const y2 = body.getBoundingClientRect().bottom - 4;
        pdf.setDrawColor(gold6RGB[0], gold6RGB[1], gold6RGB[2]);
        pdf.setLineWidth(0.18);
        pdf.setLineDashPattern([0.7, 0.7], 0);
        pdf.line(
          (x - faceRect.left) * sx,
          (y1 - faceRect.top) * sy,
          (x - faceRect.left) * sx,
          (y2 - faceRect.top) * sy);
        pdf.setLineDashPattern([], 0);
      }
    }
    // Footer hairline (border-top of .bcard-back__foot)
    const foot = face.querySelector(".bcard-back__foot");
    if (foot) {
      const fr = foot.getBoundingClientRect();
      pdf.setDrawColor(grayRGB[0], grayRGB[1], grayRGB[2]);
      pdf.setLineWidth(0.12);
      pdf.line(
        (fr.left - faceRect.left) * sx,
        (fr.top - faceRect.top) * sy,
        (fr.right - faceRect.left) * sx,
        (fr.top - faceRect.top) * sy);
    }
    // Service-list gold bullets (rotated-square diamonds — matches the
    // reference YS artwork and `.bcard-back__services li::before` CSS).
    const lis = face.querySelectorAll(".bcard-back__services li");
    for (const li of lis) {
      const lr = li.getBoundingClientRect();
      const cs = window.getComputedStyle(li, "::before");
      // Approximate diamond from CSS pseudo-element width (~6px on screen).
      const sizePx = parseFloat(cs.width) || 6;
      const halfMm = (sizePx * 0.5) * sx;
      const cx = (lr.left - faceRect.left) * sx + halfMm;
      const cy = (lr.top - faceRect.top + lr.height / 2) * sy;
      pdf.setFillColor(goldRGB[0], goldRGB[1], goldRGB[2]);
      // Diamond: 4-segment closed path centred on (cx,cy)
      pdf.lines(
        [[halfMm, -halfMm], [halfMm, halfMm], [-halfMm, halfMm], [-halfMm, -halfMm]],
        cx - halfMm, cy, [1, 1], "F", true);
    }

    // ── 4. QR — either a vector-redrawn placeholder, or an embedded user image.
    const slot = face.querySelector("image-slot");
    if (slot) {
      const r = slot.getBoundingClientRect();
      if (r.width >= 1 && r.height >= 1) {
        const filledImg = getSlotFilledImage(slot);
        const x0 = (r.left - faceRect.left) * sx;
        const y0 = (r.top - faceRect.top) * sy;
        const w = r.width * sx;
        const h = r.height * sy;

        if (filledImg) {
          // Raster embed (PNG/WEBP/JPEG). Fit: contain — centre + scale.
          try {
            const fmt = (filledImg.src.match(/^data:image\/([a-z]+)/i) || ["", "png"])[1].toUpperCase();
            // Read natural image aspect to honour object-fit:contain
            const nat = { w: filledImg.naturalWidth || w / sx, h: filledImg.naturalHeight || h / sy };
            const ar = nat.w / nat.h;
            let dw = w, dh = h;
            if (ar > w / h) dh = w / ar;else dw = h * ar;
            const dx = x0 + (w - dw) / 2;
            const dy = y0 + (h - dh) / 2;
            pdf.addImage(filledImg.src, fmt === "JPEG" ? "JPEG" : fmt === "WEBP" ? "WEBP" : "PNG", dx, dy, dw, dh, undefined, "FAST");
          } catch (e) {
            console.warn("[bcard-pdf] QR embed failed:", e);
          }
        } else {
          // Vector-redraw the placeholder QR pattern. White card behind the slot
          // is already drawn; modules go in --ts-brown-800.
          const brown = window.getComputedStyle(document.documentElement).getPropertyValue("--ts-brown-800").trim() || "#2C1800";
          const brRGB = parseRGB(brown.startsWith("#") || brown.startsWith("rgb") ? brown : "#2C1800");
          pdf.setFillColor(brRGB[0], brRGB[1], brRGB[2]);
          const grid = buildQRPattern();
          const N = grid.length;
          const cell = Math.min(w, h) / N;
          // Centre the pattern inside the slot box (slot is square so x/y offsets are 0)
          const ox = x0 + (w - cell * N) / 2;
          const oy = y0 + (h - cell * N) / 2;
          for (let yy = 0; yy < N; yy++) {
            for (let xx = 0; xx < N; xx++) {
              if (grid[yy][xx]) {
                pdf.rect(ox + xx * cell, oy + yy * cell, cell * 1.02, cell * 1.02, "F");
              }
            }
          }
        }
      }
    }

    // ── 5. Text — every visible text node placed at its DOM-resolved position.
    for (const { node, el, cs } of iterTextNodes(face)) {
      // Skip text inside an <image-slot> (shadow-DOM "browse files" etc.)
      if (el.closest && el.closest("image-slot")) continue;

      let text = node.nodeValue;
      // Honour CSS text-transform — DOM has lowercase, paint shows uppercase.
      if (cs.textTransform === "uppercase") text = text.toUpperCase();
      else if (cs.textTransform === "lowercase") text = text.toLowerCase();
      else if (cs.textTransform === "capitalize") text = text.replace(/\b([a-z])/g, (m) => m.toUpperCase());

      const fontFamily = pickFontFamily(cs.fontFamily);
      const italic = cs.fontStyle === "italic" || cs.fontStyle === "oblique";
      const fontStyle = pickFontStyle(cs.fontWeight, italic);
      pdf.setFont(fontFamily, fontStyle);

      // CSS px → physical pt, scaled by the card's preview-to-physical ratio.
      // The preview renders the card at ~540 CSS px representing 85 mm, so
      // the naive `px * 0.75` CSS→pt conversion (which assumes the card is
      // displayed at its physical size) gives text ~2× too small. Instead,
      // map px → mm via sx, then mm → pt via 72/25.4.
      const fontSizePx = parseFloat(cs.fontSize);
      const fontSizePt = fontSizePx * sx * 72 / 25.4;
      pdf.setFontSize(fontSizePt);

      const color = parseRGB(cs.color);
      pdf.setTextColor(color[0], color[1], color[2]);

      // Letter spacing (CSS px → mm) — applied via jsPDF setCharSpace.
      const lsRaw = cs.letterSpacing;
      const ls = lsRaw && lsRaw !== "normal" ? parseFloat(lsRaw) : 0;
      pdf.setCharSpace(isNaN(ls) ? 0 : ls * sx);

      // Position via a Range — gives the exact paint box per visual line.
      const range = document.createRange();
      range.selectNodeContents(node);
      const tr = range.getBoundingClientRect();
      if (tr.width < 0.3 || tr.height < 0.3) {
        pdf.setCharSpace(0);
        continue;
      }
      const x = (tr.left - faceRect.left) * sx;
      const y = (tr.top - faceRect.top) * sy;
      try {
        pdf.text(text, x, y, { baseline: "top" });
      } catch (e) {
        // Glyph missing for built-in font — skip silently rather than abort.
      }
    }
    pdf.setCharSpace(0);
  }

  // ── public API ─────────────────────────────────────────────────────────
  async function download(filename, rootSel) {
    await needJsPDF();
    const { jsPDF } = window.jspdf;
    const root = document.querySelector(rootSel || ".tmpl-canvas");
    if (!root) throw new Error("BcardPdfExport: no .tmpl-canvas in DOM");
    const faces = root.querySelectorAll(".tp");
    if (!faces.length) throw new Error("BcardPdfExport: no .tp surfaces inside .tmpl-canvas");

    // Temporarily disable text-edit visual chrome so the exporter sees pure
    // text (no underlines, no focus rings). Mirrors PreviewExport behaviour.
    const suppress = document.createElement("style");
    suppress.textContent = `
      .br-edbar { display: none !important; }
      .br-ed[contenteditable="true"],
      .br-ed[contenteditable="true"]:hover,
      .br-ed[contenteditable="true"]:focus {
        box-shadow: none !important; background: transparent !important;
        outline: none !important; transition: none !important;
      }
      image-slot::part(empty) { display: none !important; }
      image-slot::part(ctl)   { display: none !important; opacity: 0 !important; }
      image-slot::part(ring)  { display: none !important; }
    `;
    document.head.appendChild(suppress);
    await new Promise((r) => setTimeout(r, 60));

    let pdf;
    try {
      pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [CARD_W, CARD_H],
        compress: true,
        putOnlyUsedFonts: true
      });
      let first = true;
      for (const face of faces) {
        await buildFace(pdf, face, first);
        first = false;
      }
    } finally {
      suppress.remove();
    }
    triggerBlob(pdf.output("blob"), filename);
  }

  window.BcardPdfExport = { download };
})();
