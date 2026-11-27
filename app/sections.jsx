/* Touchstone Design Guide — Sections (home/logo/color/type/imagery/templates/downloads/guidelines) */
const { useState: uS, useEffect: uE, useRef: uR, useMemo: uM, useLayoutEffect: uLE } = React;

// ── Brand tokens (mirrored from CSS for in-component use) ───────────────
const TS = {
  gold: "#ECB000", goldLight: "#FEF3B8", goldDark: "#B47C01",
  brown: "#3E2D01", brown900: "#000000", brown700: "#3E2D01",
  paper: "#FAF8F2", white: "#FFFFFF"
};

const GOLD_SCALE = ["100", "200", "300", "400", "500", "600", "700", "800"].map((k) => ({ k, v: getComputedStyle(document.documentElement).getPropertyValue(`--ts-gold-${k}`).trim() }));
const BROWN_SCALE = ["100", "200", "300", "400", "500", "600", "700", "800", "900"].map((k) => ({ k, v: getComputedStyle(document.documentElement).getPropertyValue(`--ts-olive-${k}`).trim() }));
const GRAY_SCALE = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"].map((k) => ({ k, v: getComputedStyle(document.documentElement).getPropertyValue(`--ts-gray-${k}`).trim() }));

// Per-template editor schemas — only show fields that actually appear on the artwork.
const FIELD_SCHEMAS = {
  t_specsheet: ["product_name", "subtitle"],
  t_brochure: [],
  t_businesscard: ["card_name", "card_title", "card_phone", "card_email", "card_qr"],
  t_letterhead: ["letter_date", "letter_ref", "letter_recipient", "letter_subject", "letter_body", "letter_signer", "letter_signer_title"],
  t_label20: [
  "label_family_short",
  "label_desc",
  "label_ratio",
  "label_part",
  "label_weight",
  "label_unit",
  "label_color",
  "label_qty",
  "label_made",
  "label_mfg",
  "label_mfg_addr",
  "label_dist",
  "label_dist_addr",
  "label_food_note",
  "label_shelf",
  "label_ghs",
  "date"]
};
const CARD_KEYS = new Set(["card_name", "card_title", "card_phone", "card_email", "card_qr"]);
const LETTER_KEYS = new Set(["letter_date", "letter_ref", "letter_recipient", "letter_subject", "letter_body", "letter_signer", "letter_signer_title"]);
const LABEL_KEYS = new Set(["label_family_short", "label_desc", "label_ratio", "label_part", "label_weight", "label_unit", "label_color", "label_qty", "label_made", "label_mfg", "label_mfg_addr", "label_dist", "label_dist_addr", "label_food_note", "label_shelf", "label_ghs"]);
const TEMPLATE_ONLY_KEYS = new Set([...CARD_KEYS, ...LETTER_KEYS, ...LABEL_KEYS]);
const MULTILINE_KEYS = new Set(["body", "letter_body", "label_mfg_addr", "label_dist_addr"]);
function visibleFieldKeys(kind, fields) {
  if (FIELD_SCHEMAS[kind]) return FIELD_SCHEMAS[kind];
  // Default schemas exclude template-only fields so they don't pollute other editors.
  return Object.keys(fields).filter((k) => !TEMPLATE_ONLY_KEYS.has(k) && k.charAt(0) !== "_");
}
const NO_PRODUCT_KINDS = new Set(["t_businesscard", "t_letterhead", "t_studio", "t_invitation"]);

// ─────────────────────────────────────────────────────────────── HOME ──
function HomeSection({ t, go }) {
  const [headline, sub] = t.home.title.split("\n");
  const MI = (t.ui && t.ui.map) || {};
  return (
    <div className="page page--home">
      <header className="hero">
        <div className="hero__bg" />
        <div className="hero__grain" />
        <div className="hero__inner">
          <div className="ts-spine hero__spine">
            <span>{t.descriptor}</span>
            <span>{t.common.version}</span>
          </div>
          <div className="hero__col">
            <span className="ts-eyebrow hero__eyebrow">{t.home.eyebrow}</span>
            <h1 className="hero__title">
              <span>{headline}</span>
              <span>{sub}</span>
            </h1>
            <p className="hero__lede">{t.home.lede}</p>
            <div className="hero__cta">
              <button className="ts-btn ts-btn--gold" onClick={() => go("logo")}>{t.home.cta_browse} →</button>
            </div>
          </div>
        </div>
        <div className="hero__stats">
          <Stat n={t.home.stat1_n} l={t.home.stat1_l} />
          <Stat n={t.home.stat2_n} l={t.home.stat2_l} />
          <Stat n={t.home.stat3_n} l={t.home.stat3_l} />
        </div>
      </header>

      <section className="shortcuts">
        <div className="shortcuts__head">
          <span className="ts-eyebrow">{t.home.shortcuts}</span>
          <hr className="ts-rule-gold" />
        </div>
        <div className="shortcuts__grid">
          <Shortcut to="downloads" go={go} t={t.home.sc1_t} d={t.home.sc1_d} icon="vendor" />
          <Shortcut to="templates" go={go} t={t.home.sc2_t} d={t.home.sc2_d} icon="market" />
          <Shortcut to="templates" go={go} t={t.home.sc3_t} d={t.home.sc3_d} icon="eng" />
        </div>
      </section>

      <section className="map">
        <div className="map__head">
          <span className="ts-eyebrow">{t.common.system_map || "SYSTEM MAP"}</span><hr className="ts-rule-gold" />
        </div>
        <div className="map__grid">
          {[
          { k: "logo", n: "01", title: t.nav.logo, items: MI.logo || ["Wordmark", "Monogram", "Mono · dark/light", "Clear-space", "Don't-do"] },
          { k: "color", n: "02", title: t.nav.color, items: MI.color || ["4 official Pantones", "Gold scale", "Olive scale", "Neutral grey scale", "Build values"] },
          { k: "type", n: "03", title: t.nav.type, items: MI.type || ["Display · Georgia", "UI · Helvetica Neue", "Five-step scale", "Spine label", "Eyebrow caps"] },
          { k: "imagery", n: "04", title: t.nav.imagery, items: MI.imagery || ["Hero photography", "Application shots", "Product still-life", "Mood reference"] },
          { k: "templates", n: "05", title: t.nav.templates, items: MI.templates || ["Brochure · spec sheet", "Letterhead · cards", "Social · email sig", "Packing label · dieline"] },
          { k: "downloads", n: "06", title: t.nav.downloads, items: MI.downloads || ["AI · EPS · SVG", "PNG · JPG", "PDF · DOCX · PPTX", "Filter by family"] },
          { k: "guidelines", n: "07", title: t.nav.guidelines, items: MI.guidelines || ["Who can use", "Don'ts", "Approval flow", "Versioning"] }].
          map((s) =>
          <article key={s.k} className="map__card" onClick={() => go(s.k)}>
              <div className="map__num">{s.n}</div>
              <div className="map__title">{s.title}</div>
              <ul className="map__items">{s.items.map((i, n) => <li key={n}>{i}</li>)}</ul>
              <div className="map__arrow">→</div>
            </article>
          )}
        </div>
      </section>
    </div>);

}
function Stat({ n, l }) {return <div className="stat"><div className="stat__n">{n}</div><div className="stat__l">{l}</div></div>;}
function Shortcut({ to, go, t, d, icon }) {
  return (
    <button className="shortcut" onClick={() => go(to)}>
      <ShortIcon kind={icon} />
      <div className="shortcut__t">{t}</div>
      <div className="shortcut__d">{d}</div>
      <div className="shortcut__a">→</div>
    </button>);

}
function ShortIcon({ kind }) {
  const stroke = "var(--ts-gold-700)";
  const common = { width: 28, height: 28, fill: "none", stroke, strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };
  if (kind === "vendor") return <svg {...common}><path d="M3 8 L21 8 L21 20 L3 20 Z" /><path d="M3 8 L7 4 L17 4 L21 8" /><path d="M9 14 H15" /></svg>;
  if (kind === "market") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></svg>;
  return <svg {...common}><path d="M4 20l8-16 8 16Z" /><path d="M9 14h6" /></svg>;
}

// ─────────────────────────────────────────────────────────────── LOGO ──
function LogoSection({ t }) {
  return (
    <Page eyebrow={t.descriptor} title={t.logo.title} lede={t.logo.lede} spine={t.nav.logo}>
      <div className="logo-grid">
        <article className="logo-card logo-card--lg">
          <header><span className="ts-eyebrow">01 · {t.logo.primary}</span></header>
          <div className="logo-card__hero" style={{ background: TS.paper }}>
            <img src="assets/logo-full-wordmark.jpg" alt="Touchstone wordmark" />
          </div>
          <footer className="logo-card__foot">
            <span className="ts-mono">logo-full-wordmark · JPG · PNG · SVG · EPS · AI</span>
            <DownloadCluster name="logo-wordmark" formats={["png", "svg", "eps", "ai", "pdf"]} />
          </footer>
        </article>

        <article className="logo-card">
          <header><span className="ts-eyebrow">02 · {t.logo.mark}</span></header>
          <div className="logo-card__hero" style={{ background: TS.paper }}>
            <img src="assets/logo-mark-transparent.png" alt="Touchstone monogram" />
          </div>
          <footer className="logo-card__foot">
            <span className="ts-mono">logo-mark · PNG · SVG · EPS · AI</span>
            <DownloadCluster name="logo-mark" formats={["png", "svg", "eps", "ai"]} />
          </footer>
        </article>

        <article className="logo-card">
          <header><span className="ts-eyebrow">03 · {t.logo.mono_dark}</span></header>
          <div className="logo-card__hero" style={{ background: TS.brown900 }}>
            <img src="assets/logo-mark-transparent.png" alt="" style={{ filter: "grayscale(1) brightness(2.5) contrast(1.2)" }} />
          </div>
          <footer className="logo-card__foot">
            <span className="ts-mono">mono-light-on-dark</span>
            <DownloadCluster name="logo-mono-dark" formats={["png", "svg", "eps"]} />
          </footer>
        </article>

        <article className="logo-card">
          <header><span className="ts-eyebrow">04 · {t.logo.mono_light}</span></header>
          <div className="logo-card__hero" style={{ background: TS.gold }}>
            <img src="assets/logo-mark-transparent.png" alt="" style={{ filter: "grayscale(1) brightness(0.05) contrast(2)" }} />
          </div>
          <footer className="logo-card__foot">
            <span className="ts-mono">mono-dark-on-gold</span>
            <DownloadCluster name="logo-mono-light" formats={["png", "svg", "eps"]} />
          </footer>
        </article>

        <article className="logo-card logo-card--rule">
          <header><span className="ts-eyebrow">05 · {t.logo.clearspace}</span></header>
          <div className="logo-card__hero" style={{ background: TS.paper, position: "relative" }}>
            <div className="cs-grid" />
            <img src="assets/logo-mark-transparent.png" alt="" style={{ position: "relative", zIndex: 1 }} />
          </div>
          <footer className="logo-card__foot">
            <span className="ts-body-sm" style={{ color: "var(--ts-fg-muted)" }}>{t.logo.clearspace_d}</span>
          </footer>
        </article>

        <article className="logo-card logo-card--rule">
          <header><span className="ts-eyebrow">06 · {t.logo.minsize}</span></header>
          <div className="logo-card__hero logo-card__hero--minsize" style={{ background: TS.paper }}>
            <div className="ms-stack">
              <img src="assets/logo-mark-transparent.png" alt="" style={{ width: 32 }} />
              <img src="assets/logo-mark-transparent.png" alt="" style={{ width: 56 }} />
              <img src="assets/logo-mark-transparent.png" alt="" style={{ width: 96 }} />
            </div>
          </div>
          <footer className="logo-card__foot"><span className="ts-body-sm" style={{ color: "var(--ts-fg-muted)" }}>{t.logo.minsize_d}</span></footer>
        </article>
      </div>

      <section className="donts">
        <div className="donts__head"><span className="ts-eyebrow">07 · {t.logo.donts}</span><hr className="ts-rule-gold" /></div>
        <div className="donts__grid">
          {[
          { k: "d1", style: { filter: "hue-rotate(120deg)" } },
          { k: "d2", style: { filter: "drop-shadow(0 0 0 #000) drop-shadow(0 0 0 #000)" }, outline: true },
          { k: "d3", style: { transform: "scaleX(1.4) scaleY(0.7)" } },
          { k: "d4", style: { filter: "drop-shadow(0 8px 14px rgba(0,0,0,.5))" } },
          { k: "d5", style: { transform: "rotate(-12deg)" } },
          { k: "d6", crowded: true }].
          map((d, i) =>
          <div key={i} className="dont">
              <div className="dont__hero">
                {d.crowded ?
              <div style={{ position: "relative", display: "flex", gap: 6, alignItems: "center" }}>
                    <div style={{ width: 60, height: 40, background: "#a83232" }} />
                    <img src="assets/logo-mark-transparent.png" alt="" style={{ width: 50 }} />
                    <div style={{ width: 60, height: 40, background: "#1f5e91" }} />
                  </div> :

              <img src="assets/logo-mark-transparent.png" alt="" style={{ width: 80, ...d.style, ...(d.outline ? { WebkitTextStroke: "2px #000" } : {}) }} />
              }
              </div>
              <div className="dont__cross">✕</div>
              <div className="dont__l">{t.logo[d.k]}</div>
            </div>
          )}
        </div>
      </section>
    </Page>);

}

// ───────────────────────────────────────────────────────────── COLOR ──
function ColorSection({ t }) {
  const [copied, setCopied] = uS("");
  const copy = (v) => {navigator.clipboard?.writeText(v);setCopied(v);setTimeout(() => setCopied(""), 1200);};

  return (
    <Page eyebrow={t.descriptor} title={t.color.title} lede={t.color.lede} spine={t.nav.color}>
      <section className="color-primary">
        <div className="color-primary__head"><span className="ts-eyebrow">01 · {t.color.primaries}</span><hr className="ts-rule-gold" /></div>
        <div className="color-primary__grid color-primary__grid--quad">
          <PrimaryCard name="Touchstone Gold" hex="#ECB000" cmyk="C0 M30 Y100 K0" pantone="PANTONE 131 C" rgb="236 176 0" copy={copy} copied={copied} fg="#3E2D01" ui={t.ui} />
          <PrimaryCard name="Light Yellow" hex="#FEDA48" cmyk="C0 M14 Y75 K0" pantone="PANTONE 129 C" rgb="254 218 72" copy={copy} copied={copied} fg="#3E2D01" ui={t.ui} />
          <PrimaryCard name="Dark Ochre" hex="#B47C01" cmyk="C20 M50 Y100 K15" pantone="PANTONE 1395 C" rgb="180 124 1" copy={copy} copied={copied} fg="#FEF3B8" ui={t.ui} />
          <PrimaryCard name="Touchstone Olive" hex="#3E2D01" cmyk="C40 M50 Y100 K70" pantone="PANTONE BLACK 4 C" rgb="62 45 1" copy={copy} copied={copied} fg="#FEDA48" ui={t.ui} />
        </div>
      </section>

      <section className="color-scale">
        <div className="color-scale__head"><span className="ts-eyebrow">02 · {t.color.goldscale}</span><hr className="ts-rule-gold" /></div>
        <div className="scale-row">
          {GOLD_SCALE.map((c) => <ScaleCell key={c.k} k={c.k} v={c.v} prefix="gold" copy={copy} copied={copied} fg={parseInt(c.k) >= 500 ? "#000000" : "#000000"} />)}
        </div>
      </section>

      <section className="color-scale">
        <div className="color-scale__head"><span className="ts-eyebrow">03 · {t.color.brownscale}</span><hr className="ts-rule-gold" /></div>
        <div className="scale-row">
          {BROWN_SCALE.map((c) => <ScaleCell key={c.k} k={c.k} v={c.v} prefix="olive" copy={copy} copied={copied} fg={parseInt(c.k) >= 400 ? "#FEF3B8" : "#3E2D01"} />)}
        </div>
      </section>

      <section className="color-scale">
        <div className="color-scale__head"><span className="ts-eyebrow">04 · {t.color.grayscale}</span><hr className="ts-rule-gold" /></div>
        <div className="scale-row">
          {GRAY_SCALE.map((c) => <ScaleCell key={c.k} k={c.k} v={c.v} prefix="gray" copy={copy} copied={copied} fg={parseInt(c.k) >= 400 ? "#FEF3B8" : "#000000"} />)}
        </div>
      </section>
    </Page>);

}
function PrimaryCard({ name, hex, cmyk, pantone, rgb, copy, copied, fg, ui }) {
  const U = ui || {};
  return (
    <article className="primary-card" style={{ background: hex, color: fg }}>
      <div className="primary-card__top">
        <div className="primary-card__name">{name}</div>
        <button className="primary-card__copy" onClick={() => copy(hex)}>{copied === hex ? "✓ " + (U.copied || "Copied") : U.copy_hex || "Copy HEX"}</button>
      </div>
      <div className="primary-card__hex">{hex}</div>
      <dl className="primary-card__build">
        <div><dt>RGB</dt><dd>{rgb}</dd></div>
        <div><dt>CMYK</dt><dd>{cmyk}</dd></div>
        <div><dt>PANTONE</dt><dd>{pantone}</dd></div>
      </dl>
    </article>);

}
function ScaleCell({ k, v, prefix, copy, copied, fg }) {
  return (
    <button className="scale-cell" style={{ background: v, color: fg }} onClick={() => copy(v)}>
      <span className="scale-cell__k">{prefix}-{k}</span>
      <span className="scale-cell__v">{copied === v ? "✓" : v}</span>
    </button>);

}

// ─────────────────────────────────────────────────────────────── TYPE ──
function TypeSection({ t }) {
  const U = t.ui || {};
  const roles = U.type_roles || ["Display / cover / product code", "Section heads", "Body", "Secondary / UI", "Spine / micro-caps"];
  return (
    <Page eyebrow={t.descriptor} title={t.type.title} lede={t.type.lede} spine={t.nav.type}>
      <section className="type-block">
        <div className="type-block__head"><span className="ts-eyebrow">01 · {t.type.display}</span><hr className="ts-rule-gold" /></div>
        <div className="type-specimen">
          <div className="type-specimen__char">Tt</div>
          <div className="type-specimen__sample" style={{ fontFamily: "var(--ts-font-display)", fontWeight: 700, fontSize: 64, lineHeight: 1.05 }}>
            {t.type.sample_display.split("\n").map((l, i) => <div key={i}>{l}</div>)}
          </div>
        </div>
      </section>

      <section className="type-block">
        <div className="type-block__head"><span className="ts-eyebrow">02 · {t.type.ui}</span><hr className="ts-rule-gold" /></div>
        <div className="type-specimen type-specimen--sans">
          <div className="type-specimen__char" style={{ fontFamily: "var(--ts-font-sans)", fontWeight: 700 }}>Aa</div>
          <p className="type-specimen__body">{t.type.sample_body}</p>
        </div>
      </section>

      <section className="type-block">
        <div className="type-block__head"><span className="ts-eyebrow">03 · {t.type.scale}</span><hr className="ts-rule-gold" /></div>
        <table className="type-scale">
          <tbody>
            {[
            { px: 32, role: roles[0], family: "Georgia", w: 700 },
            { px: 24, role: roles[1], family: "Georgia", w: 700 },
            { px: 16, role: roles[2], family: "Helvetica Neue", w: 400 },
            { px: 14, role: roles[3], family: "Helvetica Neue", w: 400 },
            { px: 10, role: roles[4], family: "Helvetica Neue", w: 700 }].
            map((r) =>
            <tr key={r.px}>
                <td className="ts-mono" style={{ width: 64 }}>{r.px} px</td>
                <td><span style={{ fontFamily: r.family === "Georgia" ? "var(--ts-font-display)" : "var(--ts-font-sans)", fontSize: r.px, fontWeight: r.w, textTransform: r.px === 10 ? "uppercase" : "none", letterSpacing: r.px === 10 ? "0.12em" : 0 }}>{U.type_sample || "Durable waterproofing · Touchstone · TOUCHSTONE"}</span></td>
                <td className="ts-body-sm" style={{ color: "var(--ts-fg-muted)" }}>{r.role}</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </Page>);

}

// ────────────────────────────────────────────────────────────── IMAGERY ──
function ImagerySection({ t }) {
  const U = t.ui || {};
  const DO = U.img_do || ["Real materials — concrete, tile, steel, water.", "Directional, single-source light.", "Negative space; let one subject lead.", "Warm shadows, gold specular highlights."];
  const DONT = U.img_dont || ["Saturated blues or purple-tinted shadows.", "Bright, even, \"stock-photo cheerful\" lighting.", "Hand-drawn illustration or 3D render clip-art.", "Filters, gradients used as decoration, or texture overlays on photography."];
  return (
    <Page eyebrow={t.descriptor} title={t.imagery.title} lede={t.imagery.lede} spine={t.nav.imagery}>
      <div className="imagery-grid">
        <figure className="imagery-card imagery-card--hero">
          <img src="assets/hero-cinematic.png" alt="" loading="lazy" />
          <figcaption>{U.img_hero || "HERO · Cinematic, low-key, directional light"}</figcaption>
        </figure>
        <figure className="imagery-card imagery-card--mood">
          <div className="imagery-card__mood">
            <div className="mood-band mood-band--gold" />
            <div className="mood-band mood-band--brown" />
            <div className="mood-band mood-band--cream" />
          </div>
          <figcaption>{U.img_grade || "GRADE · Warm gold highlights · deep brown shadows"}</figcaption>
        </figure>
      </div>

      <aside className="imagery-rules">
        <div className="ts-eyebrow">{t.common.do_label || "DO"}</div>
        <ul>{DO.map((x, i) => <li key={i}>{x}</li>)}</ul>
        <div className="ts-eyebrow">{t.common.dont_label || "DON'T"}</div>
        <ul>{DONT.map((x, i) => <li key={i}>{x}</li>)}</ul>
      </aside>
    </Page>);

}

// ──────────────────────────────────────────────────────────── TEMPLATES ──
// File names follow CLAUDE.md:
//   <product_article_code>_<print_type>_<lang>_<media>_<audience>_<name>_<YYYYMMDD>
const TEMPLATE_NAMING = {
  brochure: { printType: "Offset", media: "Brochure", audience: "Spec", name: "ProductBrochure" },
  specsheet: { printType: "Digital", media: "Datasheet", audience: "Engineer", name: "TDS" },
  letterhead: { printType: "Laser", media: "Letterhead", audience: "Internal", name: "Letter" },
  businesscard: { printType: "Offset", media: "Card", audience: "Sales", name: "BusinessCard" },
  label20: { printType: "Label", media: "Label", audience: "EndUser", name: "BucketLabel20L" },
  studio: { printType: "Digital", media: "Social", audience: "EndUser", name: "Social" },
  invitation: { printType: "Digital", media: "Invitation", audience: "Distributor", name: "Invitation" }
};
// Which page surfaces each template exports, and how they are sized.
const EXPORT_KIND = { t_brochure: "a4", t_specsheet: "a4", t_word: "a4", t_letterhead: "a4", t_businesscard: "card", t_label20: "label", t_studio: "studio", t_invitation: "invite" };
const EXPORT_SEL = { a4: ".tp.tp--a4", card: ".tp.tp--card", label: ".tp.tp--label", studio: ".tp.tp--studio", invite: ".tp.tp--invite" };

function exportStem(active, f, lang, el) {
  const E = window.TsExport;
  const kind = String(active || "").replace(/^t_/, "");
  const meta = TEMPLATE_NAMING[kind] || { printType: "Digital", media: "Web", audience: "Internal", name: kind || "Template" };
  const safe = (v) => String(v || "").replace(/[^A-Za-z0-9]+/g, "");
  if (active === "t_studio" || active === "t_invitation") {
    const ds = el ? el.dataset : {};
    const mkt = (active === "t_studio" ? window.SS_MARKETS : window.IS_MARKETS || []).find((m) => m.id === ds.market);
    const L = (E && E.MARKET_LANG[ds.market]) || (E ? E.langCode(lang) : "EN");
    const mcode = mkt ? mkt.code : String(ds.market || "XX").toUpperCase();
    let name = meta.name, code = "GEN", media = meta.media, printType = meta.printType;
    if (active === "t_studio") {
      const plat = (window.SS_PLATFORMS || []).find((x) => x.id === ds.platform);
      name = `Social-${plat ? safe(plat.label) + "-" + safe(plat.sub) : "Asset"}-${mcode}`;
      code = ds.product || "GEN";
    } else {
      const fmt = (window.IS_FORMATS || []).find((x) => x.id === ds.format);
      const ev = (window.IS_EVENTS || []).find((x) => x.id === ds.event);
      name = `Invitation-${ev ? safe(ev.label) : "Event"}-${fmt ? safe(fmt.label) : "Format"}-${mcode}`;
      if (fmt && fmt.group === "PRINT") { media = "Card"; }
      else if (fmt && fmt.id === "banner") { media = "Email"; }
    }
    return E.stem({ code, printType, lang: L, media, audience: meta.audience, name });
  }
  const code = NO_PRODUCT_KINDS.has(active) ? "GEN" : f.product_code;
  let name = meta.name;
  const part = String(f.label_part || "").trim().toUpperCase();
  if (active === "t_label20" && (part === "A" || part === "B")) name += "-Part" + part;
  return E.stem({ code, printType: meta.printType, lang: E.langCode(lang), media: meta.media, audience: meta.audience, name });
}

// Localised export button labels and hints.
const EXPORT_UI = {
  en: { print: "Print · vector PDF", pdf: "Download a print-resolution PDF — works on phones, tablets and computers", printHint: "Open the print dialog to save a text-selectable vector PDF (best on a computer)", doc: "Download an editable Word document (.docx)", html: "Download a single self-contained HTML file", png: "Download a PNG at the platform's native resolution" },
  zh: { print: "列印・向量 PDF", pdf: "下載印刷解析度 PDF——手機、平板、電腦皆可使用", printHint: "開啟列印對話框，另存為可選取文字的向量 PDF（建議使用電腦）", doc: "下載可編輯的 Word 文件（.docx）", html: "下載單一、可離線開啟的 HTML 檔", png: "以平台原生解析度下載 PNG" },
  ja: { print: "印刷・ベクター PDF", pdf: "印刷解像度の PDF をダウンロード（スマホ・タブレット・PC 対応）", printHint: "印刷ダイアログを開き、文字を選択できるベクター PDF として保存（PC 推奨）", doc: "編集可能な Word 文書（.docx）をダウンロード", html: "単一ファイルの HTML（オフライン表示可）をダウンロード", png: "各プラットフォームのネイティブ解像度で PNG をダウンロード" },
  vi: { print: "In · PDF vector", pdf: "Tải PDF độ phân giải in — dùng được trên điện thoại, máy tính bảng và máy tính", printHint: "Mở hộp thoại in để lưu PDF vector có thể chọn chữ (nên dùng máy tính)", doc: "Tải tài liệu Word có thể chỉnh sửa (.docx)", html: "Tải một tệp HTML độc lập (mở được khi ngoại tuyến)", png: "Tải PNG theo độ phân giải gốc của nền tảng" },
  ms: { print: "Cetak · PDF vektor", pdf: "Muat turun PDF resolusi cetakan — berfungsi pada telefon, tablet dan komputer", printHint: "Buka dialog cetak untuk menyimpan PDF vektor yang teksnya boleh dipilih (terbaik pada komputer)", doc: "Muat turun dokumen Word boleh sunting (.docx)", html: "Muat turun satu fail HTML lengkap (boleh dibuka luar talian)", png: "Muat turun PNG pada resolusi asal platform" }
};
const exportUI = (lang) => EXPORT_UI[String(lang || "en").slice(0, 2)] || EXPORT_UI.en;

// Neutral sample content for the card and letter, per language. Swapped on a
// language change only while the user has not typed over it.
const SAMPLE_CONTACT = {
  en: { card_name: "Alex Chen", card_title: "Sales Manager", letter_recipient: "Ms. Lin, Procurement Department, ABC Construction Co., Ltd.", letter_subject: "Quotation for waterproofing materials", letter_body: "Thank you for your enquiry. Please find our quotation and the technical data sheets attached.\nWe would be glad to arrange a site visit or a product demonstration at your convenience.", letter_signer: "Alex Chen", letter_signer_title: "Sales Manager" },
  zh: { card_name: "陳大文", card_title: "業務經理", letter_recipient: "ABC 營造股份有限公司 採購部 林小姐", letter_subject: "防水材料報價", letter_body: "感謝貴公司來函詢價，隨函檢附報價單及產品技術資料表，敬請參閱。\n如需安排現場勘查或產品示範，歡迎隨時與我們聯繫。", letter_signer: "陳大文", letter_signer_title: "業務經理" },
  ja: { card_name: "陳 大文", card_title: "営業マネージャー", letter_recipient: "ABC建設株式会社 購買部 林様", letter_subject: "防水材のお見積りについて", letter_body: "このたびはお問い合わせいただき誠にありがとうございます。お見積書と製品の技術資料を添付いたしますので、ご査収ください。\n現場調査や製品デモのご希望がございましたら、お気軽にお申し付けください。", letter_signer: "陳 大文", letter_signer_title: "営業マネージャー" },
  vi: { card_name: "Trần Minh An", card_title: "Trưởng phòng kinh doanh", letter_recipient: "Bà Lâm, Phòng Mua hàng, Công ty TNHH Xây dựng ABC", letter_subject: "Báo giá vật liệu chống thấm", letter_body: "Cảm ơn Quý công ty đã quan tâm. Chúng tôi xin gửi kèm báo giá và phiếu kỹ thuật sản phẩm để Quý công ty tham khảo.\nChúng tôi sẵn sàng sắp xếp khảo sát hiện trường hoặc trình diễn sản phẩm theo thời gian thuận tiện của Quý công ty.", letter_signer: "Trần Minh An", letter_signer_title: "Trưởng phòng kinh doanh" },
  ms: { card_name: "Ahmad Faizal", card_title: "Pengurus Jualan", letter_recipient: "Puan Lim, Jabatan Perolehan, ABC Construction Sdn. Bhd.", letter_subject: "Sebut harga bahan kalis air", letter_body: "Terima kasih atas pertanyaan tuan/puan. Bersama-sama ini kami lampirkan sebut harga dan lembaran data teknikal produk untuk rujukan.\nKami sedia mengatur lawatan tapak atau demonstrasi produk pada masa yang sesuai.", letter_signer: "Ahmad Faizal", letter_signer_title: "Pengurus Jualan" }
};
const DATE_LOCALE = { en: "en-GB", zh: "zh-TW", ja: "ja-JP", vi: "vi-VN", ms: "ms-MY" };
function longDate(lang, d) {
  try { return new Intl.DateTimeFormat(DATE_LOCALE[lang] || "en-GB", { year: "numeric", month: "long", day: "numeric" }).format(d || new Date()); }
  catch (e) { return (d || new Date()).toISOString().slice(0, 10); }
}
function shortDate(lang, d) {
  try { return new Intl.DateTimeFormat(DATE_LOCALE[lang] || "en-GB", { year: "numeric", month: "2-digit", day: "2-digit" }).format(d || new Date()); }
  catch (e) { return (d || new Date()).toISOString().slice(0, 10); }
}

// ── Template drafts ──────────────────────────────────────────────────────
// Everything typed in the template editors is kept in this browser and comes
// back after a language switch, a template switch, leaving the page or a reload.
//   g  contact, letter and label-date fields shared by every product
//   p  product wording per product + language          ("UT-230|zh")
//   l  bucket-label fields per product + part + language ("UT-501::A|vi")
//   s  edited TDS sections per product + language
//   ui last template, product and label selection
const DRAFT_KEY = "ts.tmpl.drafts.v1";
const BLEED_KINDS = new Set(["t_brochure", "t_businesscard", "t_label20", "t_invitation"]);
const DOC_KINDS = new Set(["t_brochure", "t_specsheet", "t_letterhead", "t_businesscard", "t_label20"]);
const DOC_LANGS = ["en", "zh", "ja", "vi", "ms"];
const TsDrafts = (() => {
  let d = null, timer = null;
  const fresh = () => ({ g: {}, p: {}, l: {}, s: {}, ui: {} });
  function load() {
    if (d) return d;
    let x = null;
    try { x = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null"); } catch (e) { x = null; }
    d = fresh();
    if (x && typeof x === "object") Object.keys(d).forEach((k) => { if (x[k] && typeof x[k] === "object") d[k] = x[k]; });
    return d;
  }
  function flush() { clearTimeout(timer); timer = null; try { localStorage.setItem(DRAFT_KEY, JSON.stringify(load())); } catch (e) {} }
  function save() { clearTimeout(timer); timer = setTimeout(flush, 250); }
  try { window.addEventListener("pagehide", flush); } catch (e) {}
  return { load, save, flush };
})();
window.TsDrafts = TsDrafts;
const GLOBAL_DRAFT_KEYS = new Set([...CARD_KEYS, ...LETTER_KEYS, "author", "batch", "date"]);
const DEFAULT_WEBSITE = "https://www.touchstonepaintgroup.com";
const SESSION_BATCH = "TS-" + Date.now().toString().slice(-6);
const SESSION_REF = "TS-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-01";
const flatText = (s) => String(s || "").replace(/\n/g, " ").replace(/\s+/g, " ").trim();
const DEFAULT_LABEL_SEL = { code: "UT-1006", part: "" };
function normLabelSel(sel) {
  const code = sel && LABEL20_CODES.indexOf(sel.code) >= 0 ? sel.code : DEFAULT_LABEL_SEL.code;
  const isPart = LABEL20_PART_CODES.indexOf(code) >= 0;
  const part = isPart ? (String(sel && sel.part || "").toUpperCase() === "B" ? "B" : "A") : "";
  return { code, part };
}
function templateDefaults(id, L, part) {
  const p = window.TS_PRODUCT_BY_ID?.[id] || {};
  const loc = (window.TsProductText && window.TsProductText.get(id, L)) || p;
  return {
    product_code: p.id || id,
    product_name: flatText(loc.name || p.name),
    family: p.family || "",
    title: loc.headline || p.headline || "",
    subtitle: loc.subheadline || p.subheadline || "",
    body: loc.description || p.description || "",
    volume: p.volume || "",
    ...buildLabelDefaults(p, L, part || ""),
    ...(SAMPLE_CONTACT[L] || SAMPLE_CONTACT.en),
    card_phone: "+886 3 349 1199",
    card_email: "touchstone@touchstone-paint.com",
    card_qr: DEFAULT_WEBSITE,
    letter_date: longDate(L),
    letter_ref: SESSION_REF,
    author: "TOUCHSTONE",
    date: shortDate(L),
    batch: SESSION_BATCH
  };
}
const draftScope = (k, id, L, part) =>
  GLOBAL_DRAFT_KEYS.has(k) ? ["g", null] :
  LABEL_KEYS.has(k) ? ["l", id + "::" + (part || "") + "|" + L] :
  ["p", id + "|" + L];

function TemplatesSection({ t, lang: langProp }) {
  const lang = langProp || typeof document !== "undefined" && (document.documentElement.getAttribute("data-ui-lang") || "en") || "en";
  const cats = [
  { key: "cat_print", items: ["t_brochure", "t_specsheet", "t_letterhead", "t_businesscard", "t_label20"] },
  { key: "cat_digital", items: ["t_studio", "t_invitation"] }];


  const dr = TsDrafts.load();
  const UI_L = (lang || "en").toLowerCase();
  const [rev, setRev] = uS(0);
  const bump = () => { TsDrafts.save(); setRev((n) => n + 1); };

  // Active template and product selections, restored from the last visit.
  const ALL_KINDS = cats.reduce((a, c) => a.concat(c.items), []);
  const [active, setActiveRaw] = uS(() => ALL_KINDS.indexOf(dr.ui.active) >= 0 ? dr.ui.active : "t_specsheet");
  const setActive = (k) => { dr.ui.active = k; TsDrafts.save(); setActiveRaw(k); };
  const mainId = window.TS_PRODUCT_BY_ID?.[dr.ui.main] ? dr.ui.main : window.TS_PRODUCT_BY_ID?.["UT-230"] ? "UT-230" : window.TS_PRODUCTS?.[0]?.id;
  // The pail label has its own product list. It follows the main product when
  // that product has a 20 L label; otherwise it shows its own last choice and
  // never changes the product used by the other templates.
  const labelSel = (() => {
    const own = normLabelSel(dr.ui.label);
    if (LABEL20_CODES.indexOf(mainId) >= 0) return normLabelSel({ code: mainId, part: own.code === mainId ? own.part : "" });
    return own;
  })();
  const isLabel = active === "t_label20";
  // Content language of the documents: follows the interface unless the
  // user picks another one (e.g. a Chinese interface producing a Vietnamese TDS).
  const docPref = DOC_LANGS.indexOf(dr.ui.docLang) >= 0 ? dr.ui.docLang : "";
  const L0 = DOC_KINDS.has(active) && docPref ? docPref : UI_L;
  const setDocLang = (v) => { dr.ui.docLang = v || ""; bump(); };
  const curId = isLabel ? labelSel.code : mainId;
  const curPart = isLabel ? labelSel.part : "";
  const pk = curId + "|" + L0, lk = curId + "::" + curPart + "|" + L0;

  const fields = uM(() => {
    const P = dr.p[pk] || {}, LB = dr.l[lk] || {};
    return { ...templateDefaults(curId, L0, curPart), ...dr.g, ...P, ...LB,
      _nameEdited: "product_name" in P, _subEdited: "subtitle" in P };
    /* eslint-disable-next-line */}, [curId, curPart, L0, rev]);

  // Record one field: equal to the default → no override; anything else
  // (including an empty value) is kept.
  const setField = (k, v) => {
    const def = templateDefaults(curId, L0, curPart)[k];
    const [bucket, key] = draftScope(k, curId, L0, curPart);
    const tgt = bucket === "g" ? dr.g : dr[bucket][key] || (dr[bucket][key] = {});
    if (v === def) delete tgt[k]; else tgt[k] = v;
    if (key && !Object.keys(tgt).length) delete dr[bucket][key];
    bump();
  };
  const update = (k) => (e) => setField(k, e.target.value);
  const editedKeys = (keys) => keys.filter((k) => {
    const [bucket, key] = draftScope(k, curId, L0, curPart);
    const src = bucket === "g" ? dr.g : dr[bucket][key] || {};
    return Object.prototype.hasOwnProperty.call(src, k);
  });
  const restoreKeys = (keys) => {
    keys.forEach((k) => {
      const [bucket, key] = draftScope(k, curId, L0, curPart);
      const tgt = bucket === "g" ? dr.g : dr[bucket][key];
      if (tgt) delete tgt[k];
      if (key && tgt && !Object.keys(tgt).length) delete dr[bucket][key];
    });
    bump();
  };

  // TDS sections: the edited copy for this product + language, else rebuilt.
  const tdsSections = uM(() => {
    if (Array.isArray(dr.s[pk])) return dr.s[pk];
    const p = window.TS_PRODUCT_BY_ID?.[curId];
    return p && window.TdsClassic ? window.TdsClassic.buildSections(p, window.TS_I18N?.[L0] || t, L0) || [] : [];
    /* eslint-disable-next-line */}, [pk, rev]);
  const setTdsSections = (next) => { dr.s[pk] = next; bump(); };
  const resetTds = () => { delete dr.s[pk]; delete dr.p[pk]; bump(); };

  // Product pickers. An explicit choice is remembered for next time.
  const chooseMain = (id) => { dr.ui.main = id; bump(); };
  const chooseLabel = (code, part) => {
    dr.ui.label = normLabelSel({ code, part });
    if (window.TS_PRODUCT_BY_ID?.[code]) dr.ui.main = code;
    bump();
  };
  const labelFallback = isLabel && LABEL20_CODES.indexOf(mainId) < 0 ? mainId : null;

  // Print-ready PDF (3 mm bleed + crop marks) for offset / flexo / label work.
  const bleedOn = !!dr.ui.bleed && BLEED_KINDS.has(active);
  const setBleed = (on) => { dr.ui.bleed = !!on; bump(); };

  // One entry point for every export button.
  const runExport = (fmt, btn) => {
    const E = window.TsExport;
    const kind = EXPORT_KIND[active];
    const root = document.querySelector(".tmpl-canvas");
    if (!E || !kind || !root) return;
    let els = [...root.querySelectorAll(EXPORT_SEL[kind])];
    if (kind !== "a4" && kind !== "card") els = els.slice(0, 1);
    if (!els.length) return;
    const stemName = exportStem(active, fields, L0, els[0]);
    const contentLang = els[0].getAttribute("lang") || E.langBcp(L0);
    const pages = els.map((el) => ({ el, spec: E.specFor(kind, el, { lang: contentLang }) }));
    const p = window.TS_PRODUCT_BY_ID?.[fields.product_code] || {};
    const subject = NO_PRODUCT_KINDS.has(active) ? "Touchstone Paint Group" : `Touchstone ${p.id || ""} ${p.name || ""}`.trim();
    if (fmt === "print") { E.printVector({ pages, title: stemName, lang: contentLang }); return; }
    E.run(btn, fmt === "doc" ? "DOCX" : fmt.toUpperCase(), async (progress) => {
      if (fmt === "pdf") {
        const stemPdf = bleedOn ? stemName.replace(/_(\d{8})$/, "-Bleed3mm_$1") : stemName;
        await E.pdf({ pages, filename: stemPdf + ".pdf", title: stemPdf, subject, keywords: "Touchstone", lang: contentLang, onProgress: progress,
          quality: kind === "studio" || kind === "invite" ? 0.92 : 0.95, bleed: bleedOn ? { mm: 3 } : null });
      } else if (fmt === "png") {
        await E.png({ el: pages[0].el, spec: pages[0].spec, filename: stemName + ".png" });
      } else if (fmt === "html") {
        await E.html({ pages, filename: stemName + ".html", title: stemName, lang: contentLang });
      } else if (fmt === "doc") {
        const L = L0;
        const i18n = window.TS_I18N?.[L] || window.TS_I18N?.en || {};
        const rights = i18n.templates?.doc?.rights || "All rights reserved.";
        const copyright = `© ${new Date().getFullYear()} Touchstone Paint Group Ltd. ${rights}`;
        const addr = window.TS_TDS_ADDR?.[L] || window.TS_TDS_ADDR?.en || {};
        let blob;
        if (active === "t_letterhead") {
          const m = letterheadModel(fields, L);
          blob = await window.TsDocx.letter({ lang: L, addr: { ...addr, descriptor: m.descriptor }, labels: { date: m.LH.date, ref: m.LH.ref, to: m.LH.to, re: m.LH.re },
            date: m.date, ref: m.ref, recipient: m.recipient, subject: m.subject, bodyText: m.body, closing: m.LH.closing,
            signer: m.signer, signerTitle: m.signerTitle, copyright, title: stemName });
        } else {
          const tp = window.TdsClassic.titleParts(p, fields, L);
          blob = await window.TsDocx.tds({ lang: L, code: fields.product_code, name: tp.name, sub: tp.sub, sections: tdsSections, addr, copyright, title: stemName });
        }
        await E.save(blob, stemName + ".docx");
      }
    });
  };

  const formatsFor = (k) => ({
    t_brochure: ["pdf", "html"],
    t_specsheet: ["pdf", "doc", "html"],
    t_letterhead: ["doc", "pdf"],
    t_businesscard: ["pdf"],
    t_powerpoint: ["pdf"],
    t_word: ["doc", "pdf"],
    t_social_post: ["pdf"],
    t_social_story: ["pdf"],
    t_email_sig: ["html", "pdf"],
    t_studio: ["png", "pdf"],
    t_invitation: ["png", "pdf"],
    t_label20: ["pdf"]
  })[k] || ["pdf"];

  return (
    <Page eyebrow={t.descriptor} title={t.templates.title} lede={t.templates.lede} spine={t.nav.templates}>
      <div className="tmpl-shell">
        <aside className="tmpl-sidebar">
          {cats.map((c) =>
          <div key={c.key} className="tmpl-cat">
              <div className="ts-eyebrow tmpl-cat__h">{t.templates[c.key]}</div>
              <ul>
                {c.items.map((id) =>
              <li key={id}>
                    <button className={"tmpl-pick" + (active === id ? " is-on" : "")} onClick={() => setActive(id)}>
                      <span>{t.templates[id]}</span>
                      <span className="tmpl-pick__fmts">{formatsFor(id).join("·")}</span>
                    </button>
                  </li>
              )}
              </ul>
            </div>
          )}
        </aside>

        <div className="tmpl-main">
          <div className="tmpl-main__head">
            <div>
              <span className="ts-eyebrow">{t.common.preview_eyebrow || "PREVIEW"} · {t.templates[active]}</span>
              <h2 className="ts-h2" style={{ marginTop: 8 }}>{t.templates[active]}</h2>
              {DOC_KINDS.has(active) &&
              <label className="tmpl-doclang">
                  <span>{t.ui && t.ui.ed && t.ui.ed.doc_lang || "Document language"}</span>
                  <select className="ts-input" value={docPref} onChange={(e) => setDocLang(e.target.value)}>
                    <option value="">{(t.ui && t.ui.ed && t.ui.ed.doc_lang_auto || "Same as interface ({lang})").replace("{lang}", window.TS_I18N?.[UI_L]?.label || UI_L)}</option>
                    {DOC_LANGS.map((k) => <option key={k} value={k}>{window.TS_I18N?.[k]?.label || k}</option>)}
                  </select>
                </label>
              }
            </div>
            <div className="tmpl-main__actions">
              {formatsFor(active).map((f) =>
              <button key={f} type="button" className="ts-btn ts-btn--gold"
              title={exportUI(lang)[f] || ""}
              onClick={(e) => runExport(f, e.currentTarget)}>{f === "doc" ? "DOCX" : f.toUpperCase()}</button>
              )}
              <button type="button" className="ts-btn ts-btn--ghost ts-btn--print"
              title={exportUI(lang).printHint}
              onClick={(e) => runExport("print", e.currentTarget)}>{exportUI(lang).print}</button>
              {BLEED_KINDS.has(active) &&
              <label className="tmpl-bleed" title={t.ui && t.ui.ed && t.ui.ed.bleed_hint || ""}>
                  <input type="checkbox" checked={bleedOn} onChange={(e) => setBleed(e.target.checked)} />
                  <span>{t.ui && t.ui.ed && t.ui.ed.bleed || "Print-ready: 3 mm bleed + crop marks"}</span>
                </label>
              }
            </div>
          </div>

          <div className={"tmpl-canvas" + (FIT_KINDS.has(active) ? " tmpl-canvas--fit" : "")}
          lang={DOC_KINDS.has(active) ? window.TsExport ? window.TsExport.langBcp(L0) : L0 : undefined}>
            <FitBox enabled={FIT_KINDS.has(active)} watch={active}>
              <TemplatePreview
                kind={active}
                fields={fields}
                tdsSections={tdsSections}
                lang={DOC_KINDS.has(active) ? L0 : lang}
                uiLang={UI_L}
                onField={setField} />
            </FitBox>
          </div>

          {(active === "t_specsheet" || active === "t_word") && window.TdsClassic &&
          <window.TdsClassic.TdsSectionsEditor
            sections={tdsSections}
            setSections={setTdsSections}
            t={t}
            lang={lang}
            onResetFromProduct={resetTds} />

          }

          {active !== "t_studio" && active !== "t_invitation" && (() => {
            const ED = t.ui && t.ui.ed || {};
            const keys = visibleFieldKeys(active, fields);
            const edited = editedKeys(keys);
            const opts = label20Options();
            const labelOpt = opts.find((o) => o.code === labelSel.code && o.part === labelSel.part);
            return (
          <div className="tmpl-fields" data-comment-anchor="f0cddfcd8c-div-570-11">
            {!NO_PRODUCT_KINDS.has(active) &&
            <div className="tmpl-fields__head">
                <span className="ts-eyebrow tmpl-fields__h">{t.common.product_eyebrow || "PRODUCT"}</span>
                {isLabel ?
              <select className="ts-input tmpl-fields__product"
              value={labelSel.code + (labelSel.part ? "::" + labelSel.part : "")}
              onChange={(e) => { const [code, part] = e.target.value.split("::"); chooseLabel(code, part || ""); }}>
                  {opts.map((o) =>
                <option key={o.value} value={o.value}>{o.label}</option>
                )}
                </select> :
              <select className="ts-input tmpl-fields__product" value={mainId} onChange={(e) => chooseMain(e.target.value)}>
                  {(window.TS_PRODUCTS || []).map((p) =>
                <option key={p.id} value={p.id}>{p.id} — {p.name} · {p.family}</option>
                )}
                </select>
              }
              </div>
            }
            {labelFallback &&
            <p className="tmpl-fields__note" role="status">{(ED.label_fallback || "{code} has no 20 L pail label, so {label} is shown here.").replace("{code}", labelFallback).replace("{label}", labelOpt ? labelOpt.label.split(" — ")[0] : labelSel.code)}</p>
            }
            {isLabel &&
            <p className="tmpl-fields__note"><a className="tmpl-fields__link" href="Touchstone%2020L%20Bucket%20Labels.html" target="_blank" rel="noopener">{ED.label_sheet || "Vietnam distribution label sheet (17 labels) ↗"}</a></p>
            }
            {active === "t_brochure" && <p className="tmpl-fields__note">{ED.br_hint}</p>}
            {active === "t_specsheet" && <p className="tmpl-fields__note">{ED.tds_hint}</p>}
            {keys.length > 0 &&
            <div className="tmpl-fields__bar" style={{ marginTop: NO_PRODUCT_KINDS.has(active) ? 0 : 16 }}>
              <span className="ts-eyebrow tmpl-fields__h">
                {active === "t_businesscard" ? t.templates.fields.bcard_eyebrow || "CONTACT" :
                active === "t_letterhead" ? t.templates.fields.letter_eyebrow || "LETTER CONTENT" :
                t.common.fields_eyebrow || "FIELDS"}
              </span>
              <span className="tmpl-fields__saved">
                {edited.length > 0 && <b>{(ED.edited_n || "{n} edited").replace("{n}", edited.length)} · </b>}
                {ED.saved || "Edits are saved automatically in this browser."}
              </span>
              {edited.length > 0 && window.TsConfirmButton &&
              <window.TsConfirmButton className="ts-btn ts-btn--ghost-sm" onConfirm={() => restoreKeys(edited)} confirmText={ED.confirm_again || "Tap again to confirm"}>
                  {ED.restore || "Restore defaults"}
                </window.TsConfirmButton>
              }
            </div>
            }
            {keys.length > 0 &&
            <div className={`tmpl-fields__grid${active === "t_letterhead" ? " tmpl-fields__grid--letter" : ""}`}>
              {keys.map((k) =>
              <label key={k} className={`tweak-field${MULTILINE_KEYS.has(k) ? " tweak-field--wide" : ""}${edited.indexOf(k) >= 0 ? " is-edited" : ""}`}>
                  <span className="tweak-field__l">{t.templates.fields[k] || k}</span>
                  {MULTILINE_KEYS.has(k) ?
                <textarea className="ts-input" rows={k === "letter_body" ? 8 : 3} value={fields[k] == null ? "" : fields[k]} onChange={update(k)} /> :
                <input className="ts-input" value={fields[k] == null ? "" : fields[k]} onChange={update(k)} inputMode={k === "card_phone" ? "tel" : k === "card_email" ? "email" : k === "card_qr" ? "url" : undefined} />
                }
                </label>
              )}
            </div>
            }
          </div>);
          })()}
        </div>
      </div>
    </Page>);

}

function buildExport(kind, fmt, f) {
  // Build a faithful, readable text file payload for non-binary "downloads".
  const head = `TOUCHSTONE — ${kind} · ${fmt.toUpperCase()}\nGenerated: ${new Date().toISOString()}\n\n`;
  const body = Object.entries(f).map(([k, v]) => `${k.padEnd(14)}: ${v}`).join("\n");
  if (fmt === "html") {
    return `<!doctype html><meta charset="utf-8"><div style="font:14px Helvetica;color:#3e2d01"><strong style="color:#ecb000">${f.product_code}</strong> · ${f.product_name}<br>${f.author}</div>`;
  }
  if (fmt === "svg") {
    return `<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595 842" width="595" height="842"><rect width="595" height="842" fill="#faf8f2"/><rect x="48" y="48" width="120" height="3" fill="#ecb000"/><text x="48" y="120" font-family="Georgia" font-size="32" fill="#000000" font-weight="700">${f.product_code}</text><text x="48" y="160" font-family="Helvetica Neue" font-size="16" fill="#3e2d01">${f.product_name}</text><text x="48" y="200" font-family="Helvetica Neue" font-size="14" fill="#3e2d01">${f.body}</text></svg>`;
  }
  return head + body + `\n\n--- TOUCHSTONE BRAND · CIS-LOCKED ---\nThis file was generated by the Touchstone Design Guide.\nFonts: Georgia (display) · Helvetica Neue (UI).\nPrimaries: #ECB000 (gold) · #3E2D01 (brown).\n`;
}

// Document pages keep one fixed layout everywhere. On narrow screens the
// preview is scaled down visually (layout untouched) so it fits the width;
// exports always render from the unscaled page.
const FIT_KINDS = new Set(["t_brochure", "t_specsheet", "t_letterhead", "t_businesscard", "t_word"]);
function FitBox({ children, enabled, watch }) {
  const outer = uR(null), inner = uR(null);
  const [st, setSt] = uS({ s: 1, h: null });
  uE(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return;
    const measure = () => {
      if (!enabled) { setSt((c) => (c.s === 1 && c.h == null ? c : { s: 1, h: null })); return; }
      const avail = o.clientWidth;
      const natural = i.scrollWidth;
      const s = natural > avail + 1 ? Math.max(0.2, avail / natural) : 1;
      const h = s < 1 ? Math.ceil(i.offsetHeight * s) : null;
      setSt((c) => (Math.abs(c.s - s) < 0.002 && c.h === h ? c : { s, h }));
    };
    measure();
    if (typeof ResizeObserver === "undefined") { window.addEventListener("resize", measure); return () => window.removeEventListener("resize", measure); }
    const ro = new ResizeObserver(measure);
    ro.observe(o); ro.observe(i);
    return () => ro.disconnect();
  }, [enabled, watch]);
  const scaled = enabled && st.s < 1;
  return (
    <div ref={outer} className={"tmpl-fit" + (scaled ? " is-scaled" : "")} style={scaled ? { height: st.h } : undefined}>
      <div ref={inner} className="tmpl-fit__inner" style={scaled ? { transform: `scale(${st.s})` } : undefined}>{children}</div>
    </div>);
}

function TemplatePreview({ kind, fields: f, tdsSections, lang, uiLang, onField }) {
  if (kind === "t_brochure") {
    if (window.EditableBrochurePreview) return <window.EditableBrochurePreview f={f} lang={lang} uiLang={uiLang} />;
    return <BrochurePreview f={f} lang={lang} />;
  }
  if (kind === "t_specsheet") return <SpecPreview f={f} tdsSections={tdsSections} lang={lang} />;
  if (kind === "t_letterhead") return <LetterheadPreview f={f} lang={lang} uiLang={uiLang} />;
  if (kind === "t_businesscard") return <CardPreview f={f} lang={lang} uiLang={uiLang} onField={onField} />;
  if (kind === "t_powerpoint") return <SlidePreview f={f} lang={lang} />;
  if (kind === "t_word") return <SpecPreview f={f} tdsSections={tdsSections} lang={lang} />;
  if (kind === "t_studio") return window.SocialStudio ? <window.SocialStudio fields={f} lang={lang} /> : null;
  if (kind === "t_invitation") return window.InvitationStudio ? <window.InvitationStudio lang={lang} /> : null;
  if (kind === "t_social_post") return <SocialPreview f={f} lang={lang} square />;
  if (kind === "t_social_story") return <SocialPreview f={f} lang={lang} />;
  if (kind === "t_email_sig") return <SigPreview f={f} lang={lang} />;
  if (kind === "t_label20") return <LabelStudio f={f} lang={lang} />;
  return null;
}

// The eleven liquid-compound SKUs supplied in the standard 20 L pail. The
// Bucket-label (20 L) template + its on-bucket simulation are locked to this
// set (order preserved as provided).
const LABEL20_CODES = [
"UT-1006", "UT-1006I", "UT-202", "UT-202M", "KD-802",
"UT-100", "UT-100F", "UT-302", "UT-233", "SP-168", "WP-714",
"UT-1022M", "UT-1022T", "UT-501", "UT-501U", "DT-004", "DT-003A", "EP-700", "EP-703-8", "EP-6100", "EP-708", "UT-511"];

// Two-component SKUs that ship as Part A + Part B in different cans — these
// get explicit "PART A" / "PART B" entries in the bucket-label product list.
const LABEL20_PART_CODES = ["UT-501", "UT-501U", "DT-003A", "EP-700", "EP-703-8", "EP-6100", "EP-708", "UT-511"];

// Build the bucket-label product dropdown options, expanding the 2K SKUs into
// selectable PART A / PART B entries (value encodes "<code>::<part>").
function label20Options() {
  const out = [];
  LABEL20_CODES.forEach((id) => {
    const p = window.TS_PRODUCT_BY_ID && window.TS_PRODUCT_BY_ID[id];
    if (!p) return;
    if (LABEL20_PART_CODES.indexOf(id) >= 0) {
      out.push({ value: id + "::A", code: id, part: "A", label: id + " PART A — " + p.name });
      out.push({ value: id + "::B", code: id, part: "B", label: id + " PART B — " + p.name });
    } else {
      out.push({ value: id, code: id, part: "", label: id + " — " + p.name + " · " + p.family });
    }
  });
  return out;
}

function PageSurface({ children, ratio = "a4", page = 1, total = 1 }) {
  return (
    <div className={`tp tp--${ratio}`}>
      {children}
      <div className="tp__legal">
        <span>© {new Date().getFullYear()} Touchstone Paint Group Ltd. All rights reserved.</span>
        <span className="tp__legal-pg">{String(page).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </div>
    </div>);

}

function BrochurePreview({ f, lang }) {
  const L = (lang || "en").toLowerCase();
  const t = window.TS_I18N?.[L] || window.TS_I18N?.en || {};
  const tt = t.templates || {};
  const br = tt.brochure || {};
  const p = window.TS_PRODUCT_BY_ID?.[f.product_code] || {};
  const family = window.TsProductText ? window.TsProductText.family(p.family || f.family, L, true) : p.family || f.family;
  const P = window.TsProductText && window.TsProductText.get(f.product_code, L) || p;
  const lpick = (k) => P[k];
  const productHeadline = lpick("headline") || f.title || "";
  const productSubheadline = lpick("subheadline") || f.subtitle || "";
  const productDescription = lpick("description") || f.body || "";
  const applications = (lpick("applications") || []).slice(0, 6);
  const bd = window.TsBrochure && window.TsBrochure.get ? window.TsBrochure.get(f.product_code, L) : {};
  const spineSubject = bd.spine_subject || br.spine_subject || "Concrete, masonry and natural stone structures";
  const coverLede = bd.cover_lede || productSubheadline || br.cover_lede_fallback ||
  "Two-component, durable and flexible polyurethane resin for permanent sealing";
  const marketingTitle = bd.marketing_title || productHeadline || "";
  const derivedPillars = (lpick("features") || []).slice(0, 3).map((x) => {
    const m = x.match(/^([^—:.,(]+?)\s*[—:.,(](.*)$/);
    return m ? { title: m[1].trim(), desc: m[2].replace(/\)$/, "").trim() } : { title: x, desc: "" };
  });
  const pillars = bd.pillars && bd.pillars.length ? bd.pillars.slice(0, 3) : derivedPillars;
  const pageNum = (n) => `${String(n).padStart(2, "0")} / 04`;
  const descriptor = t.descriptor || "Professional building material manufacturer";
  const rights = tt.doc && tt.doc.rights || "All rights reserved.";
  const telLabel = br.tel_label || "TEL";
  const faxLabel = br.fax_label || "FAX";
  const telValue = br.tel_value || "+886-3-3491199";
  const faxValue = br.fax_value || "+886-3-3492299";
  const emailValue = br.email_value || "touchstone@touchstone-paint.com";
  const offices = [
  { t: br.office_tw || "Taiwan Headquarters",
    a: br.office_tw_addr || "No. 18, Ln. 949, Datong Rd., Guishan Dist., Taoyuan City 33348, Taiwan",
    p: `${telLabel} ${telValue} · ${faxLabel} ${faxValue}`,
    e: emailValue },
  { t: br.office_hk || "Hong Kong Branch",
    a: br.office_hk_addr || "Room C02, 12/F, Ka Wing Factory Building, 19–21 Ng Fong St., San Po Kong, Hong Kong" },
  { t: br.office_my || "Malaysia Branch",
    a: br.office_my_addr || "No. 72-1, Jalan PJU 1/3B, Sunway Mas Commercial Center, 47301, PJ, Selangor" },
  { t: br.office_vn || "Vietnam Branch",
    a: br.office_vn_addr || "Floor 14, Tower 1, Saigon Centre, 65 Le Loi St., Ben Nghe Ward, District 1, Ho Chi Minh City, Vietnam" }];

  const Band = () =>
  <header className="br-band">
      <div className="br-band__l">
        <img src="assets/logo-mark-transparent.png" alt="" className="br-band__logo" />
        <div className="br-band__brand">TOUCHSTONE<em>{descriptor}</em></div>
      </div>
      <span className="br-band__fam">{family}</span>
    </header>;

  const legalRights = br.legal_rights || rights;
  const Legal = ({ n }) =>
  <div className="tp__legal">
      <span>© {new Date().getFullYear()} Touchstone Paint Group Ltd. {legalRights}</span>
      <span className="tp__legal-pg">{f.product_code} · {pageNum(n)}</span>
    </div>;

  const pageWord = br.page_word || "page";
  const Spine = ({ pageNo }) =>
  <div className="br-mini-spine">
      <b className="br-mini-spine__n">{String(pageNo).padStart(2, "0")}</b>
      <span className="br-mini-spine__txt">{spineSubject} / {family}</span>
      <span className="br-mini-spine__code">{f.product_code} <em>{pageWord}</em></span>
    </div>;

  const codeKey = (f.product_code || "X").replace(/[^A-Za-z0-9_-]/g, "_");
  const slotId = `brochure-cover-${codeKey}`;
  const slotId2 = `brochure-page2-${codeKey}`;
  const slotId3 = `brochure-page3-${codeKey}`;
  const slotId4 = `brochure-page4-${codeKey}`;
  const ph2 = br.page2_image_placeholder || "Drop a product context photo · page 2 · JPG / PNG";
  const ph3 = br.page3_image_placeholder || "Drop an application or jobsite photo · page 3 · JPG / PNG";
  const ph4 = br.page4_image_placeholder || "Drop a facility, team or map photo · page 4 · JPG / PNG";
  const phCover = br.cover_image_placeholder || "Drop a hero photo · page 1 · JPG / PNG";
  const slotCaption = br.slot_caption || "Drag-and-drop or click to upload";
  const uploadHint = br.upload_hint || "Upload one JPG or PNG per page — each image is automatically integrated into that page's layout.";
  const uploadEyebrow = br.upload_eyebrow || "IMAGE UPLOADS · 4 PAGES";
  return (
    <div className="tds-doc">
      <aside className="br-upload-bar">
        <div className="br-upload-bar__head">
          <span className="ts-eyebrow">{uploadEyebrow}</span>
          <hr className="br-upload-bar__rule" />
        </div>
        <p className="br-upload-bar__copy">{uploadHint}</p>
        <ol className="br-upload-bar__legend">
          <li><b>01</b> {br.legend_cover || "Cover · full page"}</li>
          <li><b>02</b> {br.legend_product || "Product · bottom half"}</li>
          <li><b>03</b> {br.legend_apps || "Applications · wide strip"}</li>
          <li><b>04</b> {br.legend_global || "Global · central 30%"}</li>
        </ol>
      </aside>
      <div className="tp tp--a4 tds-page br-page br-page--cover">
        <Band />
        <div className="br-cover">
          <image-slot
            id={slotId}
            shape="rect"
            fit="cover"
            class="br-cover__slot"
            placeholder={phCover} />
          
          <div className="br-cover__shade" />
          <div className="br-cover__inner">
            <div className="br-cover__head">
              <span className="br-eyebrow">{family}</span>
            </div>
            <div className="br-cover__foot">
              <div className="br-cover__code">{p.id || f.product_code}</div>
              <hr className="br-cover__rule" />
              <p className="br-cover__lede">{coverLede}</p>
              <span className="br-cover__sub">{spineSubject}</span>
            </div>
          </div>
        </div>
        <Legal n={1} />
      </div>
      <div className="tp tp--a4 tds-page br-page">
        <Band />
        <div className="br-body">
          <div className="br-prod-code">{p.id || f.product_code}</div>
          <h1 className="br-prod-h1">{marketingTitle}</h1>
          <hr className="br-rule" />
          <p className="br-lede">{productDescription}</p>
          <div className="br-pillars">
            {pillars.map((b, i) =>
            <div key={i} className="br-pillar">
                <div className="br-pillar__desc">{b.desc}</div>
                <hr className="br-pillar__rule" />
                <div className="br-pillar__title">{b.title}</div>
              </div>
            )}
          </div>
          <figure className="br-slot-wrap br-slot-wrap--half">
            <image-slot
              id={slotId2}
              shape="rect"
              fit="contain"
              class="br-slot br-slot--half"
              placeholder={ph2} />
            
            <figcaption className="br-slot-cap">
              <span className="ts-mono">{slotCaption}</span>
              <span className="ts-mono br-slot-cap__pg">{f.product_code} · 02 / 04</span>
            </figcaption>
          </figure>
        </div>
        <Legal n={2} />
      </div>
      <div className="tp tp--a4 tds-page br-page">
        <Band />
        <div className="br-body">
          <h2 className="br-section-h">
            {br.h_water_1 || "Extreme watertightness"}<em>{br.h_water_2 || "for all your projects"}</em>
          </h2>
          <hr className="br-rule" />
          <figure className="br-slot-wrap br-slot-wrap--strip">
            <image-slot
              id={slotId3}
              shape="rect"
              fit="cover"
              class="br-slot br-slot--strip"
              placeholder={ph3} />
            
            <figcaption className="br-slot-cap">
              <span className="ts-mono">{slotCaption}</span>
              <span className="ts-mono br-slot-cap__pg">{f.product_code} · 03 / 04</span>
            </figcaption>
          </figure>
          <ul className="br-list br-list--apps">
            {applications.map((x, i) => <li key={i}>{x}</li>)}
          </ul>
          {bd.comparison && bd.comparison.rows &&
          <table className="br-cmp">
              <thead>
                <tr>
                  <th />
                  {bd.comparison.headers.map((h, i) =>
                <th key={i} className={i === 0 ? "br-cmp__self" : ""}>{h}</th>
                )}
                </tr>
              </thead>
              <tbody>
                {bd.comparison.rows.map((r, i) =>
              <tr key={i}>
                    <td className="br-cmp__lbl">{r.label}</td>
                    <td className={"br-cmp__self " + (r.check === 0 ? "is-checked" : "")}>
                      {r.check === 0 && <span className="br-cmp__chk">✔</span>}
                      <span className="br-cmp__val">{r.self}</span>
                    </td>
                    <td>
                      {r.check === 1 && <span className="br-cmp__chk">✔</span>}
                      <span className="br-cmp__val">{r.c1}</span>
                    </td>
                    <td>
                      {r.check === 2 && <span className="br-cmp__chk">✔</span>}
                      <span className="br-cmp__val">{r.c2}</span>
                    </td>
                  </tr>
              )}
              </tbody>
            </table>
          }
        </div>
        <Legal n={3} />
      </div>
      <div className="tp tp--a4 tds-page br-page br-page--contact">
        <Band />
        <div className="br-page__hero" />
        <div className="br-body">
          <h2 className="br-section-h">
            {br.h_global_1 || "Global vision,"}<em>{br.h_global_2 || "local presence"}</em>
          </h2>
          <hr className="br-rule" />
          <p className="br-lede" style={{ maxWidth: 620 }}>
            {br.company_blurb ||
            "Touchstone is a pioneering force in the construction chemicals industry, specializing in waterproofing, flooring, sport fields, structure reinforcement and runways for Taiwan, Hong Kong and Southeast Asia markets."}
          </p>
          <figure className="br-slot-wrap br-slot-wrap--mid">
            <image-slot
              id={slotId4}
              shape="rect"
              fit="cover"
              class="br-slot br-slot--mid"
              placeholder={ph4} />
          </figure>
          <div className="br-offices">
            {offices.map((o) =>
            <div key={o.t} className="br-office">
                <div className="br-office__t">{o.t}</div>
                <hr className="br-rule br-rule--mini" />
                <div className="br-office__a">{o.a}</div>
                {o.p && <div className="br-office__p ts-mono">{o.p}</div>}
                {o.e && <div className="br-office__e ts-mono">{o.e}</div>}
              </div>
            )}
          </div>
        </div>
        <Legal n={4} />
      </div>
    </div>);

}
function SpecPreview({ f, tdsSections, lang }) {
  const p = window.TS_PRODUCT_BY_ID?.[f.product_code] || {};
  const L = (lang || typeof document !== "undefined" && (document.documentElement.getAttribute("data-ui-lang") || "en") || "en").toLowerCase();
  const Preview = window.TdsClassic?.TdsClassicPreview;
  // Fallback for very early renders
  if (!Preview) return <div className="tds-doc" style={{ padding: 40 }}>Loading…</div>;
  return <Preview p={p} fields={f} sections={tdsSections || []} lang={L} />;
}

function renderTdsSectionBody(s) {
  if (s.kind === "para") return <p>{s.body}</p>;
  if (s.kind === "list") return (
    <ul className="tds__list">{s.body.map((x, i) => <li key={i}>{x}</li>)}</ul>);

  if (s.kind === "table") return (
    <table className="tds__tbl"><tbody>
      {s.body.map((x, i) => <tr key={i}><td>{x.label}</td><td>{x.value}</td></tr>)}
    </tbody></table>);

  if (s.kind === "procedure") return (
    <>
      {s.body.prep.length > 0 && <>
        <div className="tds__substep">a. Surface preparation</div>
        <ul className="tds__list">{s.body.prep.map((x, i) => <li key={i}>{x}</li>)}</ul>
      </>}
      {s.body.apply.length > 0 && <>
        <div className="tds__substep">b. Application</div>
        <ul className="tds__list">{s.body.apply.map((x, i) => <li key={i}>{x}</li>)}</ul>
      </>}
    </>);

  return null;
}
function TdsSection({ n, title, children }) {
  return (
    <section className="tds__sec">
      <header className="tds__sec-h">
        <span className="tds__sec-n">{n}</span>
        <span className="tds__sec-t">{title}</span>
        <hr className="tds__sec-rule" />
      </header>
      <div className="tds__sec-body">{children}</div>
    </section>);

}
function letterheadModel(f, lang) {
  const L = (lang || "en").toLowerCase();
  const t = window.TS_I18N?.[L] || window.TS_I18N?.en || {};
  const br = t.templates && t.templates.brochure || {};
  const addr = window.TS_TDS_ADDR && (window.TS_TDS_ADDR[L] || window.TS_TDS_ADDR.en) || {};
  const descriptor = addr.descriptor || t.descriptor || "Professional Building Material Manufacturer";
  const rights = t.templates && t.templates.doc && t.templates.doc.rights || "All rights reserved.";

  // Universal communication labels — no product references.
  const LH = {
    en: { eyebrow: "OFFICIAL COMMUNICATION", date: "DATE", ref: "REF",
      to: "TO", re: "SUBJECT", salutation: "Dear Sir or Madam,",
      closing: "Sincerely,", signed_by: "AUTHORISED SIGNATORY",
      body_ph: "Use this letterhead for official communications, announcements, statements, partner letters and internal memos. Replace this paragraph with your message.",
      recipient_ph: "Recipient name · Organisation · Address",
      subject_ph: "Subject of this communication" },
    zh: { eyebrow: "公務文件", date: "日期", ref: "文號",
      to: "致", re: "主旨", salutation: "敬啟者，",
      closing: "敬上", signed_by: "授權簽署人",
      body_ph: "本信頭適用於公務通訊、公告、聲明、合作來函與內部備忘錄。請於此處撰寫文件內容。",
      recipient_ph: "收件人姓名 · 單位 · 地址",
      subject_ph: "本次通訊主旨" },
    ja: { eyebrow: "公式通信", date: "日付", ref: "文書番号",
      to: "宛先", re: "件名", salutation: "拝啓　関係各位",
      closing: "敬具", signed_by: "署名権者",
      body_ph: "本レターヘッドは公式通信・通知・声明・取引先宛文書・社内メモにご使用ください。この段落を本文に置き換えてください。",
      recipient_ph: "宛名 · 組織 · 住所",
      subject_ph: "本通信の件名" },
    vi: { eyebrow: "VĂN BẢN CHÍNH THỨC", date: "NGÀY", ref: "SỐ",
      to: "KÍNH GỬI", re: "V/V", salutation: "Kính gửi Quý vị,",
      closing: "Trân trọng,", signed_by: "NGƯỜI KÝ CÓ THẨM QUYỀN",
      body_ph: "Mẫu letterhead này dùng cho thư từ chính thức, thông báo, tuyên bố, công văn đối tác và ghi nhớ nội bộ. Thay đoạn này bằng nội dung thư của bạn.",
      recipient_ph: "Tên người nhận · Đơn vị · Địa chỉ",
      subject_ph: "Chủ đề văn bản" },
    ms: { eyebrow: "KOMUNIKASI RASMI", date: "TARIKH", ref: "RUJ",
      to: "KEPADA", re: "PERKARA", salutation: "Yang Berbahagia,",
      closing: "Yang benar,", signed_by: "PENANDATANGAN BERKUASA",
      body_ph: "Letterhead ini untuk surat rasmi, makluman, kenyataan, surat rakan kongsi dan memo dalaman. Gantikan perenggan ini dengan kandungan surat anda.",
      recipient_ph: "Nama penerima · Organisasi · Alamat",
      subject_ph: "Perkara komunikasi" }
  }[L] || {};

  // Universal defaults — fields default to neutral copy rather than product copy.
  const date = (f.letter_date || f.date || "").trim();
  const refRaw = (f.letter_ref || "").trim();
  const ref = refRaw || `TS-${new Date().getFullYear()}-${(f.batch || "0001").toString().slice(-4)}`;
  const recipient = (f.letter_recipient || f.subtitle || "").trim() || LH.recipient_ph;
  const subject = (f.letter_subject || f.title || "").trim() || LH.subject_ph;
  const body = (f.letter_body || f.body || "").trim() || LH.body_ph;
  const signer = (f.letter_signer || f.author || "").trim() || "TOUCHSTONE BRAND";
  const signerTitle = (f.letter_signer_title || "").trim() || LH.signed_by;
  return { L, t, addr, descriptor, rights, LH, date, ref, recipient, subject, body, signer, signerTitle };
}

// Split text into progressively finer units for page breaking:
// sentences → words → characters (CJK has no spaces between words).
function lhTokens(txt, level) {
  if (level === 0) return txt.match(/[^.!?。！？；;]+[.!?。！？；;]+[\s"”’)）]*|[^.!?。！？；;]+$/g) || [txt];
  if (level === 1) return txt.match(/\S+\s*/g) || [txt];
  return Array.from(txt);
}

function LetterheadPreview({ f, lang, uiLang }) {
  const { addr, descriptor, LH, date, ref, recipient, subject, body, signer, signerTitle } = letterheadModel(f, lang);
  const L = (lang || "en").toLowerCase();
  const ED = window.TS_I18N?.[L]?.ui?.ed || {};
  const paras = uM(() => String(body || "").split("\n"), [body]);
  const [plan, setPlan] = uS(null);
  const probeRef = uR(null);

  // Paginate: fill page 1 below the address block, continue on further pages
  // (masthead + "continued" line), keep the signature block whole on the last.
  uLE(() => {
    let alive = true;
    const run = () => {
      const P = probeRef.current;
      if (!alive || !P) return;
      const first = P.querySelector(".lh-probe--first"), cont = P.querySelector(".lh-probe--cont");
      const top = (el, page) => { let y = 0; while (el && el !== page) { y += el.offsetTop; el = el.offsetParent; } return y; };
      const avail = (page) => top(page.querySelector(".tdsc__foot"), page) - 28 - top(page.querySelector(".lh__body"), page) - 4;
      const pm = first.querySelector(".lh__body p");
      const sg = first.querySelector(".lh__signoff");
      const signH = sg.offsetHeight + 28;
      const A1 = avail(first), AN = avail(cont), GAP = 8;
      const hOf = (txt) => { pm.textContent = txt; return pm.offsetHeight; };
      const out = [[]];
      let rem = A1;
      const q = paras.slice();
      let guard = 0;
      while (q.length && guard++ < 4000) {
        const txt = q.shift();
        const cur = out[out.length - 1];
        const gap = cur.length ? GAP : 0;
        if (gap + hOf(txt) <= rem) { cur.push(txt); rem -= gap + hOf(txt); continue; }
        let placed = false;
        for (let level = 0; level < 3 && !placed; level++) {
          const toks = lhTokens(txt, level);
          if (toks.length < 2) continue;
          let lo = 1, hi = toks.length - 1, best = 0;
          while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (gap + hOf(toks.slice(0, mid).join("").trim()) <= rem) { best = mid; lo = mid + 1; } else hi = mid - 1;
          }
          if (best > 0) {
            cur.push(toks.slice(0, best).join("").trim());
            q.unshift(toks.slice(best).join("").trim());
            placed = true;
          } else if (cur.length) break; // try the whole paragraph on a fresh page
        }
        if (!placed) {
          if (!cur.length) { cur.push(txt); rem = 0; } // cannot break further: keep it
          else q.unshift(txt);
        }
        out.push([]);
        rem = AN;
      }
      // The signature never stands alone: if it does not fit under the last
      // paragraph, that paragraph moves to the next page with it.
      if (signH > rem) {
        const last = out[out.length - 1];
        if (last.length > 1) out.push([last.pop()]);
        else out.push([]);
      }
      pm.textContent = "";
      const next = JSON.stringify(out);
      setPlan((cur) => (cur && JSON.stringify(cur) === next ? cur : out));
    };
    run();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
    return () => { alive = false; };
  }, [body, recipient, subject, date, ref, signer, signerTitle, L, descriptor]);

  const pages = plan || [paras];
  const total = pages.length;

  const Masthead = () =>
  <header className="tdsc__head">
      <div className="tdsc__head-brand">
        <img src="assets/logo-mark-transparent.png" alt="" className="tdsc__head-logo" />
        <div>
          <div className="tdsc__head-name">TOUCHSTONE</div>
          <div className="tdsc__head-sub">{descriptor}</div>
        </div>
      </div>
      <ul className="tdsc__head-bullets">
        {(addr.bullets || []).map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    </header>;
  const Footer = () =>
  <footer className="tdsc__foot">
      <div className="tdsc__foot-brand">TOUCHSTONE</div>
      <div className="tdsc__foot-lines">
        {addr.addressLabel && <div><b>{addr.addressLabel}</b> {addr.address}</div>}
        {addr.telLabel && <div><b>{addr.telLabel}</b> {addr.tel}</div>}
        {addr.webLabel && <div><b>{addr.webLabel}</b> <span className="tdsc__foot-web">{addr.web}</span></div>}
      </div>
    </footer>;
  const Opening = () =>
  <>
      <div className="lh__meta">
        <span className="lh__meta-pair"><b>{LH.date}</b><span>{date}</span></span>
        <span className="lh__meta-pair"><b>{LH.ref}</b><span>{ref}</span></span>
      </div>
      <div className="lh__address">
        <div className="lh__lbl">{LH.to}</div>
        <div className="lh__to">{recipient}</div>
      </div>
      <div className="lh__subject">
        <div className="lh__lbl">{LH.re}</div>
        <div className="lh__re">{subject}</div>
      </div>
    </>;
  const Signoff = () =>
  <div className="lh__signoff">
      <div className="lh__closing">{LH.closing}</div>
      <div className="lh__sig-space" />
      <div className="lh__signer">{signer}</div>
      <div className="lh__signed-by">{signerTitle}</div>
    </div>;
  const Cont = ({ n }) =>
  <div className="lh__cont">
      <span>{subject}</span>
      <span>{ED.lh_cont || "continued"} · {n} / {total}</span>
    </div>;

  return (
    <div className="lh-stack">
      {total > 1 && <p className="lh-status" data-export-ignore="">{((window.TS_I18N?.[uiLang || L]?.ui?.ed || ED).lh_pages || "The letter runs to {n} pages.").replace("{n}", total)}</p>}
      {pages.map((ps, i) =>
      <div key={i} className="tp tp--a4 lh-page">
          <Masthead />
          <div className="lh">
            {i === 0 ? <Opening /> : <Cont n={i + 1} />}
            {ps.length > 0 && <div className="lh__body">{ps.map((p, j) => <p key={j}>{p}</p>)}</div>}
            {i === total - 1 && <Signoff />}
          </div>
          <Footer />
        </div>
      )}
      {/* Hidden measuring pages (same layout, never exported). */}
      <div className="lh-probe" ref={probeRef} aria-hidden="true">
        <div className="lh-page lh-probe--first">
          <Masthead />
          <div className="lh"><Opening /><div className="lh__body"><p /></div><Signoff /></div>
          <Footer />
        </div>
        <div className="lh-page lh-probe--cont">
          <Masthead />
          <div className="lh"><Cont n={2} /><div className="lh__body"><p /></div></div>
          <Footer />
        </div>
      </div>
    </div>);

}
// Real, scannable QR code (qrcode-generator, byte mode UTF-8, ECC level M)
// drawn as one SVG path so it stays sharp in the 600 ppi card export.
function QRCodeSvg({ text }) {
  const m = uM(() => {
    try {
      const Q = window.qrcode;
      if (!Q || !text) return null;
      if (Q.stringToBytesFuncs && Q.stringToBytesFuncs["UTF-8"]) Q.stringToBytes = Q.stringToBytesFuncs["UTF-8"];
      const q = Q(0, "M");
      q.addData(String(text));
      q.make();
      const n = q.getModuleCount();
      let d = "";
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += "M" + x + " " + y + "h1v1h-1z";
      return { n, d };
    } catch (e) { return null; }
  }, [text]);
  if (!m) return null;
  const qz = 2;
  return (
    <svg viewBox={`${-qz} ${-qz} ${m.n + 2 * qz} ${m.n + 2 * qz}`} className="bcard-back__qr-svg" role="img" aria-label={"QR: " + text}>
      <rect x={-qz} y={-qz} width={m.n + 2 * qz} height={m.n + 2 * qz} fill="#fff" />
      <path d={m.d} fill="currentColor" shapeRendering="crispEdges" />
    </svg>);
}

function CardPreview({ f, lang, uiLang, onField }) {
  const L = (lang || "en").toLowerCase();
  const t = window.TS_I18N?.[L] || window.TS_I18N?.en || {};
  const productId = "bcard";

  // Subscribe so external override changes (reset etc) re-render the card
  const [, bump] = uS(0);
  uE(() => {
    if (!window.TsBrochureEdit) return;
    return window.TsBrochureEdit.subscribe((ev) => {
      if (ev.productId === productId && (ev.lang === L || ev.lang == null)) bump((n) => n + 1);
    });
  }, [L]);

  const overrides = window.TsBrochureEdit?.get?.(productId, L) || {};
  const overrideCount = Object.keys(overrides).length;
  // An override may be a deliberate blank; typing the default back removes it.
  const ov = (k, def) => Object.prototype.hasOwnProperty.call(overrides, k) ? overrides[k] : def;
  const saveOv = (k, value, def) => {
    if (!window.TsBrochureEdit) return;
    const next = value == null ? "" : String(value);
    window.TsBrochureEdit.setOne(productId, L, k, next === (def == null ? "" : String(def)) ? null : next);
  };

  // Edit-mode toggle — persists like the brochure version
  const [edit, setEdit] = uS(() => {
    try {return localStorage.getItem("ts.bcard.editmode") !== "0";} catch (_) {return true;}
  });
  uE(() => {try {localStorage.setItem("ts.bcard.editmode", edit ? "1" : "0");} catch (_) {}}, [edit]);

  const langLabel = window.TS_I18N?.[L]?.label || L.toUpperCase();
  const U = window.TS_I18N?.[uiLang || L]?.ui || t.ui || {}, UE = U.ed || {};

  // Editable text wrapper.
  //   - formKey present → value lives in parent `f` state (the form below stays in sync)
  //   - otherwise        → value lives in TsBrochureEdit("bcard", lang) override map
  const E = ({ k, formKey, def, tag = "span", multiline = false, className = "", style, anchor, ...rest }) => {
    const Tag = tag;
    const rawValue = formKey ? f[formKey] != null ? f[formKey] : def || "" : ov(k, def || "");
    const value = rawValue == null ? "" : String(rawValue);
    const handleBlur = (e) => {
      const raw = (e.currentTarget.innerText || "").replace(/\r/g, "");
      const next = multiline ? raw : raw.replace(/\n/g, " ").replace(/\s+/g, " ").trim();
      if (next === value) return;
      if (formKey) onField?.(formKey, next);else
      saveOv(k, next, def);
    };
    const handleKey = (e) => {
      if (!multiline && e.key === "Enter") {e.preventDefault();e.currentTarget.blur();}
      if (e.key === "Escape") e.currentTarget.blur();
    };
    return (
      <Tag
        {...rest}
        key={(k || formKey) + ":" + (edit ? "e" : "v") + ":" + value}
        className={(edit ? "br-ed " : "") + (multiline ? "br-ml " : "") + className}
        contentEditable={edit ? window.TsEditMode || "true" : undefined}
        suppressContentEditableWarning
        spellCheck={false}
        data-ed-path={edit ? k || formKey : undefined}
        data-comment-anchor={anchor}
        onBlur={edit ? handleBlur : undefined}
        onKeyDown={edit ? handleKey : undefined}
        style={style}>

        {value}
      </Tag>);

  };

  const onResetLang = () => {
    if (!window.TsBrochureEdit) return;
    window.TsBrochureEdit.clearLang(productId, L);
  };
  const onResetAll = () => {
    if (!window.TsBrochureEdit) return;
    window.TsBrochureEdit.clearAll(productId);
  };

  // Localised defaults — pull labels/addresses from the brochure i18n block
  // and service-line bullets from the TDS i18n block so the entire card
  // back follows the active language. Anything the user types in the
  // edit form (saveOv) still overrides per-language as before.
  const br = t.templates && t.templates.brochure || {};
  const tdsAddr = window.TS_TDS_ADDR && (window.TS_TDS_ADDR[L] || window.TS_TDS_ADDR.en) || {};
  // Short city strings — kept short to fit the back-card layout (HK / MY / VN
  // print real-life cards with just the city, not the full address).
  const CITY_LINES = {
    en: { hk: ["Kowloon, Hong Kong"], my: ["Petaling Jaya, Selangor"], vn: ["Ho Chi Minh City"] },
    zh: { hk: ["香港九龍"], my: ["雪蘭莪州八打靈再也"], vn: ["胡志明市"] },
    ja: { hk: ["香港 九龍"], my: ["セランゴール州 ペタリンジャヤ"], vn: ["ホーチミン市"] },
    vi: { hk: ["Cửu Long, Hồng Kông"], my: ["Petaling Jaya, Selangor"], vn: ["TP. Hồ Chí Minh"] },
    ms: { hk: ["Kowloon, Hong Kong"], my: ["Petaling Jaya, Selangor"], vn: ["Bandar Ho Chi Minh"] }
  };
  // Two-line TW address (own translation per language — keeps formatting tight)
  const TW_LINES = {
    en: ["No. 18, Ln. 949, Datong Rd., Guishan Dist.,", "Taoyuan City 33348, Taiwan"],
    zh: ["33348 桃園市龜山區", "大同路 949 巷 18 號"],
    ja: ["33348 桃園市亀山区", "大同路 949 巷 18 号"],
    vi: ["Số 18, Ngõ 949, đường Đại Đồng,", "Quận Quy Sơn, TP. Đào Viên 33348"],
    ms: ["No. 18, Lorong 949, Jalan Datong,", "Daerah Guishan, Bandar Taoyuan 33348"]
  };
  const cityLines = CITY_LINES[L] || CITY_LINES.en;
  const twLines = TW_LINES[L] || TW_LINES.en;
  const branchKeys = ["tw", "hk", "my", "vn"];
  const branchDefaults = {
    tw: { label: br.office_tw || "Taiwan headquarter", lines: twLines, tel: br.tel_value || "+886-3-3491199", fax: br.fax_value || "+886-3-3492299" },
    hk: { label: br.office_hk || "Hong Kong branch", lines: cityLines.hk, tel: "", fax: "" },
    my: { label: br.office_my || "Malaysia branch", lines: cityLines.my, tel: "", fax: "" },
    vn: { label: br.office_vn || "Vietnam branch", lines: cityLines.vn, tel: "", fax: "" }
  };
  const telLabel = br.tel_label || "TEL";
  const faxLabel = br.fax_label || "FAX";
  const emailDefault = br.email_value || "touchstone@touchstone-paint.com";
  // Localised "E-mail:" label
  const emailLabel = { en: "E-mail", zh: "電子郵件", ja: "メール", vi: "Email", ms: "E-mel" }[L] || "E-mail";
  // Company legal name is LANGUAGE-LOCKED to English (legal entity name
  // appears the same on every locale's printed card).
  const coName = "Touchstone Paint Group Ltd.";
  // Localised footer lede ("Professional building material manufacturer of")
  const descriptorTxt = tdsAddr.descriptor || t.descriptor || "Professional building material manufacturer";
  const footLede = { en: descriptorTxt + " of", zh: descriptorTxt + " · 服務範圍", ja: descriptorTxt + " · 事業分野", vi: descriptorTxt + " — lĩnh vực", ms: descriptorTxt + " — bidang" }[L] || descriptorTxt + " of";
  // Four service bullets — reuse the TDS bullets table (5 langs already exist).
  const services = tdsAddr.bullets && tdsAddr.bullets.length === 4 ? tdsAddr.bullets : ["Waterproofing/Flooring", "Sports field", "Structure reinforcement", "Runway"];

  return (
    <div className="bcard-stack">
      {/* Edit toolbar — mirrors the brochure pattern */}
      <div className="br-edbar bcard-edbar">
        <div className="br-edbar__l">
          <span className="ts-eyebrow">{U.br_edit_mode || "EDIT MODE"} · {langLabel}</span>
          <label className="br-edbar__toggle">
            <input type="checkbox" checked={edit} onChange={(e) => setEdit(e.target.checked)} />
            <span>{edit ? U.br_on || "ON · tap any text to edit" : U.br_off || "OFF · tap to enable editing"}</span>
          </label>
        </div>
        <div className="br-edbar__r">
          <span className="br-edbar__count">
            {overrideCount} {overrideCount === 1 ? U.br_override_1 || "manual edit" : U.br_override_n || "manual edits"} · {langLabel}
          </span>
          {window.TsConfirmButton && <>
            <window.TsConfirmButton className="ts-btn ts-btn--ghost" onConfirm={onResetLang} disabled={overrideCount === 0} confirmText={UE.confirm_again || "Tap again to confirm"}>
              {(U.br_reset_lang || "Reset {lang}").replace("{lang}", langLabel)}
            </window.TsConfirmButton>
            <window.TsConfirmButton className="ts-btn ts-btn--ghost" onConfirm={onResetAll} confirmText={UE.confirm_again || "Tap again to confirm"}>
              {U.br_reset_all || "Reset all languages"}
            </window.TsConfirmButton>
          </>}
        </div>
      </div>

      {/* FRONT */}
      <PageSurface ratio="card">
        <div className="bcard-front">
          <div className="bcard-front__lockup">
            <img src="assets/logo-mark-transparent.png" alt="" className="bcard-front__mark" />
            <div className="bcard-front__words">
              {/* Brand wordmark + tagline are LANGUAGE-LOCKED to English
                   (Touchstone's wordmark and English descriptor are part of
                   the visual identity and never translate). */}
              <E k="front.wordmark" def="TOUCHSTONE" tag="div" className="bcard-front__wordmark" />
              <E k="front.tagline" def="Professional building material manufacturer" tag="div" className="bcard-front__tagline" />
            </div>
          </div>
          <svg className="bcard-front__slash" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <line x1="62" y1="95" x2="88" y2="18" stroke="var(--ts-gold-600)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </PageSurface>

      {/* BACK */}
      <PageSurface ratio="card">
        <div className="bcard-back">
          <header className="bcard-back__head">
            <img src="assets/logo-mark-transparent.png" alt="" className="bcard-back__mark" />
            <E k="back.co" def={coName} className="bcard-back__co" />
          </header>

          <div className="bcard-back__body">
            <div className="bcard-back__person">
              <E formKey="card_name" def={(SAMPLE_CONTACT[L] || SAMPLE_CONTACT.en).card_name} tag="div" className="bcard-back__name" anchor="47cff50020-div-1097-15" />
              <E formKey="card_title" def={(SAMPLE_CONTACT[L] || SAMPLE_CONTACT.en).card_title} tag="div" className="bcard-back__title" />
              <E formKey="card_phone" def="+886 3 349 1199" tag="div" className="bcard-back__phone" anchor="ae6566f27f-div-1099-15" />

              {/* QR — a real code for the "QR code link" field; an uploaded
                   image (e.g. a vCard or LINE QR) covers it. Empty link and
                   no upload → no QR on the card. */}
              <div className={"bcard-back__qr" + (String(f.card_qr || "").trim() ? "" : " is-empty")} aria-label="QR code">
                <QRCodeSvg text={String(f.card_qr || "").trim()} />
                <image-slot
                  id="ts-bcard-qr"
                  shape="rect"
                  fit="contain"
                  placeholder=" ">
                </image-slot>
              </div>
            </div>

            <div className="bcard-back__contact">
              {branchKeys.map((bk) => {
                const d = branchDefaults[bk];
                return (
                  <div className="bcard-back__branch" key={bk}>
                    <div className="bcard-back__branch-label">
                      <E k={`back.branch.${bk}.label`} def={d.label} /> <span className="bcard-back__colon">:</span>
                    </div>
                    {d.lines.map((l, n) =>
                    <E key={n} k={`back.branch.${bk}.line${n}`} def={l} tag="div" className="bcard-back__branch-line" />
                    )}
                    {(d.tel || ov(`back.branch.${bk}.tel`, "")) &&
                    <div className="bcard-back__tf">
                        <span className="bcard-back__tf-l">{telLabel}:</span>{" "}
                        <E k={`back.branch.${bk}.tel`} def={d.tel} />
                      </div>
                    }
                    {(d.fax || ov(`back.branch.${bk}.fax`, "")) &&
                    <div className="bcard-back__tf">
                        <span className="bcard-back__tf-l">{faxLabel}:</span>{" "}
                        <E k={`back.branch.${bk}.fax`} def={d.fax} />
                      </div>
                    }
                  </div>);

              })}
              <div className="bcard-back__email">
                <span className="bcard-back__tf-l">{emailLabel}:</span>{" "}
                <E formKey="card_email" def={emailDefault} />
              </div>
            </div>
          </div>

          <footer className="bcard-back__foot">
            <E k="back.foot_lede" def={footLede} tag="div" className="bcard-back__foot-lede" />
            <ul className="bcard-back__services">
              <E k="back.svc.0" def={services[0]} tag="li" />
              <E k="back.svc.1" def={services[1]} tag="li" />
              <E k="back.svc.2" def={services[2]} tag="li" />
              <E k="back.svc.3" def={services[3]} tag="li" />
            </ul>
          </footer>
        </div>
      </PageSurface>
    </div>);

}

function SlidePreview({ f }) {
  return (
    <PageSurface ratio="slide">
      <div className="tp-slide">
        <div className="tp-slide__bg" />
        <div className="tp-slide__inner">
          <span className="ts-eyebrow" style={{ color: "var(--ts-gold-500)" }}>{f.family} · {f.product_code}</span>
          <h1 style={{ fontFamily: "var(--ts-font-display)", color: "#FEF3B8", fontSize: 96, lineHeight: 1, fontWeight: 700, marginTop: 24 }}>{f.title}</h1>
          <h2 style={{ fontFamily: "var(--ts-font-display)", color: "var(--ts-gold-500)", fontSize: 64, lineHeight: 1, fontStyle: "italic", marginTop: 8 }}>{f.subtitle}</h2>
          <hr className="ts-rule-gold" style={{ marginTop: 24, width: 120, height: 4 }} />
          <div style={{ marginTop: 24, color: "#FEF3B8", fontSize: 18, maxWidth: 720 }}>{f.body}</div>
        </div>
      </div>
    </PageSurface>);

}
function WordPreview({ f }) {return <SpecPreview f={f} />;}
function SocialPreview({ f, square }) {
  return (
    <PageSurface ratio={square ? "square" : "story"}>
      <div className="tp-social">
        <div className="tp-social__bg" />
        <div className="tp-social__inner">
          <span className="ts-eyebrow" style={{ color: "var(--ts-gold-500)" }}>{f.family}</span>
          <h1 style={{ fontFamily: "var(--ts-font-display)", color: "#FEF3B8", fontSize: square ? 64 : 88, lineHeight: 1.05, fontWeight: 700, marginTop: 24 }}>{f.title}</h1>
          <hr className="ts-rule-gold" style={{ marginTop: 24, width: 64, height: 3 }} />
          <div style={{ marginTop: 24, color: "var(--ts-gold-500)", fontFamily: "var(--ts-font-display)", fontSize: square ? 32 : 44, fontStyle: "italic" }}>{f.subtitle}</div>
        </div>
        <div className="tp-social__foot">
          <img src="assets/logo-mark-transparent.png" alt="" style={{ height: 28, filter: "brightness(2.5)" }} />
          <span className="ts-spine" style={{ color: "var(--ts-gold-200)" }}>{f.product_code}</span>
        </div>
      </div>
    </PageSurface>);

}
function SigPreview({ f, lang }) {
  const L = (lang || "en").toLowerCase();
  const t = window.TS_I18N?.[L] || window.TS_I18N?.en || {};
  const regions = t.templates && t.templates.common_caption && t.templates.common_caption.regions_line || "TAOYUAN · HK · MALAYSIA · VIETNAM";
  const rights = t.templates && t.templates.doc && t.templates.doc.rights || "All rights reserved.";
  return (
    <div className="tp-sig-wrap">
    <div className="tp-sig">
      <img src="assets/logo-mark-transparent.png" alt="" style={{ height: 48 }} />
      <div className="tp-sig__rule" />
      <div className="tp-sig__body">
        <div style={{ fontFamily: "var(--ts-font-display)", fontWeight: 700, color: "#000000", fontSize: 18 }}>{f.author}</div>
        <div className="ts-body-sm" style={{ color: "var(--ts-fg-muted)" }}>{f.title} · TOUCHSTONE</div>
        <div className="ts-mono" style={{ marginTop: 6, fontSize: 12 }}>touchstone@touchstone-paint.com · +886-3-3491199</div>
        <div className="ts-spine" style={{ marginTop: 8 }}>{regions}</div>
      </div>
    </div>
      <div className="tp-sig-legal">
        <span>© {new Date().getFullYear()} Touchstone Paint Group Ltd. {rights}</span>
        <span>01 / 01</span>
      </div>
    </div>);

}
// ── 20 L bucket-label helpers ────────────────────────────────────────────
// Map a product family to the wordmark suffix used on the physical label:
// the artwork only uses two systems (PU / EPOXY), so all WATERPROOF /
// INJECTION products get "PU" and FLOORING / SPORT get "EPOXY".
// Chemistry word on the label ("TOUCHSTONE PU", "TOUCHSTONE EPOXY", …).
function familyShortFor(p) {
  return window.TsProductText ? window.TsProductText.labelSystem(p) : "PU";
}

// Vietnamese product-description strings, lifted verbatim from the source
// 16 × 10 cm bucket-label artwork (Epoxy + PU). When a product appears in
// this map, its label defaults to the artwork's exact wording — overriding
// the auto-translated string which can add stray words like "GỐC".
const SOURCE_LABEL_DESCS = {
  "DT-004": "LỚP LÓT CHỐNG THẤM POLYURETHANE",
  "UT-501": "SƠN CHỐNG THẤM POLYURETHANE",
  "DT-003A": "SƠN PHỦ CHỐNG THẤM POLYURETHANE",
  "UT-1022M": "KEO PU TRƯƠNG NỞ CHỐNG THẤM",
  "EP-703-8": "LỚP LÓT EPOXY",
  "EP-6100": "SƠN PHỦ EPOXY HỆ LĂN",
  "EP-708": "KEO TRÁM KHE EPOXY"
};

// Label description = the product type in the label language (the localised
// product name). Vietnamese keeps the verbatim wording of the source label
// artwork where it exists.
function langDescFor(p, lang) {
  const L = (lang || "en").toLowerCase();
  if (!p || !p.id) return "";
  if (L === "vi" && SOURCE_LABEL_DESCS[p.id]) return SOURCE_LABEL_DESCS[p.id];
  const P = window.TsProductText ? window.TsProductText.get(p.id, L) : p;
  return String(P && P.name || p.name || "").replace(/\s+/g, " ").toUpperCase();
}

// Localised FIXED phrases for the bucket label (chrome / descriptors).
const BL_L10N = {
  en: { tagline: "Professional Building Material Manufacturer", warning: "Warning", origin: "Origin", made1: "MADE IN", made2: "TAIWAN", mfgLbl: "Manufacturer:", addrLbl: "Addr:", distLbl: "Imported & distributed by:", shelfLbl: "Shelf life", dateLbl: "Mfg. date" },
  zh: { tagline: "專業建材製造商", warning: "警告", origin: "產地", made1: "台灣", made2: "製造", mfgLbl: "製造商:", addrLbl: "地址:", distLbl: "進口及經銷:", shelfLbl: "保存期限", dateLbl: "製造日期" },
  ja: { tagline: "プロフェッショナル建材メーカー", warning: "警告", origin: "原産地", made1: "台湾", made2: "製造", mfgLbl: "製造元:", addrLbl: "住所:", distLbl: "輸入・販売元:", shelfLbl: "保存期間", dateLbl: "製造年月日" },
  vi: { tagline: "Nhà sản xuất vật liệu xây dựng chuyên nghiệp", warning: "Cảnh báo", origin: "Xuất xứ", made1: "SẢN XUẤT", made2: "TẠI ĐÀI LOAN", mfgLbl: "Nhà sản xuất:", addrLbl: "ĐC:", distLbl: "Nhập khẩu và phân phối bởi:", shelfLbl: "Thời hạn sử dụng", dateLbl: "Ngày sản xuất" },
  ms: { tagline: "Pengeluar Bahan Binaan Profesional", warning: "Amaran", origin: "Asal", made1: "DIBUAT DI", made2: "TAIWAN", mfgLbl: "Pengeluar:", addrLbl: "Alamat:", distLbl: "Diimport & diedar oleh:", shelfLbl: "Jangka hayat", dateLbl: "Tarikh dibuat" }
};
function blStrings(lang) {
  return BL_L10N[(lang || "en").toLowerCase()] || BL_L10N.en;
}

// Localised values for the editable label fields (translated phrases — not
// proper nouns / addresses, which stay as supplied data the user can edit).
const BL_FIELD = {
  en: { made: "MADE IN TAIWAN", food: "Not for food use", shelf: "2 years" },
  zh: { made: "台灣製造", food: "禁止用於食品", shelf: "2 年" },
  ja: { made: "台湾製造", food: "食品には使用不可", shelf: "2 年" },
  vi: { made: "SẢN XUẤT TẠI ĐÀI LOAN", food: "Cấm sử dụng trong thực phẩm", shelf: "2 năm" },
  ms: { made: "DIBUAT DI TAIWAN", food: "Bukan untuk kegunaan makanan", shelf: "2 tahun" }
};

// Manufacturer / importer blocks per label language. Manufacturer and the
// Vietnamese importer come from the source label artwork; the Malaysian
// branch from the official brochures. Markets without an importer of record
// leave the block empty (it is then hidden on the label).
const BL_PARTIES = {
  en: { mfg: "YU TAI PAINT CO., LTD.", mfgAddr: "No. 18, Ln. 949, Datong Rd., Guishan Dist., Taoyuan City 33348, Taiwan (R.O.C.)", dist: "", distAddr: "" },
  zh: { mfg: "宇泰塗料股份有限公司", mfgAddr: "33348 桃園市龜山區大同路 949 巷 18 號", dist: "", distAddr: "" },
  ja: { mfg: "YU TAI PAINT CO., LTD.", mfgAddr: "33348 台湾 桃園市亀山区大同路 949 巷 18 号", dist: "", distAddr: "" },
  vi: { mfg: "YU TAI PAINT CO., LTD.", mfgAddr: "No. 18, Ln. 949, Datong Rd., Guishan Dist., Taoyuan City 33348, Taiwan (R.O.C.)", dist: "CÔNG TY TNHH SƠN TOUCHSTONE", distAddr: "Tầng 14, Tháp 1, Tòa Nhà Saigon Centre, 65 Lê Lợi, P. Bến Nghé, Q. 1, TP. Hồ Chí Minh, Việt Nam" },
  ms: { mfg: "YU TAI PAINT CO., LTD.", mfgAddr: "No. 18, Ln. 949, Datong Rd., Guishan Dist., Taoyuan City 33348, Taiwan (R.O.C.)", dist: "Touchstone Paint Group Ltd. (Cawangan Malaysia)", distAddr: "No. 72-1, Jalan PJU 1/3B, Sunway Mas Commercial Center, 47301 Petaling Jaya, Selangor, Malaysia" }
};

function buildLabelDefaults(p, lang, part) {
  const L = (lang || "en").toLowerCase();
  const fld = BL_FIELD[L] || BL_FIELD.en;
  const who = BL_PARTIES[L] || BL_PARTIES.en;
  const T = window.TsProductText;
  const w = T ? T.partWeights(p) : {};
  const P = String(part || "").toUpperCase();
  const weight = P === "A" || P === "B" ? (w[P] || w.single || "") : (w.single || (w.A && w.B ? String(+w.A + +w.B) : ""));
  return {
    label_family_short: familyShortFor(p),
    label_desc: langDescFor(p, L),
    label_ratio: T && (w.A || P) ? T.mixRatio(p) : "",
    label_part: P === "A" || P === "B" ? P : "",
    label_weight: weight,
    label_unit: "Kg",
    label_color: "",
    label_qty: "",
    label_made: fld.made,
    label_mfg: who.mfg,
    label_mfg_addr: who.mfgAddr,
    label_dist: who.dist,
    label_dist_addr: who.distAddr,
    label_food_note: fld.food,
    label_shelf: fld.shelf,
    label_ghs: "flame,exclam,health"
  };
}

// GHS hazard pictograms — rendered as the user-supplied PNG artwork
// from /assets/ghs/. The PNG already includes the red diamond border and
// dark icon, so the wrapper just sizes the image.
const GHS_PICTOS = {
  explosion: "assets/ghs/explosion.png",
  flame: "assets/ghs/flame.png",
  oxidizer: "assets/ghs/oxidizer.png",
  gas: "assets/ghs/gas.png",
  corrosive: "assets/ghs/corrosive.png",
  toxic: "assets/ghs/toxic.png",
  exclam: "assets/ghs/exclam.png",
  health: "assets/ghs/health.png",
  environment: "assets/ghs/environment.png"
};
function GHSPicto({ name }) {
  const src = GHS_PICTOS[name];
  if (!src) return null;
  return <img className="tp-bl__ghs-img" src={src} alt={name} />;
}
function ForkOkIcon() {
  // Small circular fork-and-spoon pictogram (food-contact).
  return (
    <svg viewBox="0 0 24 24" style={{ display: "block" }}>
      <circle cx="12" cy="12" r="10.5" fill="#fff" stroke="#1a1300" strokeWidth="1.3" />
      {/* fork (left) */}
      <path d="M9 5 L9 10 M10.5 5 L10.5 10 M12 5 L12 10
               M8 10 L13 10 L11 19 L10 19 Z"

      fill="#1a1300" stroke="#1a1300" strokeWidth="0.4" strokeLinejoin="round" />
      {/* spoon (right) */}
      <path d="M16 5 C 18.5 6.5, 18.5 10, 16 11 L16 19 L14.6 19 L14.6 11
               C 12 10, 12.5 6, 16 5 Z"

      fill="#1a1300" />
    </svg>);
}
function RecycleIcon() {
  // Disposal pictogram: a rounded square with 4 small triangles in each
  // corner pointing inward toward the centre — matches the source artwork.
  return (
    <svg viewBox="0 0 24 24" style={{ display: "block" }}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" ry="3"
      fill="none" stroke="#1a1300" strokeWidth="1.6" />
      {/* top-left triangle pointing down-right toward centre */}
      <path d="M5.5 5.5 L10 5.5 L5.5 10 Z" fill="#1a1300" />
      {/* top-right triangle pointing down-left toward centre */}
      <path d="M18.5 5.5 L14 5.5 L18.5 10 Z" fill="#1a1300" />
      {/* bottom-left triangle pointing up-right toward centre */}
      <path d="M5.5 18.5 L10 18.5 L5.5 14 Z" fill="#1a1300" />
      {/* bottom-right triangle pointing up-left toward centre */}
      <path d="M18.5 18.5 L14 18.5 L18.5 14 Z" fill="#1a1300" />
    </svg>);
}

function LabelStudio({ f, lang }) {
  const L = (lang || "en").toLowerCase();
  const t = window.TS_I18N && (window.TS_I18N[L] || window.TS_I18N.en) || {};
  const tt = t.templates && t.templates.sim || {};
  const flatRef = uR(null);
  const boxRef = uR(null);
  const scalerRef = uR(null);

  // The flat artwork is authored at a fixed 720×450 with absolutely-positioned
  // pixel coordinates, so it can't reflow. To stay usable on tablet/mobile we
  // keep it at native size (sharp html2canvas capture for the wrap) and scale
  // the whole thing down with a transform to fit the available width.
  uE(() => {
    const box = boxRef.current, scaler = scalerRef.current;
    if (!box || !scaler || typeof ResizeObserver === "undefined") return;
    const fit = () => {
      const w = box.clientWidth || 720;
      const s = Math.min(1, w / 720);
      scaler.style.transform = "scale(" + s + ")";
      box.style.height = (450 * s) + "px";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    window.addEventListener("resize", fit);
    window.addEventListener("orientationchange", fit);
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); window.removeEventListener("orientationchange", fit); };
  }, []);

  // Signature that triggers a re-wrap when any visible label content changes.
  const sig = JSON.stringify([
  f.product_code, f.label_family_short, f.label_desc, f.label_ratio,
  f.label_part, f.label_weight, f.label_unit, f.label_color, f.label_made,
  f.label_qty, f.label_mfg, f.label_mfg_addr, f.label_dist, f.label_dist_addr,
  f.label_food_note, f.label_shelf, f.label_ghs, f.date, L]
  );

  const getSrc = () => flatRef.current && flatRef.current.querySelector(".tp--label");

  return (
    <div className="bl-studio" data-screen-label="Bucket label 20L">
      {/* 1 — original label generator: the flat 16×10 cm artwork. Scaled to
          fit the viewport while keeping native pixel layout. */}
      <div className="bl-studio__flat" ref={boxRef}>
        <div className="bl-studio__flat-scaler" ref={scalerRef}>
          <div ref={flatRef}>
            <LabelPreview f={f} lang={lang} />
          </div>
        </div>
      </div>

      {/* 2 — added step: visual simulation of the label applied to the pail. */}
      <div className="bl-studio__sim-head">
        <span className="ts-eyebrow">{tt.eyebrow || "CONTAINER · LABEL APPLIED"}</span>
        <span className="bl-studio__sim-sub" data-comment-anchor="86ec90542d-span-1865-9">
          {tt.sub || "Visual simulation — artwork wrapped onto the standard packing container"}
        </span>
      </div>
      {window.BucketLabelSim &&
      <window.BucketLabelSim getSrc={getSrc} sig={sig} lang={lang} productCode={f.product_code} part={f.label_part} />}
    </div>);

}

function LabelPreview({ f, lang }) {
  const isEpoxy = (f.label_family_short || "").toUpperCase() === "EPOXY";
  const colorWords = (f.label_color || "").trim().split(/\s+/).filter(Boolean);
  const S = blStrings(lang);
  return (
    <PageSurface ratio="label">
      <div className={`tp-bl ${isEpoxy ? "tp-bl--epoxy" : "tp-bl--pu"} tp-bl--code-${(f.product_code || "").replace(/[^A-Za-z0-9-]/g, "")}`}>
        <div className="tp-bl__topbar" />

        {/* Logo lockup */}
        <div className="tp-bl__logo">
          <img className="tp-bl__mark" src="assets/logo-mark-transparent.png" alt="" />
          <div className="tp-bl__lockup">
            <span className="tp-bl__wm">TOUCHSTONE</span>
            <span className="tp-bl__tag">{S.tagline}</span>
          </div>
        </div>

        {/* Family line + Made-in stamp */}
        <div className="tp-bl__family">
          <span className="tp-bl__fname">TOUCHSTONE{(f.label_family_short || "").trim() ? <>&nbsp;&nbsp;{f.label_family_short}</> : null}</span>
          <span className="tp-bl__madein">{f.label_made || "MADE IN TAIWAN"}</span>
        </div>

        {/* The big colored panel */}
        <div className="tp-bl__panel">
          <div className="tp-bl__desc">{f.label_desc}</div>
          <div className="tp-bl__code">{f.product_code}</div>
          {f.label_ratio &&
          <div className="tp-bl__ratio">{f.label_ratio}</div>
          }
        </div>

        {/* Right-side stack: color / part / weight */}
        <div className="tp-bl__right">
          {colorWords.length > 0 &&
          <div className="tp-bl__color">
              {colorWords.map((w, i) => <div key={i}>{w}</div>)}
            </div>
          }
          {f.label_part &&
          <div className="tp-bl__part">PART <span className="tp-bl__part-big">{f.label_part}</span></div>
          }
          <div className="tp-bl__weight">
            <span className="tp-bl__weight-n">{f.label_weight || ""}</span>
            <span className="tp-bl__weight-u">{f.label_unit || "Kg"}</span>
          </div>
        </div>

        {/* Footer block */}
        <div className="tp-bl__foot">
          <div className="tp-bl__warn">
            <div className="tp-bl__warn-l">{S.warning}</div>
            <div className="tp-bl__warn-pics">
              {(f.label_ghs || "").split(",").map((n, i) => {
                const key = String(n || "").trim().toLowerCase();
                if (!key) return null;
                return <GHSPicto key={i} name={key} />;
              })}
            </div>
          </div>
          <div className="tp-bl__stamp">
            <div className="tp-bl__stamp-h">{S.origin}</div>
            <div className="tp-bl__stamp-box">{S.made1}<br />{S.made2}</div>
          </div>
          <div className="tp-bl__addrs">
            <div><b>{S.mfgLbl}</b> {f.label_mfg}</div>
            <div><b>{S.addrLbl}</b> {f.label_mfg_addr}</div>
            {(f.label_dist || "").trim() && <div><b>{S.distLbl}</b> {f.label_dist}</div>}
            {(f.label_dist_addr || "").trim() && <div><b>{S.addrLbl}</b> {f.label_dist_addr}</div>}
          </div>
          <div className="tp-bl__fine">
            <div className="tp-bl__food">
              <span>{f.label_food_note}</span>
              <span className="tp-bl__food-ic"><ForkOkIcon /></span>
            </div>
            <div>{S.shelfLbl} : {f.label_shelf}</div>
            <div className="tp-bl__fine-row">
              <span>{S.dateLbl}: {f.date}</span>
              <span className="tp-bl__rec"><RecycleIcon /></span>
            </div>
          </div>
        </div>
      </div>
    </PageSurface>);
}

// ──────────────────────────────────────────────────── DOWNLOADS / LIBRARY ──
function DownloadsSection({ t }) {
  const all = useMemoLib();
  const [fmt, setFmt] = uS("ALL");
  const [fam, setFam] = uS("ALL");
  const formats = ["ALL", "AI", "EPS", "SVG", "PNG", "JPG", "PDF", "DOCX", "PPTX"];
  const fams = ["ALL", "BRAND", "WATERPROOF", "INJECTION", "FLOORING", "TEMPLATES"];
  const U = t.ui || {};
  const famLabel = (x) => x === "ALL" ? (U.dl_all || "ALL") : ((U.fam && U.fam[x]) || x);
  const filtered = all.filter((a) => (fmt === "ALL" || a.fmt === fmt) && (fam === "ALL" || a.fam === fam));

  return (
    <Page eyebrow={t.descriptor} title={t.downloads.title} lede={t.downloads.lede} spine={t.nav.downloads}>
      <div className="dl-filters">
        <div className="dl-filters__row">
          <span className="ts-eyebrow">{t.downloads.filter_format}</span>
          {formats.map((x) => <button key={x} type="button" aria-pressed={fmt === x} className={"chip" + (fmt === x ? " is-on" : "")} onClick={() => setFmt(x)}>{x === "ALL" ? (U.dl_all || "ALL") : x}</button>)}
        </div>
        <div className="dl-filters__row">
          <span className="ts-eyebrow">{t.downloads.filter_family}</span>
          {fams.map((x) => <button key={x} type="button" aria-pressed={fam === x} className={"chip" + (fam === x ? " is-on" : "")} onClick={() => setFam(x)}>{famLabel(x)}</button>)}
        </div>
      </div>
      <table className="dl-table">
        <thead>
          <tr>
            <th>{U.dl_name || "NAME"}</th><th>{t.downloads.type}</th><th>{U.dl_family || "FAMILY"}</th><th>{t.downloads.size}</th><th></th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((a) =>
          <tr key={a.name}>
              <td><span className="dl-thumb" style={{ background: a.bg }}>{a.label}</span> {a.name}</td>
              <td className="ts-mono">{a.fmt}</td>
              <td>{famLabel(a.fam)}</td>
              <td className="ts-mono">{a.size}</td>
              <td className="dl-actions">
                <button className="ts-btn ts-btn--ghost-sm" onClick={() => navigator.clipboard?.writeText(a.name)}>{t.downloads.copy_link}</button>
                <button className="ts-btn ts-btn--gold-sm" onClick={() => {
                const ext = (a.name.match(/\.([^.]+)$/) || [, "pdf"])[1];
                window.AssetGen?.download(a.name, ext, { family: a.fam });
              }}>{t.downloads.download}</button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Page>);

}
function useMemoLib() {
  return uM(() => [
  { name: "touchstone-wordmark.ai", fmt: "AI", fam: "BRAND", size: "412 KB", bg: "var(--ts-paper)", label: "TS" },
  { name: "touchstone-wordmark.eps", fmt: "EPS", fam: "BRAND", size: "318 KB", bg: "var(--ts-paper)", label: "TS" },
  { name: "touchstone-wordmark.svg", fmt: "SVG", fam: "BRAND", size: "  9 KB", bg: "var(--ts-paper)", label: "TS" },
  { name: "touchstone-wordmark.png", fmt: "PNG", fam: "BRAND", size: "286 KB", bg: "var(--ts-paper)", label: "TS" },
  { name: "touchstone-mark.ai", fmt: "AI", fam: "BRAND", size: "204 KB", bg: "var(--ts-gold-100)", label: "ts" },
  { name: "touchstone-mark.svg", fmt: "SVG", fam: "BRAND", size: "  6 KB", bg: "var(--ts-gold-100)", label: "ts" },
  { name: "touchstone-mark-mono.eps", fmt: "EPS", fam: "BRAND", size: "188 KB", bg: "var(--ts-brown-900)", label: "ts" },
  { name: "GEN_Offset_Multi_Guide_Spec_ColorPantoneBuildGuide_20260526.pdf", fmt: "PDF", fam: "BRAND", size: "1.2 MB", bg: "var(--ts-gold-500)", label: "Pn" },
  { name: "SM-2420_Offset_EN_Brochure_Spec_ProductBrochure_20260526.pdf", fmt: "PDF", fam: "WATERPROOF", size: "4.8 MB", bg: "var(--ts-gold-500)", label: "SM" },
  { name: "SM-2420-brochure.indd", fmt: "AI", fam: "WATERPROOF", size: "12 MB", bg: "var(--ts-gold-500)", label: "SM" },
  { name: "SM-2420_Digital_EN_SpecSheet_Engineer_SpecSheet_20260526.docx", fmt: "DOCX", fam: "WATERPROOF", size: "186 KB", bg: "var(--ts-paper)", label: "SM" },
  { name: "UT-230_Offset_EN_Brochure_Spec_ProductBrochure_20260526.pdf", fmt: "PDF", fam: "INJECTION", size: "3.1 MB", bg: "var(--ts-brown-900)", label: "UT" },
  { name: "UT-230_Digital_EN_SpecSheet_Engineer_TechSheet_20260526.pdf", fmt: "PDF", fam: "INJECTION", size: "260 KB", bg: "var(--ts-paper)", label: "UT" },
  { name: "LSS_Offset_EN_Catalog_Spec_LeakSealingCatalog_20260526.pdf", fmt: "PDF", fam: "INJECTION", size: "8.4 MB", bg: "var(--ts-brown-900)", label: "LS" },
  { name: "20L-bucket-dieline.ai", fmt: "AI", fam: "TEMPLATES", size: "920 KB", bg: "var(--ts-gold-100)", label: "20" },
  { name: "20L-bucket-dieline.eps", fmt: "EPS", fam: "TEMPLATES", size: "740 KB", bg: "var(--ts-gold-100)", label: "20" },
  { name: "18LH-cap-dieline.ai", fmt: "AI", fam: "TEMPLATES", size: "412 KB", bg: "var(--ts-gold-100)", label: "LH" },
  { name: "GEN_Digital_EN_Letterhead_Internal_LetterheadA4_20260526.docx", fmt: "DOCX", fam: "TEMPLATES", size: "92 KB", bg: "var(--ts-paper)", label: "Lh" },
  { name: "businesscard-90x55.ai", fmt: "AI", fam: "TEMPLATES", size: "184 KB", bg: "var(--ts-gold-500)", label: "Bc" },
  { name: "presentation-cover-16x9.pptx", fmt: "PPTX", fam: "TEMPLATES", size: "1.8 MB", bg: "var(--ts-brown-900)", label: "Pp" },
  { name: "social-square-1080.png", fmt: "PNG", fam: "TEMPLATES", size: "740 KB", bg: "var(--ts-brown-900)", label: "Sq" },
  { name: "hero-cinematic-2400.jpg", fmt: "JPG", fam: "BRAND", size: "2.4 MB", bg: "var(--ts-brown-900)", label: "Hr" }],
  []);
}

// ─────────────────────────────────────────────────────────── GUIDELINES ──
function GuidelinesSection({ t }) {
  return (
    <Page eyebrow={t.descriptor} title={t.guidelines.title} lede={t.guidelines.lede} spine={t.nav.guidelines}>
      <div className="guide-grid">
        {["g1", "g2", "g3", "g4"].map((k) =>
        <article key={k} className="guide-card">
            <div className="guide-card__num">{k.replace("g", "0")}</div>
            <h3 className="guide-card__t">{t.guidelines[k + "_t"]}</h3>
            <p className="guide-card__d">{t.guidelines[k + "_d"]}</p>
          </article>
        )}
      </div>
      <aside className="guide-contact">
        <div className="ts-eyebrow">{t.guidelines.contact_t}</div>
        <p style={{ maxWidth: 540, marginTop: 8 }}>{t.guidelines.contact_d}</p>
        <div className="ts-mono" style={{ marginTop: 16 }}>touchstone@touchstone-paint.com</div>
      </aside>
    </Page>);

}

// ─── Page chrome ────────────────────────────────────────────────────────
function Page({ eyebrow, title, lede, spine, children }) {
  return (
    <div className="page">
      <div className="page__spine ts-spine"><span>{eyebrow}</span><span>{spine}</span></div>
      <header className="page__head">
        <span className="ts-eyebrow">{spine}</span>
        <h1 className="page__title">{title}</h1>
        <hr className="ts-rule-gold" />
        <p className="page__lede">{lede}</p>
      </header>
      <div className="page__body">{children}</div>
    </div>);

}

function DownloadCluster({ name, formats, family }) {
  return (
    <div className="dlc">
      {formats.map((f) =>
      <button key={f} type="button" className="dlc__btn"
      onClick={() => window.AssetGen?.download(name, f, { family: family || "BRAND" })}>{f}</button>
      )}
    </div>);

}

Object.assign(window, { HomeSection, LogoSection, ColorSection, TypeSection, ImagerySection, TemplatesSection, DownloadsSection, GuidelinesSection });