/* Touchstone Design Guide — main shell, navigation, language switcher */
const { useState: ms_uS, useEffect: ms_uE, useRef: ms_uR } = React;

// Close a popup on a tap/click outside it or on Escape.
function useDismiss(open, close, ref) {
  ms_uE(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) close(); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown, true); document.removeEventListener("keydown", onKey); };
  }, [open]);
}
const reducedMotion = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };

function App() {
  // Language
  // First visit follows the device language; afterwards the user's choice
  // is remembered. Storage may be unavailable (private mode, previews).
  const [lang, setLang] = ms_uS(() => {
    const ok = (l) => l && window.TS_I18N[l] ? l : null;
    let saved = null;
    try { saved = localStorage.getItem("ts.lang"); } catch (e) {}
    if (ok(saved)) return saved;
    const prefs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]).map((x) => String(x).toLowerCase());
    for (const p of prefs) {
      const base = p.slice(0, 2);
      if (ok(base)) return base;
    }
    return "en";
  });
  ms_uE(() => {
    try { localStorage.setItem("ts.lang", lang); } catch (e) {}
    const BCP = { en: "en", zh: "zh-Hant-TW", ja: "ja", vi: "vi", ms: "ms" };
    document.documentElement.lang = BCP[lang] || "en";
    document.documentElement.setAttribute("data-ui-lang", lang);
  }, [lang]);
  const t = window.TS_I18N[lang] || window.TS_I18N.en;

  // Route
  const VALID_ROUTES = ["home", "logo", "color", "type", "imagery", "templates", "downloads", "guidelines"];
  const normRoute = (h) => { const r = h.replace("#", "") || "home"; return VALID_ROUTES.includes(r) ? r : "home"; };
  const [route, setRoute] = ms_uS(() => normRoute(location.hash));
  ms_uE(() => {
    const onHash = () => setRoute(normRoute(location.hash));
    window.addEventListener("hashchange", onHash); return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const go = (k) => { location.hash = k; setRoute(k); window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" }); };

  // Document title — follows the project naming convention (see CLAUDE.md):
  //   <product_article_code>_<print_type>_<lang>_<media>_<audience>_<YYYYMMDD>_<name>
  // The title drives the default filename when the user prints the page or
  // saves it as PDF via the browser (Cmd+P / Ctrl+P), so it must always be a
  // convention-compliant stem.
  ms_uE(() => {
    const LANG_MAP = { en: "EN", zh: "ZH-TW", ja: "JA", vi: "VI", ms: "MS" };
    const SECTION_NAME = {
      home:       "DesignGuide-Home",
      logo:       "DesignGuide-Logo",
      color:      "DesignGuide-Color",
      type:       "DesignGuide-Type",
      imagery:    "DesignGuide-Imagery",
      templates:  "DesignGuide-Templates",
      downloads:  "DesignGuide-AssetLibrary",
      guidelines: "DesignGuide-Guidelines",
    };
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    const ymd = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
    const langCode = LANG_MAP[lang] || String(lang || "EN").toUpperCase();
    const name = SECTION_NAME[route] || "DesignGuide";
    document.title = `GEN_Digital_${langCode}_Guide_Internal_${name}_${ymd}`;
  }, [lang, route]);

  // Mobile nav
  const [navOpen, setNavOpen] = ms_uS(false);
  const headerRef = ms_uR(null);
  useDismiss(navOpen, () => setNavOpen(false), headerRef);

  const navItems = [
    ["home", t.nav.home], ["logo", t.nav.logo], ["color", t.nav.color], ["type", t.nav.type],
    ["imagery", t.nav.imagery], ["templates", t.nav.templates],
    ["downloads", t.nav.downloads], ["guidelines", t.nav.guidelines],
  ];

  return (
    <div className="ts-app">
      {/* ─── TOP RIBBON ───────────────────────────────────────── */}
      <div className="ribbon">
        <div className="ribbon__inner">
          <span className="ts-spine">{t.descriptor}</span>
          <span className="ts-spine ribbon__center">{t.tagline}</span>
          <span className="ts-spine">{t.common.version}</span>
        </div>
      </div>

      {/* ─── HEADER ───────────────────────────────────────────── */}
      <header className="topbar" ref={headerRef}>
        <button className="topbar__brand" onClick={() => go("home")}>
          <img src="assets/logo-mark-transparent.png" alt="Touchstone" />
          <div className="topbar__wm">
            <span className="topbar__wm-name">TOUCHSTONE</span>
            <span className="topbar__wm-sub">{(t.ui && t.ui.wm_sub) || "Design Guide"}</span>
          </div>
        </button>

        <nav className="topbar__nav" id="ts-nav" data-open={navOpen} aria-label={t.common.menu}>
          {navItems.map(([k, label]) => (
            <button key={k} className={"topbar__navlink" + (route === k ? " is-on" : "")} aria-current={route === k ? "page" : undefined} onClick={() => { go(k); setNavOpen(false); }}>
              {label}
            </button>
          ))}
        </nav>

        <div className="topbar__tools">
          <LangSwitcher lang={lang} setLang={setLang} />
          <button className="topbar__menu" onClick={() => setNavOpen((o) => !o)} aria-label={t.common.menu} aria-expanded={navOpen} aria-controls="ts-nav">
            <svg width="22" height="14" viewBox="0 0 22 14"><path d="M0 1 H22 M0 7 H22 M0 13 H22" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>
      </header>

      {/* ─── MAIN ─────────────────────────────────────────────── */}
      <main className="ts-main" data-route={route}>
        {route === "home"       && <HomeSection t={t} go={go} />}
        {route === "logo"       && <LogoSection t={t} />}
        {route === "color"      && <ColorSection t={t} />}
        {route === "type"       && <TypeSection t={t} />}
        {route === "imagery"    && <ImagerySection t={t} />}
        {route === "templates"  && <TemplatesSection t={t} lang={lang} />}
        {route === "downloads"  && <DownloadsSection t={t} />}
        {route === "guidelines" && <GuidelinesSection t={t} />}
      </main>

      {/* ─── FOOTER ───────────────────────────────────────────── */}
      <footer className="ts-foot">
        <div className="ts-foot__inner">
          <div>
            <img src="assets/logo-mark-transparent.png" alt="" style={{ height: 28 }} />
            <div className="ts-spine" style={{ marginTop: 8 }}>{t.descriptor}</div>
          </div>
          <div className="ts-foot__cols">
            <div>
              <div className="ts-eyebrow">{(t.ui && t.ui.foot_sections) || "SECTIONS"}</div>
              <ul>{navItems.slice(1, 6).map(([k, l]) => <li key={k}><a href={`#${k}`}>{l}</a></li>)}</ul>
            </div>
            <div>
              <div className="ts-eyebrow">{(t.ui && t.ui.foot_resources) || "RESOURCES"}</div>
              <ul>{navItems.slice(6).map(([k, l]) => <li key={k}><a href={`#${k}`}>{l}</a></li>)}</ul>
            </div>
            <div>
              <div className="ts-eyebrow">{(t.ui && t.ui.foot_contact) || "CONTACT"}</div>
              <ul>
                <li>touchstone@touchstone-paint.com</li>
                <li>{(t.ui && t.ui.foot_hq) || "Taoyuan · Taiwan (HQ)"}</li>
                <li>{(t.ui && t.ui.foot_branches) || "Hong Kong · Malaysia · Vietnam"}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="ts-foot__legal">
          <span className="ts-spine">© {new Date().getFullYear()} TOUCHSTONE PAINT GROUP LTD.</span>
          <span className="ts-spine">{t.common.version}</span>
        </div>
      </footer>
    </div>
  );
}

function LangSwitcher({ lang, setLang }) {
  const [open, setOpen] = ms_uS(false);
  const ref = ms_uR(null);
  useDismiss(open, () => setOpen(false), ref);
  const cur = window.TS_I18N[lang] || window.TS_I18N.en;
  return (
    <div className="lang" ref={ref}>
      <button className="lang__btn" onClick={() => setOpen((o) => !o)} aria-haspopup="true" aria-expanded={open} aria-label={cur.label}>
        <span className="lang__code">{cur.code}</span>
        <span className="lang__label">{cur.label}</span>
        <svg width="10" height="6" viewBox="0 0 10 6"><path d="M1 1 L5 5 L9 1" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
      </button>
      {open && (
        <div className="lang__menu">
          {Object.keys(window.TS_I18N).map((k) => (
            <button key={k} lang={{ en: "en", zh: "zh-Hant-TW", ja: "ja", vi: "vi", ms: "ms" }[k]} className={"lang__opt" + (lang === k ? " is-on" : "")} aria-pressed={lang === k} onClick={() => { setLang(k); setOpen(false); }}>
              <span className="lang__code">{window.TS_I18N[k].code}</span>
              <span className="lang__label">{window.TS_I18N[k].label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
