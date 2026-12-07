/* Touchstone — Bucket Label visual simulation.
   Captures the live flat 16×10 cm label artwork (the `.tp--label` surface)
   to a bitmap, then projects it onto the correct pail photo as a true
   cylindrical wrap: the centre of the label sits full-width and the left/right
   edges curve away around the barrel, foreshortened and shaded to the can's
   shape.

   Two standard containers, chosen by product:
     • plastic20 — white 20 L PP/PCR pail (default, the eleven liquid SKUs)
     • metal18   — painted 18 L tin-plate pail (UT-1022M / UT-1022T)

   The label position is hand-adjustable (height below the rim + wrap rotation)
   and reported as a reproducible POSITIONING INDEX for packing instructions.

   Public: window.BucketLabelSim  (React component)
     props: { getSrc(): HTMLElement|null, sig, lang, productCode } */

(function () {
  const { useState, useEffect, useRef, useCallback, useMemo } = React;

  // ── html2canvas (vendored, shared with the export engine) ────────────────
  function ensureH2C() {
    if (window.TsExport) return window.TsExport.lib("html2canvas");
    return Promise.reject(new Error("Export engine not loaded"));
  }

  // ── Pail photos, loaded once each (cached by src) ────────────────────────
  const _imgCache = {};
  function ensureBucket(src) {
    if (_imgCache[src]) return _imgCache[src].catch(() => { delete _imgCache[src]; return ensureBucket(src); });
    _imgCache[src] = new Promise((res, rej) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => res(img);
      img.onerror = () => rej(new Error("bucket image failed: " + src));
      img.src = src;
    });
    return _imgCache[src];
  }

  const LABEL_W_MM = 160, LABEL_H_MM = 100;  // 16 × 10 cm artwork
  const ROT_MAX = 40;                        // ± wrap rotation (deg)

  // ── Container profiles, geometry measured from each source photo ─────────
  //   RIM_Y  : rim / top chime (datum for "below rim")
  //   BASE_Y : base chime. Body height between them = BODY_MM (spec).
  //   cx     : centre line · R : half projected body width at label height.
  const BUCKETS = {
    plastic20: {
      id: "plastic20", type: "cylinder", src: "assets/packaging-bucket-20L.webp", SW: 1920, SH: 1920,
      RIM_Y: 382, BASE_Y: 1845, BODY_MM: 403, cx: 953, R: 557, curl: 58, capKey: "cap1",
    },
    metal18: {
      id: "metal18", type: "cylinder", src: "assets/packaging-bucket-18L-metal.webp", SW: 1086, SH: 1448,
      // Body 845 px wide at label height over 1000 px = 340 mm → Ø ≈ 287 mm (spec 284 / 273).
      RIM_Y: 300, BASE_Y: 1300, BODY_MM: 340, cx: 543, R: 425, curl: 72, capKey: "cap1m",
    },
    roundGold: {
      id: "roundGold", type: "cylinder", src: "assets/packaging-can-round-gold.webp", SW: 1254, SH: 1254,
      RIM_Y: 415, BASE_Y: 1035, BODY_MM: 175, cx: 627, R: 296, curl: 34, capKey: "cap1g",
    },
    pail35: {
      id: "pail35", type: "cylinder", src: "assets/packaging-pail-3.5L.webp", SW: 1920, SH: 1920,
      RIM_Y: 600, BASE_Y: 1740, BODY_MM: 170, cx: 966, R: 690, curl: 72, capKey: "cap1p",
    },
    drum200: {
      id: "drum200", type: "cylinder", src: "assets/packaging-drum-200L.webp", SW: 1254, SH: 1254,
      // Body 650 px wide over 970 px = 880 mm → Ø ≈ 590 mm (spec 57–59 cm).
      // Drum label keeps its original display size (2×).
      RIM_Y: 180, BASE_Y: 1150, BODY_MM: 880, cx: 628, R: 325, curl: 70, labelScale: 2, centreFrac: 0.60, capKey: "cap1d",
    },
    drum200red: {
      id: "drum200red", type: "cylinder", src: "assets/packaging-drum-200L-red.webp", SW: 1254, SH: 1254,
      RIM_Y: 180, BASE_Y: 1150, BODY_MM: 880, cx: 628, R: 325, curl: 70, labelScale: 2, centreFrac: 0.60, capKey: "cap1d",
    },
    // Rectangular tin can shown at 3/4 — the label sits on the FRONT face,
    // mapped by projective (perspective) warp onto the measured corner quad
    // (source px, order TL, TR, BR, BL). PART B → purple can; PART A → white.
    rectcan: {
      id: "rectcan", type: "panel", src: "assets/packaging-can-rect.webp", SW: 1254, SH: 1254,
      quad: [[100, 405], [950, 505], [950, 965], [100, 860]],
      uExtent: 0.64, capKey: "cap1r",
    },
    rectcanA: {
      id: "rectcanA", type: "panel", src: "assets/packaging-can-rect-white.webp", SW: 1254, SH: 1254,
      quad: [[140, 200], [915, 235], [915, 1150], [140, 1120]],
      uExtent: 0.60, capKey: "cap1r",
    },
    rectcanGold: {
      id: "rectcanGold", type: "panel", src: "assets/packaging-can-rect-gold.webp", SW: 1254, SH: 1254,
      quad: [[142, 210], [882, 250], [882, 1188], [142, 1130]],
      uExtent: 0.60, capKey: "cap1r",
    },
    rectcanSilver: {
      id: "rectcanSilver", type: "panel", src: "assets/packaging-can-rect-silver.webp", SW: 1254, SH: 1254,
      quad: [[140, 208], [892, 248], [892, 1182], [140, 1128]],
      uExtent: 0.60, capKey: "cap1r",
    },
    rectcanGoldTall: {
      id: "rectcanGoldTall", type: "panel", src: "assets/packaging-can-tall-gold.webp", SW: 1254, SH: 1254,
      quad: [[178, 150], [838, 120], [838, 1205], [178, 1178]],
      uExtent: 0.62, capKey: "cap1r",
    },
  };
  const METAL_CODES = ["UT-1022M", "UT-1022T"];
  // Single-component SKUs supplied in the white rectangular tin can.
  const WHITE_RECT_CODES = ["DT-004"];
  // Two-component SKUs: which rectangular tin each Part ships in.
  const PART_CAN = {
    "UT-501":  { A: "rectcanA", B: "rectcan" },
    "UT-501U": { A: "rectcanA", B: "rectcan" },
    "DT-003A": { A: "rectcanGold", B: "rectcanSilver" },
    "EP-700":  { A: "rectcanGoldTall", B: "rectcanGoldTall" },
    "EP-703-8": { A: "rectcanGoldTall", B: "rectcanGold" },
    "EP-6100": { A: "rectcanGoldTall", B: "roundGold" },
    "EP-708": { A: "pail35", B: "pail35" },
    "UT-511": { A: "drum200", B: "drum200red" },
  };
  const bucketFor = (code, part) => {
    if (WHITE_RECT_CODES.indexOf(code) >= 0) return BUCKETS.rectcanA;
    const pc = PART_CAN[code];
    if (pc) {
      const key = /^\s*a/i.test(String(part || "")) ? pc.A : pc.B;
      return BUCKETS[key] || BUCKETS.rectcan;
    }
    return METAL_CODES.indexOf(code) >= 0 ? BUCKETS.metal18 : BUCKETS.plastic20;
  };

  // Derived geometry + manual-position limits/presets for a profile.
  function derive(prof) {
    if (prof.type === "panel") {
      const q = prof.quad;
      const faceW = ((q[1][0] - q[0][0]) + (q[2][0] - q[3][0])) / 2;
      const faceH = ((q[3][1] - q[0][1]) + (q[2][1] - q[1][1])) / 2;
      // label v-extent keeps the 16:10 artwork un-stretched on the face
      const vExtent = Math.min(0.92, prof.uExtent * faceW / (1.6 * faceH));
      const freePct = Math.max(0, (1 - vExtent)) * 100;
      const presets = [
        { id: "A", key: "centre", pos: { topMM: Math.round(freePct * 0.50), rotDeg: 0 } },
        { id: "B", key: "high",   pos: { topMM: Math.round(freePct * 0.15), rotDeg: 0 } },
        { id: "C", key: "low",    pos: { topMM: Math.round(freePct * 0.85), rotDeg: 0 } },
      ];
      return { type: "panel", vExtent, topMin: 0, topMax: Math.round(freePct), presets };
    }
    const pxmm = (prof.BASE_Y - prof.RIM_Y) / prof.BODY_MM;
    const sc = prof.labelScale || 1;                   // visual label magnification
    const hMM = LABEL_H_MM * sc;
    const hsrc = hMM * pxmm;
    const arc = (LABEL_W_MM * sc * pxmm) / prof.R;
    const free = Math.max(0, prof.BODY_MM - hMM);      // travel range of the top edge
    const topMin = Math.round(free * 0.10);
    const topMax = Math.round(free * 0.92);
    const cf = prof.centreFrac != null ? prof.centreFrac : 0.50;
    const presets = [
      { id: "A", key: "centre", pos: { topMM: Math.round(free * cf), rotDeg: 0 } },
      { id: "B", key: "high",   pos: { topMM: Math.round(free * Math.max(0.05, cf - 0.28)), rotDeg: 0 } },
      { id: "C", key: "low",    pos: { topMM: Math.round(free * Math.min(0.95, cf + 0.28)), rotDeg: 0 } },
    ];
    return { type: "cylinder", pxmm, hsrc, arc, topMin, topMax, presets };
  }

  // ── Projective helpers (flat-face perspective map) ───────────────────────
  // Homography mapping the unit square (0,0)=TL (1,0)=TR (1,1)=BR (0,1)=BL
  // to the four screen corners; returns (u,v) → [x,y].
  function homography(c) {
    const [x0, y0] = c[0], [x1, y1] = c[1], [x2, y2] = c[2], [x3, y3] = c[3];
    const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
    const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    const den = dx1 * dy2 - dx2 * dy1;
    const g = (dx3 * dy2 - dx2 * dy3) / den;
    const h = (dx1 * dy3 - dx3 * dy1) / den;
    const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, cc = x0;
    const d = y1 - y0 + g * y1, e = y3 - y0 + h * y3, f = y0;
    return (u, v) => {
      const w = g * u + h * v + 1;
      return [(a * u + b * v + cc) / w, (d * u + e * v + f) / w];
    };
  }
  // Draw an image triangle (src px) onto a dest triangle (screen px).
  function triTexture(ctx, img, s, t) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(t[0][0], t[0][1]); ctx.lineTo(t[1][0], t[1][1]); ctx.lineTo(t[2][0], t[2][1]);
    ctx.closePath(); ctx.clip();
    const x0 = s[0][0], y0 = s[0][1], x1 = s[1][0], y1 = s[1][1], x2 = s[2][0], y2 = s[2][1];
    const u0 = t[0][0], v0 = t[0][1], u1 = t[1][0], v1 = t[1][1], u2 = t[2][0], v2 = t[2][1];
    const den = x0 * (y1 - y2) - x1 * (y0 - y2) + x2 * (y0 - y1);
    if (Math.abs(den) < 1e-6) { ctx.restore(); return; }
    const a = (u0 * (y1 - y2) - u1 * (y0 - y2) + u2 * (y0 - y1)) / den;
    const b = (x0 * (u1 - u2) - x1 * (u0 - u2) + x2 * (u0 - u1)) / den;
    const c = (x0 * (y1 * u2 - y2 * u1) - x1 * (y0 * u2 - y2 * u0) + x2 * (y0 * u1 - y1 * u0)) / den;
    const d = (v0 * (y1 - y2) - v1 * (y0 - y2) + v2 * (y0 - y1)) / den;
    const e = (x0 * (v1 - v2) - x1 * (v0 - v2) + x2 * (v0 - v1)) / den;
    const f = (x0 * (y1 * v2 - y2 * v1) - x1 * (y0 * v2 - y2 * v0) + x2 * (y0 * v1 - y1 * v0)) / den;
    ctx.setTransform(a, d, b, e, c, f);
    ctx.drawImage(img, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.restore();
  }
  function polyPath(ctx, pts) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
  }

  // ── Flat-face perspective composite (rectangular cans) ───────────────────
  function composePanel(canvas, bucketImg, labelCanvas, pos, prof, geo) {
    const S = canvas.height / prof.SH;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bucketImg, 0, 0, canvas.width, canvas.height);

    const q = prof.quad.map((p) => [p[0] * S, p[1] * S]);
    const Hf = homography(q);
    const uE = prof.uExtent, vE = geo.vExtent;
    const uL = (1 - uE) / 2, uR = 1 - uL;
    const free = Math.max(0, 1 - vE);
    const vT = Math.max(0, Math.min(free, (pos.topMM || 0) / 100));
    const vB = vT + vE;
    const c00 = Hf(uL, vT), c10 = Hf(uR, vT), c11 = Hf(uR, vB), c01 = Hf(uL, vB);

    // soft contact shadow under the applied label
    ctx.save();
    ctx.filter = "blur(" + (6 * S) + "px)";
    ctx.fillStyle = "rgba(18,11,0,0.20)";
    polyPath(ctx, [[c00[0] + 3 * S, c00[1] + 5 * S], [c10[0] + 3 * S, c10[1] + 5 * S],
      [c11[0] + 3 * S, c11[1] + 5 * S], [c01[0] + 3 * S, c01[1] + 5 * S]]);
    ctx.fill();
    ctx.restore();

    // projective warp of the label, triangle grid
    const sw = labelCanvas.width, sh = labelCanvas.height;
    const GX = 20, GY = 16;
    for (let j = 0; j < GY; j++) {
      for (let i = 0; i < GX; i++) {
        const u0 = uL + (uR - uL) * i / GX, u1 = uL + (uR - uL) * (i + 1) / GX;
        const v0 = vT + (vB - vT) * j / GY, v1 = vT + (vB - vT) * (j + 1) / GY;
        const sx0 = (i / GX) * sw, sx1 = ((i + 1) / GX) * sw;
        const sy0 = (j / GY) * sh, sy1 = ((j + 1) / GY) * sh;
        const d00 = Hf(u0, v0), d10 = Hf(u1, v0), d11 = Hf(u1, v1), d01 = Hf(u0, v1);
        triTexture(ctx, labelCanvas, [[sx0, sy0], [sx1, sy0], [sx1, sy1]], [d00, d10, d11]);
        triTexture(ctx, labelCanvas, [[sx0, sy0], [sx1, sy1], [sx0, sy1]], [d00, d11, d01]);
      }
    }

    // sheen + side shading, clipped to the applied label
    ctx.save();
    polyPath(ctx, [c00, c10, c11, c01]); ctx.clip();
    let g = ctx.createLinearGradient(c00[0], c00[1], c10[0], c10[1]);
    g.addColorStop(0, "rgba(255,255,255,0.06)");
    g.addColorStop(0.55, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(8,5,0,0.14)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
    let g2 = ctx.createLinearGradient(c00[0], c00[1], c01[0], c01[1]);
    g2.addColorStop(0, "rgba(255,255,255,0.11)");
    g2.addColorStop(0.4, "rgba(255,255,255,0)");
    ctx.fillStyle = g2; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    // hairline edge to seat the label on the face
    ctx.lineWidth = Math.max(1, 1.2 * S);
    ctx.strokeStyle = "rgba(30,18,0,0.18)";
    polyPath(ctx, [c00, c10, c11, c01]); ctx.stroke();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // ── Cylindrical projection composite ─────────────────────────────────────
  function compose(canvas, bucketImg, labelCanvas, pos, prof, geo) {
    if (prof.type === "panel") return composePanel(canvas, bucketImg, labelCanvas, pos, prof, geo);
    const S = canvas.height / prof.SH;       // photo→canvas scale (sized by height)
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bucketImg, 0, 0, canvas.width, canvas.height);

    const sw = labelCanvas.width, sh = labelCanvas.height;
    const { cx, R, curl, RIM_Y } = prof;
    const { hsrc, arc, pxmm } = geo;
    const half = arc / 2;
    const rot = (pos.rotDeg || 0) * Math.PI / 180;
    const labelTopY = RIM_Y + pos.topMM * pxmm;
    const labelCy = labelTopY + hsrc / 2;

    const X = (a) => cx + R * Math.sin(a);
    const curlOf = (a) => -curl * (1 - Math.cos(a));
    const N = 460;

    // contact shadow — bounding box of the wrapped band
    const aL = rot - half, aR = rot + half;
    const xs = [X(aL), X(aR), X(rot)];
    const projL = Math.min.apply(null, xs), projR = Math.max.apply(null, xs);
    const yLift = Math.min(curlOf(aL), curlOf(aR), curlOf(rot));
    ctx.save();
    ctx.fillStyle = "rgba(28,18,0,0.16)";
    ctx.filter = "blur(" + (10 * S) + "px)";
    roundRect(ctx, (projL - 14) * S, (labelCy - hsrc / 2 + yLift - 6) * S,
      (projR - projL + 28) * S, (hsrc + 18) * S, 10 * S);
    ctx.fill();
    ctx.restore();

    // wrap the label strip-by-strip around the cylinder
    const hlA = rot - 0.10, hlSig = 0.23, hlStr = 0.16;
    for (let i = 0; i < N; i++) {
      const a0 = rot - half + (i / N) * arc;
      const a1 = rot - half + ((i + 1) / N) * arc;
      const am = (a0 + a1) / 2;
      const su0 = (i / N) * sw, su1 = ((i + 1) / N) * sw;
      const ssw = Math.max(0.5, su1 - su0);
      const dxL = X(a0) * S, dxR = X(a1) * S;
      const dW = Math.max(0.6, dxR - dxL) + 0.7;
      const top = (labelCy - hsrc / 2 + curlOf(am)) * S;
      const dH = hsrc * S;

      ctx.drawImage(labelCanvas, su0, 0, ssw, sh, dxL, top, dW, dH);

      const shade = Math.pow(Math.max(0, Math.cos(am)), 1.25);
      const dk = (1 - shade) * 0.34;
      if (dk > 0.002) { ctx.fillStyle = "rgba(18,11,0," + dk.toFixed(3) + ")"; ctx.fillRect(dxL, top, dW, dH); }
      const hl = Math.exp(-((am - hlA) * (am - hlA)) / (2 * hlSig * hlSig)) * hlStr;
      if (hl > 0.002) { ctx.fillStyle = "rgba(255,251,240," + hl.toFixed(3) + ")"; ctx.fillRect(dxL, top, dW, dH); }
    }

    // hairline edge shadows along top & bottom curves
    ctx.lineWidth = Math.max(1, 1.4 * S);
    for (const sign of [-1, 1]) {
      ctx.beginPath();
      for (let i = 0; i <= N; i++) {
        const a = rot - half + (i / N) * arc;
        const x = X(a) * S;
        const y = (labelCy + sign * (hsrc / 2) + curlOf(a)) * S;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(40,26,0,0.16)";
      ctx.stroke();
    }

    // darken the extreme wrap edges for roundness
    for (const sign of [-1, 1]) {
      const aE = rot + sign * half;
      const xE = X(aE) * S;
      const grad = ctx.createLinearGradient(xE - sign * 22 * S, 0, xE, 0);
      grad.addColorStop(0, "rgba(15,9,0,0)");
      grad.addColorStop(1, "rgba(15,9,0,0.20)");
      const yTop = (labelCy - hsrc / 2 + curlOf(aE)) * S;
      ctx.fillStyle = grad;
      ctx.fillRect(Math.min(xE - sign * 22 * S, xE), yTop, 22 * S, hsrc * S);
    }
  }

  // Human-readable + coded positioning index.
  function describe(pos, S, prof) {
    if (prof && prof.type === "panel") {
      const pct = Math.round(pos.topMM);
      return { code: "P" + pct, detail: pct + "% · " + S.pos_centred };
    }
    const top = Math.round(pos.topMM);
    const rot = Math.round(pos.rotDeg);
    const centre = top + Math.round(LABEL_H_MM / 2);
    const hTxt = rot === 0 ? S.pos_centred
      : (rot > 0 ? S.pos_right + " " + rot + "°" : S.pos_left + " " + (-rot) + "°");
    const code = "V" + top + " H" + (rot >= 0 ? "+" : "") + rot;
    const detail = String(S.detail || "")
      .replace("{top}", top).replace("{centre}", centre).replace("{h}", hTxt);
    return { code, detail };
  }

  // English fallback strings.
  const SIM_DEF = {
    idx_tag: "POSITIONING INDEX",
    centre: "Center", high: "High", low: "Low",
    height: "Height below rim", rotation: "Wrap rotation", mm: "mm",
    position: "Label position",
    pos_centred: "centered", pos_right: "right", pos_left: "left",
    detail: "Top edge {top} mm below rim · center {centre} mm · {h}",
    cap1: "Standard 20 L pail · PP / PCR · Ø 299.5 mm · H 403 mm",
    cap1m: "Standard 18 L tin-plate pail · Ø 284 / 273 mm · H 340 mm",
    cap1r: "Rectangular tin can · tinplate · label on front face",
    cap1g: "Round tinplate paint can · gold · cylindrical body",
    cap1p: "3.5 L plastic pail · PP / PCR · Ø 180.3 mm · H 169.8 mm",
    cap1d: "200 L steel drum · Ø 57–59 cm · H 88–89 cm",
    cap2: "16 × 10 cm label · cylindrical wrap · datum: top rim",
    cap2r: "16 × 10 cm label · front-face perspective map",
    ov_render: "Rendering label on bucket…",
    ov_error: "Preview unavailable",
  };

  // ── Component ─────────────────────────────────────────────────────────────
  function BucketLabelSim({ getSrc, sig, lang, productCode, part }) {
    const canvasRef = useRef(null);
    const labelBmp = useRef(null);      // cached rasterised flat label
    const bucketRef = useRef(null);
    const rafRef = useRef(0);
    const seq = useRef(0);
    const [status, setStatus] = useState("idle"); // idle | rendering | ready | error

    const prof = useMemo(() => bucketFor(productCode, part), [productCode, part]);
    const geo = useMemo(() => derive(prof), [prof]);
    const RH = 1180;
    const cw = Math.round(prof.SW * RH / prof.SH);

    const [pos, setPos] = useState(() => geo.presets[0].pos);
    const posRef = useRef(pos);
    posRef.current = pos;

    // localized strings (follow the selected system language)
    const L = (lang || "en").toLowerCase();
    const S = Object.assign({}, SIM_DEF,
      (window.TS_I18N && window.TS_I18N[L] && window.TS_I18N[L].templates && window.TS_I18N[L].templates.sim) || {});

    // recentre the label when the container profile changes
    useEffect(() => { setPos(geo.presets[0].pos); /* eslint-disable-next-line */ }, [prof.id]);

    const paint = useCallback((p) => {
      const canvas = canvasRef.current, bmp = labelBmp.current, bk = bucketRef.current;
      if (!canvas || !bmp || !bk) return;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => compose(canvas, bk, bmp, p || posRef.current, prof, geo));
    }, [prof, geo]);

    const capture = useCallback(async () => {
      const el = getSrc && getSrc();
      const canvas = canvasRef.current;
      if (!el || !canvas) return;
      const my = ++seq.current;
      setStatus((s) => (s === "ready" ? "ready" : "rendering"));
      try {
        const [h2c, bucket] = await Promise.all([ensureH2C(), ensureBucket(prof.src)]);
        bucketRef.current = bucket;
        if (my !== seq.current) return;
        // Capture an unscaled off-screen copy (the on-screen label may be
        // scaled down to fit a phone), at 1440 px wide.
        const label = window.TsExport
          ? await window.TsExport.capture(el, Object.assign(window.TsExport.specFor("label", el), { outW: 1440 }))
          : await h2c(el, { backgroundColor: "#ffffff", scale: 2, useCORS: true, logging: false });
        if (my !== seq.current) return;
        labelBmp.current = label;
        compose(canvas, bucket, label, posRef.current, prof, geo);
        setStatus("ready");
      } catch (e) {
        console.warn("Bucket sim render failed", e);
        setStatus("error");
      }
    }, [getSrc, prof, geo]);

    // recapture when the label content OR the container changes
    useEffect(() => {
      let cancelled = false;
      const id = setTimeout(() => {
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => { if (!cancelled) capture(); });
        } else capture();
      }, 360);
      return () => { cancelled = true; clearTimeout(id); };
      /* eslint-disable-next-line */
    }, [sig, prof.id]);

    // repaint on position change (cheap, uses cached bitmap)
    useEffect(() => { paint(pos); /* eslint-disable-next-line */ }, [pos]);

    const idx = describe(pos, S, prof);
    const isPanel = prof.type === "panel";
    const setTop = (v) => setPos((p) => ({ ...p, topMM: v }));
    const setRot = (v) => setPos((p) => ({ ...p, rotDeg: v }));
    const activePreset = geo.presets.find((pr) => pr.pos.topMM === Math.round(pos.topMM) && pr.pos.rotDeg === Math.round(pos.rotDeg));

    return (
      <div className="bl-sim">
        <div className="bl-sim__viewport">
          <canvas ref={canvasRef} className="bl-sim__canvas" width={cw} height={RH} />
          {status !== "ready" && (
            <div className={"bl-sim__overlay" + (status === "error" ? " is-error" : "")}>
              {status === "error" ? S.ov_error : S.ov_render}
            </div>
          )}
        </div>

        {/* Positioning index — the identifier for packing instructions */}
        <div className="bl-idx">
          <span className="bl-idx__tag">{S.idx_tag}</span>
          <span className="bl-idx__code">{idx.code}</span>
          <span className="bl-idx__detail">{idx.detail}</span>
        </div>

        {/* Manual position controls */}
        <div className="bl-ctl">
          <div className="bl-ctl__presets">
            {geo.presets.map((pr) => (
              <button key={pr.id}
                className={"bl-ctl__preset" + (activePreset && activePreset.id === pr.id ? " is-on" : "")}
                onClick={() => setPos(pr.pos)}>
                {pr.id} · {S[pr.key]}
              </button>
            ))}
          </div>
          <label className="bl-ctl__row">
            <span className="bl-ctl__l">{isPanel ? S.position : S.height}<em>{Math.round(pos.topMM)} {isPanel ? "%" : S.mm}</em></span>
            <input type="range" min={geo.topMin} max={geo.topMax} step={1}
              value={pos.topMM} onChange={(e) => setTop(parseInt(e.target.value, 10))} />
          </label>
          {!isPanel &&
            <label className="bl-ctl__row">
              <span className="bl-ctl__l">{S.rotation}<em>{Math.round(pos.rotDeg)}°</em></span>
              <input type="range" min={-ROT_MAX} max={ROT_MAX} step={1}
                value={pos.rotDeg} onChange={(e) => setRot(parseInt(e.target.value, 10))} />
            </label>
          }
        </div>

        <div className="bl-sim__cap">
          <span>{S[prof.capKey]}</span>
          <span className="bl-sim__cap-note">{isPanel ? (S.cap2r || S.cap2) : S.cap2}</span>
        </div>
      </div>
    );
  }

  window.BucketLabelSim = BucketLabelSim;
})();
