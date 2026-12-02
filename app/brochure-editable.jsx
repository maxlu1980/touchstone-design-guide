/* Touchstone — Editable 4-page Product Brochure.
   Same visual as the original BrochurePreview, but every text node is wrapped
   in <Ed path="…"> so it can be edited inline. Overrides persist per
   product + per language via window.TsBrochureEdit.

   Public:  window.EditableBrochurePreview({ f, lang })
*/
(function () {
  const { useState, useEffect, useMemo, useRef, useLayoutEffect } = React;

  // Plain-text editing keeps pasted formatting out and line breaks in.
  // Falls back to a normal editable region where unsupported.
  const EDIT_MODE = (() => {
    try { const d = document.createElement("div"); d.contentEditable = "plaintext-only"; return d.contentEditable === "plaintext-only" ? "plaintext-only" : "true"; }
    catch (e) { return "true"; }
  })();
  window.TsEditMode = EDIT_MODE;
  const uiOf = (t) => (t && t.ui) || {};
  const edOf = (t) => (t && t.ui && t.ui.ed) || {};

  /* Two-step confirmation (works where window.confirm is blocked). */
  function ConfirmButton({ onConfirm, children, className = "", disabled, confirmText, title }) {
    const [armed, setArmed] = useState(false);
    useEffect(() => {
      if (!armed) return undefined;
      const id = setTimeout(() => setArmed(false), 4000);
      return () => clearTimeout(id);
    }, [armed]);
    return (
      <button type="button" className={className + (armed ? " is-armed" : "")} disabled={disabled} title={title}
        aria-live="polite"
        onClick={() => { if (armed) { setArmed(false); onConfirm && onConfirm(); } else setArmed(true); }}
        onBlur={() => setArmed(false)}>
        {armed ? (confirmText || "Tap again to confirm") : children}
      </button>
    );
  }
  window.TsConfirmButton = ConfirmButton;

  /* Editor chrome (edit bar, upload legend, page notes) is rendered above the
     preview, outside the scaled page area, so it stays full size on phones. */
  function ToolbarSlot({ children }) {
    const [el, setEl] = useState(undefined);
    useLayoutEffect(() => { setEl(document.getElementById("tmpl-toolbar") || null); }, []);
    if (el === undefined) return null;
    return el ? ReactDOM.createPortal(children, el) : children;
  }
  window.TsToolbarSlot = ToolbarSlot;

  /* ── Per-field editable text ────────────────────────────────────────── */
  function Ed({
    path, value, edit, save, tag = "span",
    placeholder, className = "", multiline = false, style, ...rest
  }) {
    const Tag = tag;
    const ref = useRef(null);
    const safe = value == null ? "" : String(value);
    // Show "(empty)" hint only in edit mode when the field is blank
    const showHint = edit && safe.trim() === "" && placeholder;
    const handleBlur = (e) => {
      const txt = (e.currentTarget.innerText || "").replace(/\r/g, "");
      const next = multiline ? txt : txt.replace(/\n/g, " ").replace(/\s+/g, " ").trim();
      if (next !== safe) save(path, next);
    };
    const handleKey = (e) => {
      if (!multiline && e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); }
      if (e.key === "Escape") { e.currentTarget.blur(); }
    };
    return (
      <Tag
        {...rest}
        ref={ref}
        key={path + ":" + (edit ? "e" : "v") + ":" + safe}
        className={(edit ? "br-ed " : "") + (multiline ? "br-ml " : "") + className}
        contentEditable={edit ? EDIT_MODE : undefined}
        suppressContentEditableWarning
        spellCheck={false}
        data-ed-path={edit ? path : undefined}
        data-ed-placeholder={showHint ? placeholder : undefined}
        onBlur={edit ? handleBlur : undefined}
        onKeyDown={edit ? handleKey : undefined}
        style={style}
      >
        {safe}
      </Tag>
    );
  }

  /* ── Toolbar above the brochure ─────────────────────────────────────── */
  function EditBar({ edit, setEdit, overrideCount, brandCount, onResetLang, onResetAll, onResetBrand, langLabel, t, fit }) {
    const U = uiOf(t), ED = edOf(t);
    const confirmText = ED.confirm_again || "Tap again to confirm";
    return (
      <div className="br-edbar">
        <div className="br-edbar__l">
          <span className="ts-eyebrow">{U.br_edit_mode || "EDIT MODE"} · {langLabel}</span>
          <label className="br-edbar__toggle">
            <input type="checkbox" checked={edit} onChange={(e) => setEdit(e.target.checked)} />
            <span>{edit ? (U.br_on || "ON · tap any text to edit") : (U.br_off || "OFF · tap to enable editing")}</span>
          </label>
        </div>
        <div className="br-edbar__r">
          <span className="br-edbar__count">
            {overrideCount} {overrideCount === 1 ? (U.br_override_1 || "manual edit") : (U.br_override_n || "manual edits")} · {langLabel}
            {brandCount > 0 && <> · {(ED.br_brand_n || "{n} company-wide").replace("{n}", brandCount)}</>}
          </span>
          <ConfirmButton className="ts-btn ts-btn--ghost" onConfirm={onResetLang} disabled={overrideCount === 0} confirmText={confirmText}>
            {(U.br_reset_lang || "Reset {lang}").replace("{lang}", langLabel)}
          </ConfirmButton>
          <ConfirmButton className="ts-btn ts-btn--ghost" onConfirm={onResetAll} confirmText={confirmText}>
            {U.br_reset_all || "Reset all languages"}
          </ConfirmButton>
          {brandCount > 0 &&
            <ConfirmButton className="ts-btn ts-btn--ghost" onConfirm={onResetBrand} confirmText={confirmText}>
              {ED.br_reset_brand || "Reset company details"}
            </ConfirmButton>}
        </div>
        <p className="br-edbar__note">{ED.br_brand_note || "Company details apply to every product."} {ED.saved || ""}</p>
        {fit && fit.length > 0 &&
          <div className="br-edbar__fitwrap" role="status"><ul className="br-edbar__fit">
            {fit.map((x) => (
              <li key={x.n} className={x.mm ? "is-over" : ""}>
                {x.mm
                  ? (ED.over || "Page {n}: content runs {mm} mm past the page.").replace("{n}", x.n).replace("{mm}", x.mm)
                  : (ED.fit || "Page {n}: text set at {pct}% to fit the page.").replace("{n}", x.n).replace("{pct}", x.pct)}
              </li>
            ))}
          </ul></div>}
      </div>
    );
  }

  /* Overflow of a page's body content past the legal line, in page px. */
  function overflowPx(pg, body) {
    const pr = pg.getBoundingClientRect();
    const k = pr.height / (pg.offsetHeight || 1) || 1;
    const legal = pg.querySelector(".tp__legal");
    const limit = (legal ? legal.getBoundingClientRect().top : pr.bottom - 28 * k) - 4 * k;
    let max = -Infinity;
    body.querySelectorAll("*").forEach((el) => { const r = el.getBoundingClientRect(); if (r.height > 0 && r.bottom > max) max = r.bottom; });
    return max === -Infinity ? 0 : (max - limit) / k;
  }
  const MIN_FIT = 0.8;
  function fitPages(root) {
    const info = [];
    root.querySelectorAll(".br-page").forEach((pg, i) => {
      const body = pg.querySelector(".br-body");
      if (!body) return;
      let s = 1;
      body.style.setProperty("--brfit", "1");
      let over = overflowPx(pg, body);
      while (over > 0.5 && s > MIN_FIT + 1e-6) {
        s = Math.max(MIN_FIT, Math.round((s - 0.03) * 100) / 100);
        body.style.setProperty("--brfit", String(s));
        over = overflowPx(pg, body);
      }
      if (s < 1 || over > 0.5) info.push({ n: i + 1, pct: Math.round(s * 100), mm: over > 0.5 ? Math.ceil(over * 25.4 / 96) : 0 });
    });
    return info;
  }

  /* ── Pull every default from the resolved sources ───────────────────── */
  function resolveDefaults(f, lang) {
    const L = (lang || "en").toLowerCase();
    const t = (window.TS_I18N && (window.TS_I18N[L] || window.TS_I18N.en)) || {};
    const tt = t.templates || {};
    const br = tt.brochure || {};
    const p = (window.TS_PRODUCT_BY_ID || {})[f.product_code] || {};
    const family = window.TsProductText ? window.TsProductText.family(p.family || f.family, L, true) : (p.family || f.family || "");

    const P = (window.TsProductText && window.TsProductText.get(f.product_code, L)) || p;
    const lpick = (k) => P[k];

    const productHeadline    = lpick("headline")    || f.title    || "";
    const productSubheadline = lpick("subheadline") || f.subtitle || "";
    // Page-2 lede: the brochure's own neutral wording where the data-sheet
    // description reads as promotional (app/brochure-copy.js), else the description.
    const bdLede = (window.TsBrochure && window.TsBrochure.get) ? (window.TsBrochure.get(f.product_code, L) || {}).lede : "";
    const productDescription = bdLede || lpick("description") || f.body     || "";
    const applications = (lpick("applications") || []).slice(0, 6);

    const bd = (window.TsBrochure && window.TsBrochure.get) ? window.TsBrochure.get(f.product_code, L) : {};
    // Products without dedicated brochure copy get wording for their own
    // family (injection / waterproofing / flooring / sport / specialty).
    const famKey = p.category === "Injection" ? "INJECTION" : (p.family || "WATERPROOF");
    const famCopy = (window.TsBrochure && window.TsBrochure.family) ? window.TsBrochure.family(famKey, L) : { spine: br.spine_subject || "", h1: br.h_water_1 || "", h2: br.h_water_2 || "" };
    const brLabels = (window.TsBrochure && window.TsBrochure.labels) ? window.TsBrochure.labels(L) : {};
    const keyIdx = (window.TsBrochure && window.TsBrochure.keySpecs) ? window.TsBrochure.keySpecs(p.id || f.product_code) : [];

    // Automatic brochure photography (imported by tools/import-brochure-images.py,
    // see app/brochure-images.js). Owner's decision (2026-12-01): one product,
    // one set - only the product's own photos are used, never another
    // product's or a family's; page 4 is the one company image. A product
    // without its own set keeps the blank slots. A photo the user drops on a
    // slot always wins.
    const IMG = window.TS_BROCHURE_IMAGES || {};
    const prodImg = IMG[p.id || f.product_code] || {};
    const img = {
      cover: prodImg.cover,
      p2: prodImg.p2,
      p3: prodImg.p3,
      p4: (IMG.COMPANY || {}).p4 || prodImg.p4,
    };

    return {
      lang: L, t, tt, br, p, family, img,
      productHeadline, productSubheadline, productDescription, applications, bd,
      descriptor: t.descriptor || "Professional building material manufacturer",
      brandName:  t.brand     || "TOUCHSTONE",
      rights:     (tt.doc && tt.doc.rights) || "All rights reserved.",
      spineSubject: bd.spine_subject || famCopy.spine,
      coverLede: bd.cover_lede || productSubheadline || br.cover_lede_fallback ||
        "Two-component, durable and flexible polyurethane resin for permanent sealing",
      marketingTitle: bd.marketing_title || productHeadline || "",
      pillars: (() => {
        if (bd.pillars && bd.pillars.length) return bd.pillars.slice(0, 3);
        return (lpick("features") || []).slice(0, 3).map((x) => {
          const m = x.match(/^([^—:.,(：，（、]+?)\s*[—:.,(：，（、](.*)$/);
          return m ? { title: m[1].trim(), desc: m[2].replace(/\)$/, "").trim() } : { title: x, desc: "" };
        });
      })(),
      // Page-3 heading: a product's own wording if it has one, else its family's.
      h_water_1: bd.p3_h1 || famCopy.h1,
      h_water_2: bd.p3_h2 || famCopy.h2,
      // Page 3 for decision makers: a neutral value statement and the key
      // figures from the product's own data sheet (app/brochure-copy.js).
      whyEyebrow: brLabels.value_eyebrow || "",
      whyBody: bd.value || "",
      kdCaption: brLabels.keydata_caption || "",
      keyData: keyIdx.map((i) => (P.specs || [])[i]).filter((s) => s && s.label && s.value)
        .map((s) => ({ label: s.label, value: s.value })),
      h_global_1: br.h_global_1 || "Global vision,",
      h_global_2: br.h_global_2 || "local presence",
      companyBlurb: br.company_blurb ||
        "Touchstone is a pioneering force in the construction chemicals industry, specializing in waterproofing, flooring, sport fields, structure reinforcement and runways for Taiwan, Hong Kong and Southeast Asia markets.",
      pageWord: br.page_word || "page",
      legalRights: br.legal_rights || ((tt.doc && tt.doc.rights) || "All rights reserved."),
      offices: [
        { id: "tw",
          t: br.office_tw      || "Taiwan Headquarters",
          a: br.office_tw_addr || "No. 18, Ln. 949, Datong Rd., Guishan Dist., Taoyuan City 33348, Taiwan",
          p: `${br.tel_label || "TEL"} ${br.tel_value || "+886-3-3491199"} · ${br.fax_label || "FAX"} ${br.fax_value || "+886-3-3492299"}`,
          e: br.email_value || "touchstone@touchstone-paint.com" },
        { id: "hk",
          t: br.office_hk      || "Hong Kong Branch",
          a: br.office_hk_addr || "Room C02, 12/F, Ka Wing Factory Building, 19–21 Ng Fong St., San Po Kong, Hong Kong" },
        { id: "my",
          t: br.office_my      || "Malaysia Branch",
          a: br.office_my_addr || "No. 72-1, Jalan PJU 1/3B, Sunway Mas Commercial Center, 47301, PJ, Selangor" },
        { id: "vn",
          t: br.office_vn      || "Vietnam Branch",
          a: br.office_vn_addr || "Floor 14, Tower 1, Saigon Centre, 65 Le Loi St., Ben Nghe Ward, District 1, Ho Chi Minh City, Vietnam",
          p: `${br.tel_label || "TEL"} ${br.office_vn_tel || "+84 901 376 711 / +84 903 843 828"}` },
      ],
      uploadEyebrow: br.upload_eyebrow || "IMAGE UPLOADS · 4 PAGES",
      uploadHint:    br.upload_hint    || "Upload one JPG or PNG per page — each image is automatically integrated into that page's layout.",
      slotCaption:   br.slot_caption   || "Drag-and-drop or click to upload",
      phCover: br.cover_image_placeholder || "Drop a hero photo · page 1 · JPG / PNG",
      ph2:     br.page2_image_placeholder || "Drop a product context photo · page 2 · JPG / PNG",
      ph3:     (br.page3_image_placeholder || "Drop an application or jobsite photo · page 3 · JPG / PNG") + " · " + (edOf(t).slot_unprinted || "Not included in exports while empty"),
      ph4:     (br.page4_image_placeholder || "Drop a facility, team or map photo · page 4 · JPG / PNG") + " · " + (edOf(t).slot_unprinted || "Not included in exports while empty"),
      legend_cover:  br.legend_cover  || "Cover · full page",
      legend_product: br.legend_product || "Product · bottom half",
      legend_apps:   br.legend_apps   || "Applications · wide strip",
      legend_global: br.legend_global || "Global · central 30%",
    };
  }

  /* ── Main component ─────────────────────────────────────────────────── */
  function EditableBrochurePreview({ f, lang, uiLang }) {
    const L = (lang || "en").toLowerCase();
    const productCode = f.product_code;
    const D = useMemo(() => resolveDefaults(f, L), [f, L]);
    const langLabel = (window.TS_I18N && window.TS_I18N[L] && window.TS_I18N[L].label) || L.toUpperCase();

    const [edit, setEdit] = useState(() => { try { return localStorage.getItem("ts.br.editmode") === "1"; } catch (e) { return false; } });
    useEffect(() => { try { localStorage.setItem("ts.br.editmode", edit ? "1" : "0"); } catch (e) {} }, [edit]);

    // Overrides (re-render on store change)
    const [tick, setTick] = useState(0);
    useEffect(() => window.TsBrochureEdit.subscribe(() => setTick((n) => n + 1)), []);
    const overrides = window.TsBrochureEdit.get(productCode, L);
    const overrideCount = window.TsBrochureEdit.count(productCode, L);
    const brandCount = window.TsBrochureEdit.brandCount(L);

    // Typing the default back drops the override; an emptied field stays empty.
    const save = (path, val) => {
      const def = defaultAt(D, path);
      window.TsBrochureEdit.setOne(productCode, L, path, val === def ? null : val);
    };

    // Fit each page: image areas flex first (CSS); if text still runs past the
    // page, scale the page's type down (min 80%) and report what happened.
    const docRef = useRef(null);
    const [fit, setFit] = useState([]);
    const fitKey = productCode + "|" + L + "|" + tick + "|" + (edit ? 1 : 0);
    useLayoutEffect(() => {
      const root = docRef.current;
      if (!root) return undefined;
      let alive = true;
      const run = () => {
        if (!alive) return;
        const info = fitPages(root);
        setFit((cur) => (JSON.stringify(cur) === JSON.stringify(info) ? cur : info));
      };
      run();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
      const t1 = setTimeout(run, 600);
      return () => { alive = false; clearTimeout(t1); };
    }, [fitKey, D]);
    const resolved = (path, def) => (overrides[path] != null ? overrides[path] : def);

    // Helper to render an editable field
    const E = (path, defaultValue, opts = {}) => (
      <Ed
        path={path}
        value={resolved(path, defaultValue)}
        edit={edit}
        save={save}
        placeholder={opts.placeholder || defaultValue}
        tag={opts.tag || "span"}
        className={opts.className}
        style={opts.style}
        multiline={opts.multiline}
      />
    );

    const pageNum = (n) => `${String(n).padStart(2,"0")} / 04`;

    const Band = () => (
      <header className="br-band">
        <div className="br-band__l">
          <img src="assets/logo-mark-transparent.png" alt="" className="br-band__logo" />
          <div className="br-band__brand">
            {E("brand.name", D.brandName, { tag: "span" })}
            <em>{E("brand.descriptor", D.descriptor)}</em>
          </div>
        </div>
        {E("band.family", D.family, { className: "br-band__fam" })}
      </header>
    );

    const Legal = ({ n }) => (
      <div className="tp__legal">
        <span>© {new Date().getFullYear()} Touchstone Paint Group Ltd. {D.legalRights}</span>
        <span className="tp__legal-pg">{productCode} · {pageNum(n)}</span>
      </div>
    );

    const Spine = ({ n }) => (
      <div className="br-mini-spine">
        <b className="br-mini-spine__n">{String(n).padStart(2,"0")}</b>
        <span className="br-mini-spine__txt">
          {E(`spine.subject`, D.spineSubject)} / {E(`spine.family.${n}`, D.family)}
        </span>
        <span className="br-mini-spine__code">{productCode} <em>{E(`spine.page_word.${n}`, D.pageWord)}</em></span>
      </div>
    );

    // Page-3 block for decision makers. A brochure that also carries a
    // comparison table on page 3 shows it on page 2 instead, so page 3 keeps room.
    const hasCmp = !!(D.bd && D.bd.comparison && D.bd.comparison.rows);
    const whyOnP2 = hasCmp;
    const whyBlock = D.whyBody ? (
      <section className={"br-why" + (D.keyData.length ? "" : " br-why--solo")}>
        <div className="br-why__value">
          {E("why.eyebrow", D.whyEyebrow, { className: "br-why__eyebrow" })}
          {E("why.body", D.whyBody, { tag: "p", className: "br-why__body", multiline: true })}
        </div>
        {D.keyData.length > 0 && (
          <div className="br-why__data">
            {E("kd.caption", D.kdCaption, { className: "br-why__eyebrow" })}
            <table className="br-kd">
              <tbody>
                {D.keyData.map((r, i) => (
                  <tr key={i}>
                    <th scope="row">{E(`kd.${i}.l`, r.label)}</th>
                    <td>{E(`kd.${i}.v`, r.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    ) : null;

    const codeKey = (productCode || "X").replace(/[^A-Za-z0-9_-]/g, "_");
    const slotIds = {
      cover: `brochure-cover-${codeKey}`,
      p2:    `brochure-page2-${codeKey}`,
      p3:    `brochure-page3-${codeKey}`,
      p4:    `brochure-page4-${codeKey}`,
    };

    return (
      <div className="tds-doc br-doc" ref={docRef}>
        <ToolbarSlot>
        <EditBar
          edit={edit}
          setEdit={setEdit}
          overrideCount={overrideCount}
          brandCount={brandCount}
          langLabel={langLabel}
          t={(window.TS_I18N && window.TS_I18N[uiLang || L]) || D.t}
          fit={fit}
          onResetLang={() => window.TsBrochureEdit.clearLang(productCode, L)}
          onResetAll={() => window.TsBrochureEdit.clearAll(productCode)}
          onResetBrand={() => window.TsBrochureEdit.clearBrand()}
        />

        <aside className="br-upload-bar">
          <div className="br-upload-bar__head">
            <span className="ts-eyebrow">{E("upload.eyebrow", D.uploadEyebrow)}</span>
            <hr className="br-upload-bar__rule" />
          </div>
          <p className="br-upload-bar__copy">{E("upload.hint", D.uploadHint, { multiline: true })}</p>
          <ol className="br-upload-bar__legend">
            <li><b>01</b> {E("upload.legend.cover", D.legend_cover)}</li>
            <li><b>02</b> {E("upload.legend.product", D.legend_product)}</li>
            <li><b>03</b> {E("upload.legend.apps", D.legend_apps)}</li>
            <li><b>04</b> {E("upload.legend.global", D.legend_global)}</li>
          </ol>
        </aside>
        </ToolbarSlot>

        {/* ===== Page 1 — Cover ===== */}
        <div className="tp tp--a4 tds-page br-page br-page--cover">
          <Band />
          <div className="br-cover">
            <image-slot
              id={slotIds.cover}
              shape="rect"
              fit="cover"
              class="br-cover__slot"
              data-print-empty="panel"
              src={D.img.cover}
              placeholder={D.phCover}
            />
            <div className="br-cover__shade" />
            <div className="br-cover__inner">
              <div className="br-cover__head" />
              <div className="br-cover__foot">
                <span className="br-cover__code">{productCode}</span>
                <hr className="br-cover__rule" />
                {E("cover.lede", D.coverLede, { tag: "p", className: "br-cover__lede", multiline: true })}
                {E("cover.sub", D.spineSubject, { className: "br-cover__sub" })}
              </div>
            </div>
          </div>
          <Legal n={1} />
        </div>

        {/* ===== Page 2 — Pillars ===== */}
        <div className="tp tp--a4 tds-page br-page">
          <Band />
          <div className="br-body">
            <span className="br-prod-code">{productCode}</span>
            {E("p2.title", D.marketingTitle, { tag: "h1", className: "br-prod-h1", multiline: true })}
            <hr className="br-rule" />
            {E("p2.lede", D.productDescription, { tag: "p", className: "br-lede", multiline: true })}
            <div className="br-pillars">
              {[0, 1, 2].map((i) => {
                const b = D.pillars[i] || { title: "", desc: "" };
                return (
                  <div key={i} className="br-pillar">
                    {E(`pillar.${i}.desc`, b.desc, { className: "br-pillar__desc", multiline: true })}
                    <hr className="br-pillar__rule" />
                    {E(`pillar.${i}.title`, b.title, { className: "br-pillar__title" })}
                  </div>
                );
              })}
            </div>
            {whyOnP2 && whyBlock}
            <figure className="br-slot-wrap br-slot-wrap--half">
              <image-slot
                id={slotIds.p2}
                shape="rect"
                fit="cover"
                class="br-slot br-slot--half"
                data-print-empty="panel"
                src={D.img.p2}
                placeholder={D.ph2}
              />
            </figure>
          </div>
          <Legal n={2} />
        </div>

        {/* ===== Page 3 — Apps + comparison ===== */}
        <div className="tp tp--a4 tds-page br-page">
          <Band />
          <div className="br-body">
            <h2 className="br-section-h">
              {E("p3.h1", D.h_water_1)}
              <em>{E("p3.h2", D.h_water_2)}</em>
            </h2>
            <hr className="br-rule" />
            <figure className="br-slot-wrap br-slot-wrap--strip">
              <image-slot
                id={slotIds.p3}
                shape="rect"
                fit="cover"
                class="br-slot br-slot--strip"
                data-print-empty="hide"
                src={D.img.p3}
                placeholder={D.ph3}
              />
            </figure>
            <ul className="br-list br-list--apps">
              {(D.applications.length ? D.applications : ["", "", ""]).map((x, i) => (
                <li key={i}>
                  {E(`app.${i}`, x, { placeholder: "Recommended application…", multiline: true })}
                </li>
              ))}
            </ul>
            {!whyOnP2 && whyBlock}
            {D.bd && D.bd.comparison && D.bd.comparison.rows && (
              <table className="br-cmp">
                <thead>
                  <tr>
                    <th />
                    {D.bd.comparison.headers.map((h, i) => (
                      <th key={i} className={i === 0 ? "br-cmp__self" : ""}>
                        {E(`cmp.head.${i}`, h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {D.bd.comparison.rows.map((r, i) => (
                    <tr key={i}>
                      <td className="br-cmp__lbl">{E(`cmp.${i}.label`, r.label)}</td>
                      <td className={"br-cmp__self " + (r.check === 0 ? "is-checked" : "")}>
                        {r.check === 0 && <span className="br-cmp__chk">✔</span>}
                        <span className="br-cmp__val">{E(`cmp.${i}.self`, r.self)}</span>
                      </td>
                      <td>
                        {r.check === 1 && <span className="br-cmp__chk">✔</span>}
                        <span className="br-cmp__val">{E(`cmp.${i}.c1`, r.c1)}</span>
                      </td>
                      <td>
                        {r.check === 2 && <span className="br-cmp__chk">✔</span>}
                        <span className="br-cmp__val">{E(`cmp.${i}.c2`, r.c2)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <Legal n={3} />
        </div>

        {/* ===== Page 4 — Contact ===== */}
        <div className="tp tp--a4 tds-page br-page br-page--contact">
          <Band />
          <div className="br-page__hero" />
          <div className="br-body">
            <h2 className="br-section-h">
              {E("p4.h1", D.h_global_1)}
              <em>{E("p4.h2", D.h_global_2)}</em>
            </h2>
            <hr className="br-rule" />
            {E("p4.blurb", D.companyBlurb, { tag: "p", className: "br-lede", style: { maxWidth: 620 }, multiline: true })}
            <figure className="br-slot-wrap br-slot-wrap--mid">
              <image-slot
                id={slotIds.p4}
                shape="rect"
                fit="cover"
                class="br-slot br-slot--mid"
                data-print-empty="hide"
                src={D.img.p4}
                placeholder={D.ph4}
              />
            </figure>
            <div className="br-offices">
              {D.offices.map((o, i) => (
                <div key={o.id} className="br-office">
                  {E(`office.${o.id}.t`, o.t, { className: "br-office__t" })}
                  <hr className="br-rule br-rule--mini" />
                  {E(`office.${o.id}.a`, o.a, { className: "br-office__a", multiline: true })}
                  {o.p && E(`office.${o.id}.p`, o.p, { className: "br-office__p ts-mono" })}
                  {o.e && E(`office.${o.id}.e`, o.e, { className: "br-office__e ts-mono" })}
                </div>
              ))}
            </div>
          </div>
          <Legal n={4} />
        </div>
      </div>
    );
  }

  /* Walks the defaults bundle to resolve a default value at a given path. */
  function defaultAt(D, path) {
    // simple paths first
    const direct = {
      "brand.name": D.brandName,
      "brand.descriptor": D.descriptor,
      "band.family": D.family,
      "cover.eyebrow": D.family,
      "cover.lede": D.coverLede,
      "cover.sub": D.spineSubject,
      "spine.subject": D.spineSubject,
      "upload.eyebrow": D.uploadEyebrow,
      "upload.hint": D.uploadHint,
      "upload.legend.cover": D.legend_cover,
      "upload.legend.product": D.legend_product,
      "upload.legend.apps": D.legend_apps,
      "upload.legend.global": D.legend_global,
      "p2.title": D.marketingTitle,
      "p2.lede": D.productDescription,
      "p3.h1": D.h_water_1, "p3.h2": D.h_water_2,
      "p4.h1": D.h_global_1, "p4.h2": D.h_global_2,
      "p4.blurb": D.companyBlurb,
      "why.eyebrow": D.whyEyebrow,
      "why.body": D.whyBody,
      "kd.caption": D.kdCaption,
    };
    if (path in direct) return direct[path];
    if (/^spine\.family\./.test(path)) return D.family;
    if (/^spine\.page_word\./.test(path)) return D.pageWord;
    const pillarM = path.match(/^pillar\.(\d+)\.(title|desc)$/);
    if (pillarM) {
      const b = D.pillars[+pillarM[1]] || {};
      return b[pillarM[2]] || "";
    }
    const kdM = path.match(/^kd\.(\d+)\.(l|v)$/);
    if (kdM) {
      const r = D.keyData[+kdM[1]] || {};
      return (kdM[2] === "l" ? r.label : r.value) || "";
    }
    const appM = path.match(/^app\.(\d+)$/);
    if (appM) return D.applications[+appM[1]] || "";
    const cmpH = path.match(/^cmp\.head\.(\d+)$/);
    if (cmpH && D.bd && D.bd.comparison) return D.bd.comparison.headers[+cmpH[1]] || "";
    const cmpR = path.match(/^cmp\.(\d+)\.(label|self|c1|c2)$/);
    if (cmpR && D.bd && D.bd.comparison) {
      const r = D.bd.comparison.rows[+cmpR[1]] || {};
      return r[cmpR[2]] || "";
    }
    const off = path.match(/^office\.(tw|hk|my|vn)\.(t|a|p|e)$/);
    if (off) {
      const o = D.offices.find((x) => x.id === off[1]) || {};
      return o[off[2]] || "";
    }
    return "";
  }

  window.EditableBrochurePreview = EditableBrochurePreview;
})();
