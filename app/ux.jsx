/* Touchstone Design Guide — interaction layer shared by every section.

   useMedia      responsive hook
   Icon          line icons for the tab bar and tools
   Sheet         one modal surface: bottom sheet on phones, dialog on larger screens
   Segmented     segmented control (tabs or navigation)
   Search        universal search: products, templates, sections, files, language —
                 results act directly (open a TDS for a product, download a file)
   Picker        searchable chooser (products) in a Sheet
   TsNav         hand an intent ("open this template for this product") to Templates

   Principles applied (see README "Interface principles"): controls within thumb
   reach on small screens, one consistent way to choose and to search, clear
   feedback, and nothing that needs a mouse or a keyboard to work.            */
(function () {
  const { useState, useEffect, useRef, useMemo } = React;

  /* ── helpers ─────────────────────────────────────────────────────────── */
  const useMedia = (q) => {
    const get = () => { try { return window.matchMedia(q).matches; } catch (e) { return false; } };
    const [m, setM] = useState(get);
    useEffect(() => {
      let mq; try { mq = window.matchMedia(q); } catch (e) { return undefined; }
      const on = () => setM(mq.matches);
      on();
      if (mq.addEventListener) mq.addEventListener("change", on); else mq.addListener(on);
      return () => { if (mq.removeEventListener) mq.removeEventListener("change", on); else mq.removeListener(on); };
    }, [q]);
    return m;
  };
  // Publish an element's height as a CSS variable, so sticky bars stack
  // exactly under one another in every language and at every width.
  const useCssHeight = (ref, name, on) => {
    useEffect(() => {
      const el = ref.current, root = document.documentElement;
      if (!el || on === false) { root.style.removeProperty(name); return undefined; }
      const set = () => root.style.setProperty(name, Math.round(el.getBoundingClientRect().height) + "px");
      set();
      if (typeof ResizeObserver === "undefined") { window.addEventListener("resize", set); return () => { window.removeEventListener("resize", set); root.style.removeProperty(name); }; }
      const ro = new ResizeObserver(set); ro.observe(el);
      return () => { ro.disconnect(); root.style.removeProperty(name); };
    }, [on]);
  };
  const ux = (t) => (t && t.ui && t.ui.ux) || {};
  // Case-, accent- and punctuation-insensitive matching ("ut230" finds UT-230).
  const fold = (s) => String(s == null ? "" : s).normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const squash = (s) => fold(s).replace(/[\s\-_.·/—–,()]+/g, "");
  // Lower is better: 1 code · 2 code prefix · 3 title start · 4 start of a
  // title word · 5 inside the title · 6 other text · 7 loose. -1 = no match.
  function score(it, q) {
    const qf = fold(q).trim(), qs = squash(q);
    if (!qs) return 0;
    const key = it._key || (it._key = squash(it.code || ""));
    const title = it._title || (it._title = fold(it.title));
    const words = it._words || (it._words = title.split(/[\s\-_.·/—–,()&:+]+/).filter(Boolean));
    const hay = it._hay || (it._hay = fold([it.code, it.title, it.sub, it.hay].filter(Boolean).join(" ")));
    const hayS = it._hayS || (it._hayS = squash(hay));
    const toks = qf.split(/\s+/).filter(Boolean);
    if (key && key === qs) return 1;
    if (key && key.indexOf(qs) === 0) return 2;
    if (title.indexOf(qf) === 0) return 3;
    if (toks.every((k) => words.some((w) => w.indexOf(k) === 0)) || (key && key.indexOf(qs) > 0)) return 4;
    // One or two Latin letters only count at the start of a word ("ep" must
    // not find "deep"); longer words and CJK text may match anywhere.
    const hayWords = it._hayW || (it._hayW = hay.split(/[\s\-_.·/—–,()&:+]+/).filter(Boolean));
    const inside = (text, list) => (k) => k.length < 3 && /^[\x00-\x7f]+$/.test(k) ? list.some((w) => w.indexOf(k) === 0) : text.indexOf(k) >= 0;
    if (toks.every(inside(title, words))) return 5;
    if (toks.every(inside(hay, hayWords))) return 6;
    if (qs.length >= 4 && hayS.indexOf(qs) >= 0) return 7;
    return -1;
  }
  const rank = (arr, q, max) => arr.map((it) => [score(it, q), it]).filter((x) => x[0] >= 0).sort((a, b) => a[0] - b[0]).slice(0, max);

  /* ── icons (24 px, stroke) ───────────────────────────────────────────── */
  const PATHS = {
    home: "M4 11.5 12 4.5l8 7V20h-5.5v-6h-5v6H4z",
    brand: "M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM16.5 13.2a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6z",
    templates: "M7 3.5h7.5L18 7v13.5H7zM14.5 3.5V7H18M10 12h5M10 15.5h5",
    assets: "M12 4v10.5M8 10.8l4 3.9 4-3.9M5 15.5V19.5h14v-4",
    guide: "M12 7.2C10.6 5.9 8.6 5.3 5 5.3v12.5c3.6 0 5.6.6 7 1.9 1.4-1.3 3.4-1.9 7-1.9V5.3c-3.6 0-5.6.6-7 1.9zM12 7.2v12.5",
    search: "M10.8 4.8a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15.2 15.2 20 20",
    close: "M6 6l12 12M18 6 6 18",
    chevron: "M6.5 9.5 12 15l5.5-5.5",
    check: "M5 12.5 10 17.5 19 7.5",
    tag: "M4.5 4.5h7.2l8 8-7.2 7.2-8-8zM8.6 8.6h.01",
    sun: "M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6zM12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6",
    moon: "M19.5 14.6A7.6 7.6 0 0 1 9.4 4.5a7.6 7.6 0 1 0 10.1 10.1z",
    auto: ["M12 4.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15z", { d: "M12 4.5a7.5 7.5 0 0 1 0 15z", fill: true }],
  };
  const Icon = ({ name, size = 22 }) => {
    const P = PATHS[name] || "";
    return (
      <svg className="ux-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        {(Array.isArray(P) ? P : [P]).map((p, i) => typeof p === "string" ? <path key={i} d={p} /> : <path key={i} d={p.d} fill="currentColor" stroke="none" />)}
      </svg>);
  };

  /* ── Sheet ───────────────────────────────────────────────────────────── */
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function Sheet({ open, onClose, title, closeLabel, tall, className, children }) {
    const ref = useRef(null);
    const last = useRef(null);
    useEffect(() => {
      if (!open) return undefined;
      last.current = document.activeElement;
      const el = ref.current;
      const onKey = (e) => {
        if (e.key === "Escape") { e.stopPropagation(); onClose(); return; }
        if (e.key !== "Tab" || !el) return;
        const f = [...el.querySelectorAll(FOCUSABLE)].filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], end = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
        else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
      };
      document.addEventListener("keydown", onKey, true);
      document.documentElement.classList.add("ux-lock");
      // Android back gesture / button closes the sheet instead of leaving the page.
      let watcher = null;
      if (typeof window.CloseWatcher === "function") { try { watcher = new window.CloseWatcher(); watcher.onclose = () => onClose(); } catch (e) { watcher = null; } }
      const tm = setTimeout(() => {
        const target = el && (el.querySelector("[data-autofocus]") || el.querySelector(FOCUSABLE));
        if (target) target.focus({ preventScroll: true });
      }, 40);
      return () => {
        clearTimeout(tm);
        if (watcher) { try { watcher.destroy(); } catch (e) {} }
        document.removeEventListener("keydown", onKey, true);
        document.documentElement.classList.remove("ux-lock");
        const back = last.current;
        if (back && back.isConnected && back.focus) { try { back.focus({ preventScroll: true }); } catch (e) {} }
      };
    }, [open]);
    // Follow the visible area, so an on-screen keyboard never covers the list.
    const [vv, setVv] = useState(null);
    useEffect(() => {
      const v = open && window.visualViewport;
      if (!v) return undefined;
      const on = () => setVv({ height: Math.round(v.height), top: Math.round(v.offsetTop), bottom: "auto" });
      on();
      v.addEventListener("resize", on); v.addEventListener("scroll", on);
      return () => { v.removeEventListener("resize", on); v.removeEventListener("scroll", on); };
    }, [open]);
    if (!open) return null;
    return ReactDOM.createPortal(
      <div className="ux-scrim" style={vv || undefined} onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <div ref={ref} className={"ux-sheet" + (tall ? " ux-sheet--tall" : "") + (className ? " " + className : "")} role="dialog" aria-modal="true" aria-label={title}>
          <div className="ux-sheet__head">
            <h2 className="ux-sheet__title">{title}</h2>
            <button type="button" className="ux-iconbtn" onClick={onClose} aria-label={closeLabel || "Close"}><Icon name="close" /></button>
          </div>
          {children}
        </div>
      </div>, document.body);
  }

  /* ── Segmented control ───────────────────────────────────────────────── */
  // kind: "tabs" (switches a view), "radio" (a setting), or nav (links).
  function Segmented({ value, onChange, options, label, nav, kind, className }) {
    const mode = nav ? "nav" : kind === "radio" ? "radio" : "tabs";
    const ref = useRef(null);
    const onKey = (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const i = options.findIndex((o) => o.value === value);
      const n = options[(i + (e.key === "ArrowRight" ? 1 : options.length - 1)) % options.length];
      if (!n) return;
      e.preventDefault(); onChange(n.value);
      requestAnimationFrame(() => { const b = ref.current && ref.current.querySelector('[data-v="' + n.value + '"]'); if (b) b.focus(); });
    };
    const Tag = nav ? "nav" : "div";
    return (
      <Tag ref={ref} className={"ux-seg" + (className ? " " + className : "")} role={mode === "nav" ? undefined : mode === "radio" ? "radiogroup" : "tablist"} aria-label={label} onKeyDown={nav ? undefined : onKey}>
        {options.map((o) => {
          const on = o.value === value;
          return (
            <button key={o.value} type="button" data-v={o.value} className={"ux-seg__b" + (on ? " is-on" : "")}
              role={mode === "nav" ? undefined : mode === "radio" ? "radio" : "tab"}
              aria-selected={mode === "tabs" ? on : undefined} aria-checked={mode === "radio" ? on : undefined} aria-current={mode === "nav" && on ? "page" : undefined}
              tabIndex={nav || on ? 0 : -1} onClick={() => onChange(o.value)}>
              {o.icon && <Icon name={o.icon} size={16} />}{o.label}
            </button>);
        })}
      </Tag>);
  }

  /* ── Result list shared by Search and Picker ─────────────────────────── */
  function ResultList({ groups, sel, setSel, onRun, idBase, current }) {
    let i = -1;
    return (
      <div className="ux-list" role="listbox" id={idBase + "-list"} aria-label={groups.map((g) => g.label).join(", ")}>
        {groups.filter((g) => g.items.length).map((g) => (
          <div key={g.key} role="group" aria-label={g.label} className="ux-list__grp">
            <div className="ux-list__h ts-eyebrow" aria-hidden="true">{g.label}</div>
            {g.items.map((it) => {
              i += 1; const n = i; const cur = current != null && current === it.value;
              return (
                <button type="button" role="option" key={it.id} id={idBase + "-o" + n} aria-selected={sel === n}
                  className={"ux-opt" + (sel === n ? " is-sel" : "") + (cur ? " is-cur" : "")}
                  onMouseMove={() => { if (sel !== n) setSel(n); }} onClick={(e) => onRun(it, e)}>
                  {it.code && <span className="ux-opt__code">{it.code}</span>}
                  <span className="ux-opt__t">
                    <span className="ux-opt__title">{it.title}</span>
                    {it.sub && <span className="ux-opt__sub">{it.sub}</span>}
                  </span>
                  {cur ? <span className="ux-opt__meta"><Icon name="check" size={18} /></span> : it.meta && <span className="ux-opt__meta">{it.meta}</span>}
                </button>);
            })}
          </div>))}
      </div>);
  }
  // Keyboard handling for an input that drives a ResultList.
  function useListNav(flat, onRun, idBase) {
    const [sel, setSel] = useState(0);
    useEffect(() => { if (sel > flat.length - 1) setSel(0); }, [flat.length]);
    useEffect(() => { const el = document.getElementById(idBase + "-o" + sel); if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" }); }, [sel]);
    const onKeyDown = (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => flat.length ? (s + 1) % flat.length : 0); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => flat.length ? (s - 1 + flat.length) % flat.length : 0); }
      else if (e.key === "Enter") { e.preventDefault(); if (flat[sel]) onRun(flat[sel], e); }
    };
    return { sel, setSel, onKeyDown };
  }
  const SearchInput = ({ value, onChange, onKeyDown, placeholder, idBase, sel, hasResults }) => (
    <div className="ux-search">
      <Icon name="search" size={20} />
      <input data-autofocus="" className="ux-search__in" type="search" value={value} placeholder={placeholder} aria-label={placeholder}
        role="combobox" aria-expanded="true" aria-controls={idBase + "-list"} aria-autocomplete="list"
        aria-activedescendant={hasResults ? idBase + "-o" + sel : undefined}
        autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} enterKeyHint="search"
        onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} />
    </div>);

  /* ── TsNav: intents for the Templates section ────────────────────────── */
  const TsNav = {
    pending: null,
    open(intent) {
      TsNav.pending = intent || null;
      if ((location.hash.replace("#", "").split("/")[0] || "home") !== "templates") location.hash = "templates";
      try { window.dispatchEvent(new CustomEvent("ts:intent")); } catch (e) {}
      try { window.scrollTo({ top: 0 }); } catch (e) { window.scrollTo(0, 0); }
    },
    take() { const p = TsNav.pending; TsNav.pending = null; return p; },
  };
  const TEMPLATE_IDS = ["t_brochure", "t_specsheet", "t_letterhead", "t_businesscard", "t_label20", "t_studio", "t_invitation"];
  const PRODUCT_TEMPLATES = ["t_specsheet", "t_brochure", "t_label20"];
  const THEMES = ["auto", "light", "dark"];
  const SECTION_IDS = ["home", "logo", "color", "type", "imagery", "templates", "downloads", "guidelines"];
  const hasLabel = (id) => { try { return typeof LABEL20_CODES !== "undefined" && LABEL20_CODES.indexOf(id) >= 0; } catch (e) { return false; } };
  const productText = (id, lang) => (window.TsProductText && window.TsProductText.get(id, lang)) || (window.TS_PRODUCT_BY_ID || {})[id] || {};
  const familyText = (fam, lang) => (window.TsProductText && window.TsProductText.family && window.TsProductText.family(fam, lang)) || fam || "";
  const RECENT_KEY = "ts.recent";
  const loadRecent = () => { try { const a = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); return Array.isArray(a) ? a.slice(0, 6) : []; } catch (e) { return []; } };
  const pushRecent = (id) => { try { const a = [id].concat(loadRecent().filter((x) => x !== id)).slice(0, 6); localStorage.setItem(RECENT_KEY, JSON.stringify(a)); } catch (e) {} };

  /* ── Universal search ────────────────────────────────────────────────── */
  function buildIndex(t, lang, go, setLang, setTheme) {
    const en = (window.TS_I18N && window.TS_I18N.en) || t;
    const sections = SECTION_IDS.map((k) => ({ id: "s:" + k, title: t.nav[k], hay: en.nav[k], run: () => go(k) }));
    const tn = (t.ui && t.ui.ux && t.ui.ux.tn) || {}, tnEn = (en.ui && en.ui.ux && en.ui.ux.tn) || {};
    const templates = TEMPLATE_IDS.map((k) => ({ id: "t:" + k, k, title: t.templates[k], hay: [en.templates[k], tn[k], tnEn[k]].filter(Boolean).join(" "), run: () => TsNav.open({ template: k }) }));
    const products = (window.TS_PRODUCTS || []).map((p) => {
      const lp = productText(p.id, lang);
      return { id: "p:" + p.id, value: p.id, code: p.id, title: lp.name || p.name, sub: familyText(p.family, lang),
        hay: [p.name, p.family, p.category, lp.headline, p.headline].filter(Boolean).join(" "), run: () => TsNav.open({ product: p.id }) };
    });
    const L = String(lang || "en").slice(0, 2);
    const files = (window.TS_ASSET_LIB || []).filter((a) => a.kind !== "template").map((a) => ({
      id: "f:" + a.id, title: (a.name && (a.name[L] || a.name.en)) || a.id, sub: a.file || "", meta: a.fmt,
      hay: [a.name && a.name.en, a.fmt, a.fam].filter(Boolean).join(" "),
      run: () => { if (window.TsAssets) window.TsAssets.download(a, null); },
    }));
    const langs = Object.keys(window.TS_I18N || {}).map((k) => ({ id: "l:" + k, title: window.TS_I18N[k].label, meta: window.TS_I18N[k].code, hay: k + " language", run: () => setLang(k) }));
    // Appearance is a setting that search changes directly.
    const U = ux(t), Ue = ux(en);
    const looks = setTheme ? THEMES.map((v) => ({ id: "a:" + v, title: (U.appearance || "Appearance") + " · " + (U["theme_" + v] || v),
      hay: [U.theme_hay, Ue.theme_hay, Ue["theme_" + v], v, "theme appearance mode"].filter(Boolean).join(" "), run: () => setTheme(v) })) : [];
    return { sections, templates, products, files, langs, looks };
  }
  function Search({ open, onClose, t, lang, setLang, go, setTheme }) {
    const U = ux(t);
    const [q, setQ] = useState("");
    useEffect(() => { if (open) setQ(""); }, [open]);
    const index = useMemo(() => buildIndex(t, lang, go, setLang, setTheme), [t, lang]);
    const groups = useMemo(() => {
      if (!squash(q)) {
        const all = [].concat(index.sections, index.templates, index.products, index.files, index.langs, index.looks);
        const rec = loadRecent().map((id) => all.find((x) => x.id === id)).filter(Boolean);
        return [
          { key: "recent", label: U.recent || "Recent", items: rec },
          { key: "templates", label: U.grp_templates || "Templates", items: index.templates },
          { key: "sections", label: U.grp_sections || "Sections", items: index.sections },
        ];
      }
      const createRow = (p, k) => ({ id: "c:" + k + ":" + p.value, code: p.code, title: t.templates[k], sub: p.title, run: () => TsNav.open({ template: k, product: p.value }) });
      const fits = (p, k) => PRODUCT_TEMPLATES.indexOf(k) >= 0 && (k !== "t_label20" || hasLabel(p.value));
      const prods = rank(index.products, q, 8);
      let create = [];
      // "ut230 tds", "label ut-501": a document and a product in one query.
      const toks = fold(q).trim().split(/\s+/).filter(Boolean);
      const isDoc = (k) => index.templates.some((it) => { const sc = score(it, k); return sc >= 0 && sc <= 5; });
      const docT = toks.filter(isDoc), prodT = toks.filter((k) => !isDoc(k));
      if (docT.length && prodT.length) {
        const docs = index.templates.filter((it) => docT.every((k) => score(it, k) >= 0));
        rank(index.products, prodT.join(" "), 3).forEach((x) => docs.forEach((d) => { if (fits(x[1], d.k)) create.push(createRow(x[1], d.k)); }));
      }
      // The query names one product (or two) by code: offer its documents directly.
      const exact = prods.filter((x) => x[0] <= 2);
      if (!create.length && exact.length && exact.length <= 2) exact.forEach((x) => PRODUCT_TEMPLATES.forEach((k) => { if (fits(x[1], k)) create.push(createRow(x[1], k)); }));
      const mk = (key, label, ranked) => ({ key, label, items: ranked.map((x) => x[1]), best: ranked.length ? ranked[0][0] : 99 });
      const rest = [
        mk("templates", U.grp_templates || "Templates", rank(index.templates, q, 7)),
        mk("sections", U.grp_sections || "Sections", rank(index.sections, q, 8)),
        mk("products", U.grp_products || "Products", prods),
        mk("looks", U.appearance || "Appearance", rank(index.looks, q, 3)),
        mk("langs", U.grp_lang || "Interface language", rank(index.langs, q, 5)),
        mk("files", U.grp_files || "Files", rank(index.files, q, 8)),
      ].map((g, n) => [g, n]).sort((a, b) => a[0].best - b[0].best || a[1] - b[1]).map((x) => x[0]);
      return [{ key: "create", label: U.grp_create || "Create", items: create.slice(0, 6) }].concat(rest);
    }, [index, q, open]);
    const flat = groups.reduce((a, g) => a.concat(g.items), []);
    const run = (it) => { pushRecent(it.id); onClose(); setTimeout(() => it.run(), 0); };
    const nav = useListNav(flat, run, "ux-s");
    useEffect(() => { nav.setSel(0); }, [q]);
    return (
      <Sheet open={open} onClose={onClose} title={U.search || "Search"} closeLabel={t.common.close} tall className="ux-sheet--search">
        <SearchInput value={q} onChange={setQ} onKeyDown={nav.onKeyDown} placeholder={U.search_ph || "Search products, templates, files…"} idBase="ux-s" sel={nav.sel} hasResults={flat.length > 0} />
        <div className="ux-sheet__body">
          {flat.length === 0
            ? <p className="ux-empty" role="status">{(U.no_results || "No results for “{q}”.").replace("{q}", q.trim())}<br /><span>{U.search_tip || ""}</span></p>
            : <ResultList groups={groups} sel={nav.sel} setSel={nav.setSel} onRun={run} idBase="ux-s" />}
          {!squash(q) && U.search_tip && <p className="ux-sheet__note">{U.search_tip}</p>}
        </div>
      </Sheet>);
  }

  /* ── Picker: a searchable chooser ────────────────────────────────────── */
  function Picker({ value, options, onChange, label, placeholder, t, className }) {
    const U = ux(t);
    const [open, setOpen] = useState(false);
    const [q, setQ] = useState("");
    useEffect(() => { if (open) setQ(""); }, [open]);
    const cur = options.find((o) => o.value === value) || options[0] || {};
    const groups = useMemo(() => {
      const out = [];
      (squash(q) ? rank(options, q, 200) : options.map((o) => [0, o])).forEach(([, o]) => {
        const key = squash(q) ? "all" : (o.group || "all");
        let g = out.find((x) => x.key === key);
        if (!g) { g = { key, label: squash(q) ? label : (o.group || label), items: [] }; out.push(g); }
        g.items.push(o);
      });
      return out;
    }, [options, q, open]);
    const flat = groups.reduce((a, g) => a.concat(g.items), []);
    const run = (it) => { setOpen(false); if (it.value !== value) onChange(it.value); };
    const nav = useListNav(flat, run, "ux-p");
    useEffect(() => { if (open) nav.setSel(Math.max(0, flat.findIndex((o) => o.value === value))); }, [open]);
    useEffect(() => { if (squash(q)) nav.setSel(0); }, [q]);
    return (
      <React.Fragment>
        <button type="button" className={"ux-pick" + (className ? " " + className : "")} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
          <span className="ux-pick__l">{label}</span>
          <span className="ux-pick__v">
            {cur.code && <b className="ux-pick__code">{cur.code}</b>}
            <span className="ux-pick__name">{cur.title || ""}</span>
          </span>
          <Icon name="chevron" size={18} />
        </button>
        <Sheet open={open} onClose={() => setOpen(false)} title={placeholder || label} closeLabel={t.common.close} tall className="ux-sheet--pick">
          <SearchInput value={q} onChange={setQ} onKeyDown={nav.onKeyDown} placeholder={U.search_products || "Search by code or name"} idBase="ux-p" sel={nav.sel} hasResults={flat.length > 0} />
          <div className="ux-sheet__body">
            {flat.length === 0
              ? <p className="ux-empty" role="status">{(U.no_results || "No results for “{q}”.").replace("{q}", q.trim())}</p>
              : <ResultList groups={groups} sel={nav.sel} setSel={nav.setSel} onRun={run} idBase="ux-p" current={value} />}
          </div>
        </Sheet>
      </React.Fragment>);
  }

  window.TsUX = { useMedia, useCssHeight, ux, THEMES, Icon, Sheet, Segmented, Search, Picker, fold, squash, score, productText, familyText, TEMPLATE_IDS };
  window.TsNav = TsNav;
})();
