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

  // Appearance: Auto (follows the device), Light or Dark — remembered.
  // The <head> script applies it before the first paint; this keeps it
  // current when the choice or the device setting changes.
  const [theme, setTheme] = ms_uS(() => {
    let v = null;
    try { v = localStorage.getItem("ts.theme"); } catch (e) {}
    return v === "light" || v === "dark" ? v : "auto";
  });
  ms_uE(() => {
    let mq = null;
    try { mq = window.matchMedia("(prefers-color-scheme: dark)"); } catch (e) {}
    const apply = () => {
      const dark = theme === "dark" || (theme === "auto" && !!(mq && mq.matches));
      const root = document.documentElement;
      root.setAttribute("data-theme", dark ? "dark" : "light");
      root.setAttribute("data-theme-pref", theme);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", dark ? "#13110C" : "#FAF8F2");
    };
    apply();
    try { if (theme === "auto") localStorage.removeItem("ts.theme"); else localStorage.setItem("ts.theme", theme); } catch (e) {}
    if (theme !== "auto" || !mq) return undefined;
    if (mq.addEventListener) mq.addEventListener("change", apply); else mq.addListener(apply);
    return () => { if (mq.removeEventListener) mq.removeEventListener("change", apply); else mq.removeListener(apply); };
  }, [theme]);

  // Route — the first hash segment. "#templates/<template>/<product>" is a
  // deep link (e.g. #templates/tds/UT-230) that the Templates section applies.
  const VALID_ROUTES = ["home", "logo", "color", "type", "imagery", "templates", "downloads", "guidelines"];
  const BRAND = ["logo", "color", "type", "imagery"];
  const TEMPLATE_ALIAS = { brochure: "t_brochure", tds: "t_specsheet", letterhead: "t_letterhead", card: "t_businesscard", label: "t_label20", social: "t_studio", invitation: "t_invitation" };
  const parseHash = (h) => {
    let parts = [];
    try { parts = decodeURIComponent(String(h || "").replace(/^#/, "")).split("/").filter(Boolean); } catch (e) { parts = []; }
    return { r: VALID_ROUTES.includes(parts[0]) ? parts[0] : "home", parts };
  };
  const takeDeepLink = () => {
    const { r, parts } = parseHash(location.hash);
    if (r !== "templates" || parts.length < 2) return;
    const tmpl = TEMPLATE_ALIAS[String(parts[1]).toLowerCase()] || parts[1];
    const product = parts[2] ? String(parts[2]).toUpperCase() : undefined;
    if (window.TsNav) window.TsNav.pending = { template: tmpl, product };
    try { history.replaceState(null, "", "#templates"); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent("ts:intent")); } catch (e) {}
  };
  const [route, setRoute] = ms_uS(() => { takeDeepLink(); return parseHash(location.hash).r; });
  ms_uE(() => {
    const onHash = () => { takeDeepLink(); setRoute(parseHash(location.hash).r); };
    window.addEventListener("hashchange", onHash); return () => window.removeEventListener("hashchange", onHash);
  }, []);
  // Going to another section starts at its top. The tab bar instead returns
  // to where that tab was left (and a second tap goes to the top), as tab
  // bars do on phones.
  const scrollMem = ms_uR({});
  const go = (k, opts) => {
    const same = k === route;
    scrollMem.current[route] = window.scrollY;
    location.hash = k; setRoute(k);
    const y = !same && opts && opts.restore ? scrollMem.current[k] || 0 : 0;
    if (same) window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    else if (y > 0) requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, y)));
    else window.scrollTo(0, 0);
  };
  // The Brand tab returns to the brand section last read.
  const lastBrand = ms_uR("logo");
  if (BRAND.includes(route)) lastBrand.current = route;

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

  // Universal search: header button, Ctrl/⌘+K anywhere, "/" outside a field.
  const [searchOpen, setSearchOpen] = ms_uS(false);
  ms_uE(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.isComposing) return;
      const k = String(e.key || "").toLowerCase();
      const el = e.target;
      const typing = el && (el.isContentEditable || /^(input|textarea|select)$/i.test(el.tagName || ""));
      if ((k === "k" && (e.ctrlKey || e.metaKey) && !e.altKey) || (k === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        e.preventDefault(); setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  ms_uE(() => { setSearchOpen(false); }, [route]);   // never left open over another section
  const U = (t.ui && t.ui.ux) || {};
  const UX = window.TsUX;
  const mainRef = ms_uR(null);
  const headerRef = ms_uR(null);
  UX.useCssHeight(headerRef, "--ts-top");

  const navItems = [
    ["home", t.nav.home], ["logo", t.nav.logo], ["color", t.nav.color], ["type", t.nav.type],
    ["imagery", t.nav.imagery], ["templates", t.nav.templates],
    ["downloads", t.nav.downloads], ["guidelines", t.nav.guidelines],
  ];

  const tabs = [
    { k: "home", icon: "home", label: U.tab_home || t.nav.home, to: "home", on: route === "home" },
    { k: "brand", icon: "brand", label: U.tab_brand || "Brand", to: lastBrand.current, on: BRAND.includes(route) },
    { k: "templates", icon: "templates", label: U.tab_templates || t.nav.templates, to: "templates", on: route === "templates" },
    { k: "downloads", icon: "assets", label: U.tab_assets || t.nav.downloads, to: "downloads", on: route === "downloads" },
    { k: "guidelines", icon: "guide", label: U.tab_guide || t.nav.guidelines, to: "guidelines", on: route === "guidelines" },
  ];
  const brandIdx = BRAND.indexOf(route);
  const flow = BRAND.concat(["templates"]);
  const prev = brandIdx > 0 ? flow[brandIdx - 1] : null;
  const next = brandIdx >= 0 ? flow[brandIdx + 1] : null;

  return (
    <div className="ts-app" data-route={route}>
      <a className="ts-skip" href="#ts-main" onClick={(e) => { e.preventDefault(); if (mainRef.current) { mainRef.current.focus(); mainRef.current.scrollIntoView(); } }}>{U.skip || "Skip to content"}</a>

      {/* ─── TOP RIBBON (large screens) ───────────────────────── */}
      <aside className="ribbon" aria-label="Touchstone Paint Group">
        <div className="ribbon__inner">
          <span className="ts-spine">{t.descriptor}</span>
          <span className="ts-spine ribbon__center">{t.tagline}</span>
          <span className="ts-spine">{t.common.version}</span>
        </div>
      </aside>

      {/* ─── HEADER ───────────────────────────────────────────── */}
      <header className="topbar" ref={headerRef}>
        <button type="button" className="topbar__brand" onClick={() => go("home")}>
          <img src="assets/logo-mark-transparent.png" alt="" />
          <div className="topbar__wm">
            <span className="topbar__wm-name">TOUCHSTONE</span>
            <span className="topbar__wm-sub">{(t.ui && t.ui.wm_sub) || "Design Guide"}</span>
            <span className="sr-only"> — {t.nav.home}</span>
          </div>
        </button>

        <nav className="topbar__nav" id="ts-nav" aria-label={U.main_nav || t.common.menu}>
          {navItems.map(([k, label]) => (
            <button key={k} className={"topbar__navlink" + (route === k ? " is-on" : "")} aria-current={route === k ? "page" : undefined} onClick={() => go(k)}>
              {label}
            </button>
          ))}
        </nav>

        <div className="topbar__tools">
          <button type="button" className="topbar__search" onClick={() => setSearchOpen(true)} aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K /" aria-label={U.search_ph || t.common.search}>
            <UX.Icon name="search" size={20} />
            <span className="topbar__search-l">{U.search || "Search"}</span>
            <kbd className="topbar__kbd" aria-hidden="true">/</kbd>
          </button>
          <LangSwitcher lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
        </div>
      </header>

      {/* ─── BRAND SECTIONS (small screens: the four brand chapters share one tab) ─ */}
      {brandIdx >= 0 && (
        <div className="subnav">
          <UX.Segmented nav label={U.brand_nav || "Brand sections"} value={route} onChange={go}
            options={BRAND.map((k) => ({ value: k, label: t.nav[k] }))} />
        </div>
      )}

      {/* ─── MAIN ─────────────────────────────────────────────── */}
      <main className="ts-main" id="ts-main" ref={mainRef} tabIndex={-1} data-route={route}>
        {route === "home"       && <HomeSection t={t} go={go} openSearch={() => setSearchOpen(true)} />}
        {route === "logo"       && <LogoSection t={t} />}
        {route === "color"      && <ColorSection t={t} />}
        {route === "type"       && <TypeSection t={t} />}
        {route === "imagery"    && <ImagerySection t={t} />}
        {route === "templates"  && <TemplatesSection t={t} lang={lang} />}
        {route === "downloads"  && <DownloadsSection t={t} />}
        {route === "guidelines" && <GuidelinesSection t={t} />}
        {brandIdx >= 0 && (
          <nav className="pager" aria-label={t.common.back + " / " + t.common.next}>
            {prev ? <button type="button" className="pager__b" onClick={() => go(prev)}><span className="pager__k">← {t.common.back}</span><span className="pager__t">{t.nav[prev]}</span></button> : <span />}
            {next ? <button type="button" className="pager__b pager__b--next" onClick={() => go(next)}><span className="pager__k">{t.common.next} →</span><span className="pager__t">{t.nav[next]}</span></button> : <span />}
          </nav>
        )}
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

      {/* ─── TAB BAR (phones and tablets: navigation within thumb reach) ─ */}
      <nav className="tabbar" aria-label={U.main_nav || t.common.menu}>
        {tabs.map((x) => (
          <button key={x.k} type="button" className={"tabbar__b" + (x.on ? " is-on" : "")} aria-current={x.on ? "page" : undefined} onClick={() => go(x.to, { restore: true })}>
            <UX.Icon name={x.icon} />
            <span className="tabbar__l">{x.label}</span>
          </button>
        ))}
      </nav>

      <UX.Search open={searchOpen} onClose={() => setSearchOpen(false)} t={t} lang={lang} setLang={setLang} go={go} setTheme={setTheme} />
    </div>
  );
}

// Display and language: appearance (Auto / Light / Dark) and interface
// language in one place, as Apple, Samsung and Tesla group them in Settings.
function LangSwitcher({ lang, setLang, theme, setTheme }) {
  const [open, setOpen] = ms_uS(false);
  const ref = ms_uR(null);
  useDismiss(open, () => setOpen(false), ref);
  const cur = window.TS_I18N[lang] || window.TS_I18N.en;
  const U = (cur.ui && cur.ui.ux) || {};
  const UX = window.TsUX;
  const BCP = { en: "en", zh: "zh-Hant-TW", ja: "ja", vi: "vi", ms: "ms" };
  const looks = [["auto", "auto"], ["light", "sun"], ["dark", "moon"]].map(([v, icon]) => ({ value: v, icon, label: U["theme_" + v] || v }));
  return (
    <div className="lang" ref={ref}>
      <button type="button" className="lang__btn" onClick={() => setOpen((o) => !o)} aria-haspopup="true" aria-expanded={open}>
        <span className="sr-only">{U.display_lang || "Display & language"}: </span>
        <UX.Icon name={theme === "dark" ? "moon" : theme === "light" ? "sun" : "auto"} size={16} />
        <span className="lang__code">{cur.code}</span>{" "}
        <span className="lang__label">{cur.label}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true" focusable="false"><path d="M1 1 L5 5 L9 1" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
      </button>
      {open && (
        <div className="lang__menu">
          <div className="lang__sec">
            <span className="ts-eyebrow lang__h" aria-hidden="true">{U.appearance || "Appearance"}</span>
            <UX.Segmented kind="radio" className="lang__looks" label={U.appearance || "Appearance"} value={theme} onChange={setTheme} options={looks} />
          </div>
          <div className="lang__sec" role="group" aria-label={U.language || "Language"}>
            <span className="ts-eyebrow lang__h" aria-hidden="true">{U.language || "Language"}</span>
            {Object.keys(window.TS_I18N).map((k) => (
              <button type="button" key={k} lang={BCP[k]} className={"lang__opt" + (lang === k ? " is-on" : "")} aria-pressed={lang === k} onClick={() => { setLang(k); setOpen(false); }}>
                <span className="lang__code">{window.TS_I18N[k].code}</span>{" "}
                <span className="lang__label">{window.TS_I18N[k].label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
