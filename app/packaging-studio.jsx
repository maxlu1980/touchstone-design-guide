/* Touchstone Packaging Studio
   Iridescent ultra-realistic 3D-perspective sim driven by pointer.
   Tweaks expose almost every visual variable.                            */

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ─── Iridescent palettes ───────────────────────────────────────────────
const IRID_PALETTES = {
  goldOilSlick: ["#ECB000", "#FEE680", "#FEF3B8", "#B47C01", "#3E2D01", "#ECB000"],
  arcticPearl:  ["#FFFFFF", "#CFE7F2", "#E5C9F0", "#F8E2C0", "#C8E6C9", "#FFFFFF"],
  copperFire:   ["#ECB000", "#D09600", "#A83232", "#876003", "#FEE680", "#ECB000"],
  brandTight:   ["#ECB000", "#FEF3B8", "#FFFFFF", "#FEE680", "#ECB000"],
};

// ─── Family preset → label artwork ─────────────────────────────────────
const FAMILY_PRESETS = {
  WATERPROOF: { code: "SM-2420", name: "Sealing Membrane", color: "#ECB000", textColor: "#000000", chinese: "防水膜系統" },
  INJECTION:  { code: "UT-230",  name: "Injection Resin",  color: "#3E2D01", textColor: "#ECB000", chinese: "灌注樹脂" },
  FLOORING:   { code: "FL-1500", name: "Industrial Floor", color: "#FEF3B8", textColor: "#3E2D01", chinese: "工業地坪" },
  SPORTS:     { code: "SP-7000", name: "Sports Surface",   color: "#000000", textColor: "#ECB000", chinese: "運動場面層" },
};

// ─── Tweak defaults ────────────────────────────────────────────────────
const STUDIO_DEFAULTS = {
  // View
  rotY: 0, rotX: 0, perspective: 2200, tiltAmount: 12, autoRotate: false,
  // Material
  iridescence: 0.55, palette: "goldOilSlick", noiseAmount: 0.18, baseGloss: 0.85,
  // Lighting
  hotspotSize: 38, hotspotIntensity: 0.95, hotspotHue: 42, ambient: 0.10, rimLight: 0.45,
  // Label
  labelColor: "#ECB000", labelTextColor: "#000000", labelOpacity: 1, labelHeight: 42, showLabel: true, showCap: false,
  // Scene
  background: "studio", showReflection: true, vignette: 0.55,
  // Content
  family: "WATERPROOF", productCode: "SM-2420", headline: "Sealing Membrane", volume: "20 L",
};

// ─── Studio component ──────────────────────────────────────────────────
function PackagingStudio({ t }) {
  const [s, setS] = useState(STUDIO_DEFAULTS);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.45, active: false });
  const stageRef = useRef(null);
  const rafRef = useRef(0);
  const targetRef = useRef({ x: 0.5, y: 0.45 });

  // Smooth pointer with rAF damping
  useEffect(() => {
    const tick = () => {
      setPointer((p) => {
        const dx = targetRef.current.x - p.x;
        const dy = targetRef.current.y - p.y;
        return { x: p.x + dx * 0.12, y: p.y + dy * 0.12, active: p.active };
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // Auto-rotate
  useEffect(() => {
    if (!s.autoRotate) return;
    const id = setInterval(() => {
      const t = performance.now() / 4000;
      targetRef.current = { x: 0.5 + Math.sin(t) * 0.3, y: 0.45 + Math.cos(t * 0.7) * 0.15 };
    }, 50);
    return () => clearInterval(id);
  }, [s.autoRotate]);

  const onMove = (e) => {
    const r = stageRef.current.getBoundingClientRect();
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    targetRef.current = {
      x: Math.max(0, Math.min(1, (cx - r.left) / r.width)),
      y: Math.max(0, Math.min(1, (cy - r.top) / r.height)),
    };
    setPointer((p) => ({ ...p, active: true }));
  };
  const onLeave = () => { targetRef.current = { x: 0.5, y: 0.45 }; setPointer((p) => ({ ...p, active: false })); };

  // Apply preset
  const applyPreset = (key) => {
    const p = FAMILY_PRESETS[key];
    setS((cur) => ({ ...cur, family: key, productCode: p.code, headline: p.name, labelColor: p.color, labelTextColor: p.textColor }));
  };
  // Apply product from catalog dropdown
  const applyProduct = (id) => {
    const p = window.TS_PRODUCT_BY_ID?.[id];
    if (!p) return;
    setS((cur) => ({
      ...cur,
      family: p.family,
      productCode: p.id,
      headline: p.name,
      volume: p.volume,
      labelColor: p.color || "#ECB000",
      labelTextColor: p.textOnColor || "#000000",
    }));
  };
  const update = (k, v) => setS((cur) => ({ ...cur, [k]: v }));
  const reset = () => setS(STUDIO_DEFAULTS);

  // Derived
  const tx = (pointer.x - 0.5) * 2;  // -1..1
  const ty = (pointer.y - 0.5) * 2;
  const tiltY = tx * s.tiltAmount;
  const tiltX = -ty * s.tiltAmount * 0.6;
  const palette = IRID_PALETTES[s.palette];

  const sceneBg = {
    studio:  "radial-gradient(ellipse at 50% 60%, #1d1410 0%, #060403 70%, #000 100%)",
    paper:   "radial-gradient(ellipse at 50% 60%, #fbf7ee 0%, #ece4d2 60%, #d9cfb5 100%)",
    gold:    "radial-gradient(ellipse at 50% 60%, #ecb000 0%, #d09600 60%, #876003 100%)",
    brown:   "radial-gradient(ellipse at 50% 60%, #3E2D01 0%, #3e2d01 60%, #000000 100%)",
  }[s.background];

  // Naming convention helper (see CLAUDE.md):
  //   <product_article_code>_<print_type>_<lang>_<media>_<audience>_<name>_<YYYYMMDD>
  const buildPackagingStem = (media, audience, namePart) => {
    const code = String(s.productCode || "GEN").replace(/[^A-Za-z0-9-]+/g, "").toUpperCase() || "GEN";
    const lang = (typeof document !== "undefined" && document.documentElement.lang || "en").toUpperCase();
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    const ymd = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
    return `${code}_Offset_${lang}_${media}_${audience}_${namePart}_${ymd}`;
  };

  // PNG capture (DOM -> canvas via foreignObject)
  const capture = async () => {
    const el = stageRef.current;
    const stem = buildPackagingStem("Packaging", "Internal", "BucketRender");
    const filename = `${stem}.png`;
    const fallback = () => window.AssetGen?.download(stem, "png",
      { family: s.family || "BRAND" });
    if (!el) { fallback(); return; }
    const { width, height } = el.getBoundingClientRect();
    const html = new XMLSerializer().serializeToString(el);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width*2}" height="${height*2}" viewBox="0 0 ${width} ${height}"><foreignObject width="100%" height="100%">${html.replace(/<img([^>]*)>/g,'<img$1/>')}</foreignObject></svg>`;
    let didDownload = false;
    try {
      const blob = new Blob([svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      const timeout = setTimeout(() => { if (!didDownload) { URL.revokeObjectURL(url); fallback(); } }, 4000);
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const c = document.createElement("canvas");
          c.width = width * 2; c.height = height * 2;
          const ctx = c.getContext("2d");
          ctx.fillStyle = "#000"; ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(img, 0, 0);
          c.toBlob((b) => {
            clearTimeout(timeout);
            if (b && b.size > 1024) {
              didDownload = true;
              const a = document.createElement("a");
              a.href = URL.createObjectURL(b);
              a.download = filename;
              document.body.appendChild(a); a.click(); a.remove();
            } else { fallback(); }
            URL.revokeObjectURL(url);
          });
        } catch (_) { clearTimeout(timeout); URL.revokeObjectURL(url); fallback(); }
      };
      img.onerror = () => { clearTimeout(timeout); URL.revokeObjectURL(url); fallback(); };
      img.src = url;
    } catch (e) { console.warn("Capture failed; falling back", e); fallback(); }
  };

  return (
    <section className="studio">
      {/* Stage */}
      <div className="studio__stage-wrap">
        <div
          ref={stageRef}
          className="studio__stage"
          style={{ background: sceneBg, perspective: `${s.perspective}px` }}
          onMouseMove={onMove}
          onTouchMove={onMove}
          onMouseLeave={onLeave}
          onTouchEnd={onLeave}
        >
          {/* Studio noise texture (page-level grain over scene) */}
          <div className="studio__bg-noise" style={{ opacity: s.noiseAmount * 0.4 }} />

          {/* Vignette */}
          <div className="studio__vignette" style={{ opacity: s.vignette }} />

          {/* Subject */}
          <div
            className="pkg"
            style={{
              transform: `translate(-50%, -50%) rotateX(${tiltX}deg) rotateY(${tiltY + s.rotY}deg) rotateZ(${s.rotX}deg)`,
            }}
          >
            <BucketLayer s={s} pointer={pointer} palette={palette} />
            {s.showCap && <CapLayer s={s} pointer={pointer} palette={palette} />}

            {/* Reflection */}
            {s.showReflection && (
              <div className="pkg__reflection" aria-hidden="true">
                <BucketLayer s={s} pointer={pointer} palette={palette} mirror />
              </div>
            )}
          </div>

          {/* Floor light */}
          <div className="studio__floor" style={{ opacity: s.background === "studio" ? 1 : 0.4 }} />

          {/* HUD */}
          <div className="studio__hud">
            <span className="studio__hud-eyebrow">{t.packaging.eyebrow}</span>
            <span className="studio__hud-code">{s.productCode}</span>
          </div>
          <div className="studio__hud studio__hud--right">
            <span className="studio__hud-meta">XYZ · {tiltY.toFixed(0)}°·{tiltX.toFixed(0)}°</span>
            <span className="studio__hud-meta">PALETTE · {s.palette}</span>
          </div>
        </div>

        <div className="studio__actionbar">
          <button className="ts-btn" onClick={reset}>{t.packaging.reset}</button>
          <button className="ts-btn ts-btn--gold" onClick={capture}>{t.packaging.capture}</button>
          <button className="ts-btn ts-btn--ghost" onClick={() => {
            const stem = buildPackagingStem("Dieline", "Spec", "PackagingDieline");
            window.AssetGen?.download(stem, "pdf",
              { family: s.family || "PACKAGING" });
          }}>{t.packaging.generate}</button>
        </div>
      </div>

      {/* Tweaks */}
      <aside className="studio__tweaks" aria-label={t.common.tweaks}>
        <header className="studio__tweaks-h">
          <span className="ts-eyebrow">{t.common.tweaks}</span>
          <span className="ts-spine">PACKAGING · 20 L · 18-LH CAP</span>
        </header>

        <Group title={t.packaging.preset}>
          <Field label="Product">
            <select className="ts-input" value={s.productCode} onChange={(e) => applyProduct(e.target.value)}>
              {(window.TS_PRODUCTS || []).map((p) => (
                <option key={p.id} value={p.id}>{p.id} — {p.name}</option>
              ))}
            </select>
          </Field>
          <div className="chips">
            {Object.keys(FAMILY_PRESETS).map((k) => (
              <button key={k} className={"chip" + (s.family === k ? " is-on" : "")} onClick={() => applyPreset(k)}>
                {t.packaging["preset_" + k.toLowerCase()] || k}
              </button>
            ))}
          </div>
        </Group>

        <Group title={t.packaging.tweaks_label}>
          <Field label={t.packaging.product_code}>
            <input className="ts-input" value={s.productCode} onChange={(e) => update("productCode", e.target.value)} />
          </Field>
          <Field label={t.packaging.headline}>
            <input className="ts-input" value={s.headline} onChange={(e) => update("headline", e.target.value)} />
          </Field>
          <Field label={t.packaging.volume}>
            <input className="ts-input" value={s.volume} onChange={(e) => update("volume", e.target.value)} />
          </Field>
          <Field label={t.packaging.label_color}>
            <Swatches value={s.labelColor} onChange={(v) => update("labelColor", v)} options={["#ECB000", "#3E2D01", "#FEF3B8", "#000000", "#FFFFFF", "#B47C01"]} />
          </Field>
          <Field label="Text">
            <Swatches value={s.labelTextColor} onChange={(v) => update("labelTextColor", v)} options={["#000000", "#ECB000", "#FEF3B8", "#FFFFFF"]} />
          </Field>
          <Slider label="Height" value={s.labelHeight} min={20} max={60} step={1} onChange={(v) => update("labelHeight", v)} />
          <Slider label="Opacity" value={s.labelOpacity} min={0} max={1} step={0.01} onChange={(v) => update("labelOpacity", v)} />
          <Toggle label="Show label" on={s.showLabel} onChange={(v) => update("showLabel", v)} />
          <Toggle label="Show cap detail" on={s.showCap} onChange={(v) => update("showCap", v)} />
        </Group>

        <Group title={t.packaging.tweaks_view}>
          <Slider label="Yaw" value={s.rotY} min={-30} max={30} step={1} onChange={(v) => update("rotY", v)} />
          <Slider label="Roll" value={s.rotX} min={-15} max={15} step={1} onChange={(v) => update("rotX", v)} />
          <Slider label="Tilt strength" value={s.tiltAmount} min={0} max={30} step={1} onChange={(v) => update("tiltAmount", v)} />
          <Slider label="Perspective" value={s.perspective} min={800} max={4000} step={50} onChange={(v) => update("perspective", v)} />
          <Toggle label="Auto rotate" on={s.autoRotate} onChange={(v) => update("autoRotate", v)} />
        </Group>

        <Group title={t.packaging.tweaks_material}>
          <Slider label="Iridescence" value={s.iridescence} min={0} max={1} step={0.01} onChange={(v) => update("iridescence", v)} />
          <Field label="Palette">
            <div className="chips">
              {Object.keys(IRID_PALETTES).map((k) => (
                <button key={k} className={"chip chip--swatch" + (s.palette === k ? " is-on" : "")} onClick={() => update("palette", k)}>
                  <span className="chip__strip" style={{ background: `linear-gradient(90deg, ${IRID_PALETTES[k].join(",")})` }} />
                  {k}
                </button>
              ))}
            </div>
          </Field>
          <Slider label="Gloss" value={s.baseGloss} min={0} max={1} step={0.01} onChange={(v) => update("baseGloss", v)} />
          <Slider label="Noise" value={s.noiseAmount} min={0} max={0.6} step={0.01} onChange={(v) => update("noiseAmount", v)} />
        </Group>

        <Group title={t.packaging.tweaks_lighting}>
          <Slider label="Hotspot size" value={s.hotspotSize} min={10} max={80} step={1} onChange={(v) => update("hotspotSize", v)} />
          <Slider label="Hotspot intensity" value={s.hotspotIntensity} min={0} max={1.4} step={0.01} onChange={(v) => update("hotspotIntensity", v)} />
          <Slider label="Hotspot hue" value={s.hotspotHue} min={0} max={360} step={1} onChange={(v) => update("hotspotHue", v)} />
          <Slider label="Ambient" value={s.ambient} min={0} max={0.5} step={0.01} onChange={(v) => update("ambient", v)} />
          <Slider label="Rim light" value={s.rimLight} min={0} max={1} step={0.01} onChange={(v) => update("rimLight", v)} />
        </Group>

        <Group title={t.packaging.tweaks_scene}>
          <Field label="Background">
            <div className="chips">
              {["studio", "paper", "gold", "brown"].map((k) => (
                <button key={k} className={"chip" + (s.background === k ? " is-on" : "")} onClick={() => update("background", k)}>{k}</button>
              ))}
            </div>
          </Field>
          <Slider label="Vignette" value={s.vignette} min={0} max={1} step={0.01} onChange={(v) => update("vignette", v)} />
          <Toggle label="Reflection" on={s.showReflection} onChange={(v) => update("showReflection", v)} />
        </Group>
      </aside>
    </section>
  );
}

// ─── Bucket layer ──────────────────────────────────────────────────────
function BucketLayer({ s, pointer, palette, mirror }) {
  const px = pointer.x * 100;
  const py = pointer.y * 100;
  const irid = s.iridescence;
  const labelStart = 50;
  const labelEnd = labelStart + s.labelHeight;

  // iridescent — angular conic following pointer angle
  const angle = Math.atan2(pointer.y - 0.5, pointer.x - 0.5) * (180 / Math.PI);
  const conic = `conic-gradient(from ${angle}deg at ${px}% ${py}%, ${palette.join(",")})`;

  // hotspot — radial spec following pointer
  const hotspotColor = `hsla(${s.hotspotHue}, 90%, 78%, ${s.hotspotIntensity})`;
  const hot = `radial-gradient(circle at ${px}% ${py}%, ${hotspotColor} 0%, hsla(${s.hotspotHue},90%,70%,${s.hotspotIntensity*0.55}) ${s.hotspotSize*0.35}%, transparent ${s.hotspotSize}%)`;

  // rim light — left/right edges
  const rim = `linear-gradient(90deg, rgba(255,235,180,${s.rimLight*0.8}) 0%, transparent 14%, transparent 86%, rgba(255,235,180,${s.rimLight*0.8}) 100%)`;

  return (
    <div className={"bucket" + (mirror ? " bucket--mirror" : "")}>
      <img className="bucket__photo" src="assets/packaging-bucket-cropped.jpg" alt="Touchstone 20L bucket" draggable={false} />

      {/* AMBIENT lift over photo — neutralizes black background */}
      <div className="bucket__lift" style={{ opacity: s.ambient * 1.6 }} />

      {/* Iridescent oil-slick on bright areas, masked by photo luminance via blend mode */}
      <div className="bucket__irid" style={{ background: conic, opacity: irid, mixBlendMode: "color-dodge" }} />
      <div className="bucket__irid bucket__irid--soft" style={{ background: conic, opacity: irid * 0.45, mixBlendMode: "soft-light" }} />

      {/* LABEL band */}
      {!mirror && s.showLabel && (
        <div
          className="bucket__label"
          style={{
            top: `${labelStart}%`,
            height: `${s.labelHeight}%`,
            background: s.labelColor,
            color: s.labelTextColor,
            opacity: s.labelOpacity,
          }}
        >
          <div className="bucket__label-inner">
            <div className="bucket__label-spine"><span>TOUCHSTONE</span><span>{s.family}</span></div>
            <div className="bucket__label-code">{s.productCode}</div>
            <div className="bucket__label-name">{s.headline}</div>
            <div className="bucket__label-bottom">
              <div className="bucket__label-volume">{s.volume}</div>
              <div className="bucket__label-cn">{FAMILY_PRESETS[s.family]?.chinese || ""}</div>
            </div>
            <div className="bucket__label-rule" style={{ background: s.labelTextColor }} />
          </div>

          {/* iridescent on label too */}
          <div className="bucket__label-irid" style={{ background: conic, opacity: irid * 0.7, mixBlendMode: "overlay" }} />
          {/* hotspot on label */}
          <div className="bucket__label-hot" style={{ background: hot, opacity: s.hotspotIntensity * 0.7, mixBlendMode: "screen" }} />
        </div>
      )}

      {/* Specular hotspot reactive to pointer (over everything) */}
      <div className="bucket__hot" style={{ background: hot, mixBlendMode: "screen" }} />

      {/* Rim light */}
      <div className="bucket__rim" style={{ background: rim, mixBlendMode: "screen" }} />

      {/* Gloss film - vertical highlight strip */}
      <div className="bucket__gloss" style={{ opacity: s.baseGloss * 0.35 }} />

      {/* SVG noise (procedural) */}
      <svg className="bucket__noise" style={{ opacity: s.noiseAmount }} aria-hidden="true">
        <filter id="bn">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#bn)" />
      </svg>
    </div>
  );
}

// ─── Cap layer (small detail above) ────────────────────────────────────
function CapLayer({ s, pointer, palette }) {
  // Cap sits on top of bucket — already part of source bucket image,
  // we add a faint overlay with the same iridescent treatment for cohesion.
  const px = pointer.x * 100;
  const py = pointer.y * 100;
  const angle = Math.atan2(pointer.y - 0.5, pointer.x - 0.5) * (180 / Math.PI);
  const conic = `conic-gradient(from ${angle}deg at ${px}% ${py}%, ${palette.join(",")})`;
  return (
    <div className="cap">
      <img className="cap__photo" src="assets/packaging-cap-cropped.jpg" alt="" draggable={false} />
      <div className="cap__lift" style={{ opacity: s.ambient * 1.6 }} />
      <div className="cap__irid" style={{ background: conic, opacity: s.iridescence * 0.7, mixBlendMode: "color-dodge" }} />
      <div className="cap__hot" style={{
        background: `radial-gradient(circle at ${px}% ${py}%, hsla(${s.hotspotHue},90%,80%,${s.hotspotIntensity*0.9}) 0%, transparent ${s.hotspotSize*0.7}%)`,
        mixBlendMode: "screen"
      }} />
    </div>
  );
}

// ─── Tweak primitives ──────────────────────────────────────────────────
function Group({ title, children }) {
  return (
    <details open className="tweak-group">
      <summary>{title}</summary>
      <div className="tweak-group__body">{children}</div>
    </details>
  );
}
function Field({ label, children }) {
  return <label className="tweak-field"><span className="tweak-field__l">{label}</span>{children}</label>;
}
function Slider({ label, value, min, max, step, onChange }) {
  return (
    <label className="tweak-field tweak-field--slider">
      <span className="tweak-field__l">{label}<em>{typeof value === "number" ? (value % 1 === 0 ? value : value.toFixed(2)) : value}</em></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} />
    </label>
  );
}
function Toggle({ label, on, onChange }) {
  return (
    <button className={"tweak-toggle" + (on ? " is-on" : "")} onClick={() => onChange(!on)}>
      <span className="tweak-toggle__dot" />{label}
    </button>
  );
}
function Swatches({ value, onChange, options }) {
  return (
    <div className="swatches">
      {options.map((c) => (
        <button key={c} className={"swatch" + (value === c ? " is-on" : "")} style={{ background: c }} onClick={() => onChange(c)} aria-label={c} />
      ))}
    </div>
  );
}

window.PackagingStudio = PackagingStudio;
window.FAMILY_PRESETS = FAMILY_PRESETS;
