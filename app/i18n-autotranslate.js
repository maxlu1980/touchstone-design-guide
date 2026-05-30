/* Touchstone — on-demand auto-translation of product fields.
   For every product that doesn't have a hand-written entry in
   window.TS_PRODUCTS_I18N[lang], we call window.claude.complete once and
   cache the result in localStorage. Subsequent views of the same product in
   the same language hit cache instantly.

   Exposed API:
     window.TsAutoTranslate.get(productId, lang)        // sync — returns cached or null
     window.TsAutoTranslate.fetch(productId, lang, onReady)
                                                       // async — kicks off if needed,
                                                       //         calls onReady(translation) when done
     window.TsAutoTranslate.busy(productId, lang)       // bool — request in flight
*/

window.TsAutoTranslate = (function () {
  const CACHE_PREFIX = "ts.i18n.prod.v2.";
  const inFlight = {};

  const LANG_NAMES = {
    zh: "Traditional Chinese as used in Taiwan (繁體中文 zh-TW). Use Taiwan conventions (矽, 軟體, 防水, 滲漏 etc). Never simplified characters.",
    ja: "Japanese (日本語). Use technical building-chemicals terminology. Katakana for foreign technical loanwords, kanji for native terms.",
    vi: "Vietnamese (Tiếng Việt). Use technical construction-chemicals terminology.",
    ms: "Bahasa Melayu (standard Malaysian). Use technical construction-chemicals terminology.",
  };

  function cacheKeyFor(productId, lang) {
    return CACHE_PREFIX + lang + "." + productId;
  }

  function sanitize(obj) {
    if (obj == null) return obj;
    if (typeof obj === "string") {
      const CJK = "[\\u3040-\\u30FF\\u4E00-\\u9FFF\\u3400-\\u4DBF]";
      let s = obj;
      // 1. Strip "<non-Latin name> (Touchstone)" → "Touchstone" — generic
      //    catches accidental transliterations like 本磐 (Touchstone),
      //    タッチストーン (Touchstone), 試金石 (Touchstone), etc.
      s = s.replace(new RegExp("(?:" + CJK + "|[A-Za-z\\u00C0-\\u024F])+\\s*\\(\\s*Touchstone\\s*\\)", "g"), "Touchstone");
      // 2. Strip the documented legacy zh transliteration
      s = s.replace(/本磐/g, "Touchstone");
      // 3. Strip common ja katakana transliterations
      s = s.replace(/タッチ\s*ストーン/g, "Touchstone");
      s = s.replace(/トウチ\s*ストーン/g, "Touchstone");
      // 4. Insert a thin space between "Touchstone" and adjacent CJK
      s = s.replace(new RegExp("(" + CJK + ")Touchstone", "g"), "$1 Touchstone");
      s = s.replace(new RegExp("Touchstone(" + CJK + ")", "g"), "Touchstone $1");
      return s;
    }
    if (Array.isArray(obj)) return obj.map(sanitize);
    if (typeof obj === "object") {
      const out = {};
      for (const k of Object.keys(obj)) out[k] = sanitize(obj[k]);
      return out;
    }
    return obj;
  }

  function get(productId, lang) {
    const L = (lang || "en").toLowerCase();
    if (L === "en") return null;
    // 1. Hand-written takes priority
    const handwritten = (window.TS_PRODUCTS_I18N
      && window.TS_PRODUCTS_I18N[L]
      && window.TS_PRODUCTS_I18N[L][productId]) || null;
    if (handwritten && Object.keys(handwritten).length) return sanitize(handwritten);
    // 2. Cached auto-translation
    try {
      const raw = localStorage.getItem(cacheKeyFor(productId, L));
      if (raw) return sanitize(JSON.parse(raw));
    } catch (_) {}
    return null;
  }

  function busy(productId, lang) {
    return !!inFlight[cacheKeyFor(productId, lang)];
  }

  async function fetch(productId, lang, onReady) {
    const L = (lang || "en").toLowerCase();
    if (L === "en") return null;
    const product = (window.TS_PRODUCT_BY_ID || {})[productId];
    if (!product) return null;

    const existing = get(productId, L);
    if (existing) { onReady && onReady(existing); return existing; }

    const key = cacheKeyFor(productId, L);
    if (inFlight[key]) {
      const result = await inFlight[key];
      onReady && onReady(result);
      return result;
    }

    const fields = {
      name: product.name || "",
      headline: product.headline || "",
      subheadline: product.subheadline || "",
      description: product.description || "",
      features: product.features || [],
      applications: product.applications || [],
      spec_labels: (product.specs || []).map((s) => s.label || ""),
      steps_prep: product.steps_prep || [],
      steps_apply: product.steps_apply || [],
      packaging: product.packaging || "",
      coverage: product.coverage || "",
      cleaning: product.cleaning || "",
      notes: product.notes || [],
    };

    const langDesc = LANG_NAMES[L] || L;
    const prompt =
`You are translating a Technical Data Sheet (TDS) for Touchstone Paint Group Ltd., a Taiwan-based construction-chemicals manufacturer.

Target language: ${langDesc}

Tone: technical, authoritative, specification-grade. Translate idiomatically but keep ALL of the following AS-IS without translation:
- Product codes (e.g. ${productId}, UT-230, EP-700, DT-003A)
- Numbers, units, percentages, temperatures, viscosity, hardness ratings, ASTM/ISO references
- Chemical names (Polyurethane, Epoxy, ADR, VOC, PU, PE, etc.) — translate to the most common term in the target language; for languages that commonly use the English term in technical contexts (e.g. Japanese カタカナ borrowings), use that
- Brand name "Touchstone" and "TOUCHSTONE" — keep this Latin spelling exactly. NEVER translate it as a Chinese name (do not use 本磐 or any other transliteration in any language). Always write "Touchstone".

Input JSON (English source):
${JSON.stringify(fields)}

Output ONLY a single JSON object with the SAME keys, the SAME array lengths, and translated string values. No commentary, no markdown fence, just the raw JSON.`;

    inFlight[key] = (async () => {
      try {
        if (!window.claude || !window.claude.complete) return null;
        const raw = await window.claude.complete(prompt);
        // Extract JSON — tolerate ```json fences or stray prose
        const m = raw.match(/\{[\s\S]*\}/);
        if (!m) throw new Error("no JSON in response");
        const parsed = sanitize(JSON.parse(m[0]));
        // Re-attach spec values (we only translated labels)
        if (Array.isArray(parsed.spec_labels)) {
          parsed.specs = parsed.spec_labels.map((label, i) => ({
            label,
            value: (product.specs && product.specs[i] && product.specs[i].value) || "",
          }));
          delete parsed.spec_labels;
        }
        try { localStorage.setItem(key, JSON.stringify(parsed)); } catch (_) {}
        return parsed;
      } catch (e) {
        console.warn("[TsAutoTranslate] failed", productId, L, e);
        return null;
      } finally {
        delete inFlight[key];
      }
    })();

    const result = await inFlight[key];
    onReady && onReady(result);
    return result;
  }

  return { get, fetch, busy };
})();
