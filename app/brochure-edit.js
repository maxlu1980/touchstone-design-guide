/* Touchstone — Brochure manual-edit override store.
   Holds per-language, per-product text overrides for the 4-page brochure.

   Storage layout (one localStorage key per product+language):
     ts.br.edits.{lang}.{productId} = { "cover.lede": "…", "pillars.0.title": "…", … }

   API:
     window.TsBrochureEdit.get(productId, lang)           // → { path: value, … } | {}
     window.TsBrochureEdit.set(productId, lang, patch)    // merges + saves + emits 'change'
     window.TsBrochureEdit.setOne(productId, lang, path, v)
     window.TsBrochureEdit.clearLang(productId, lang)
     window.TsBrochureEdit.clearAll(productId)
     window.TsBrochureEdit.subscribe(fn) → unsubscribe
     window.TsBrochureEdit.has(productId, lang)            // any overrides?
     window.TsBrochureEdit.count(productId, lang)
*/
(function () {
  const PREFIX = "ts.br.edits.";
  const LANGS = ["en", "zh", "ja", "vi", "ms"];
  const listeners = new Set();

  function key(productId, lang) {
    return PREFIX + (lang || "en").toLowerCase() + "." + productId;
  }
  function read(productId, lang) {
    try {
      const raw = localStorage.getItem(key(productId, lang));
      return raw ? JSON.parse(raw) : {};
    } catch (_) { return {}; }
  }
  function write(productId, lang, obj) {
    const k = key(productId, lang);
    if (!obj || Object.keys(obj).length === 0) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(obj));
    emit({ productId, lang });
  }
  function emit(ev) { listeners.forEach((fn) => { try { fn(ev); } catch (_) {} }); }

  function get(productId, lang) { return read(productId, lang); }
  function has(productId, lang) { return Object.keys(read(productId, lang)).length > 0; }
  function count(productId, lang) { return Object.keys(read(productId, lang)).length; }

  function setOne(productId, lang, path, value) {
    const cur = read(productId, lang);
    const next = (value == null || value === "") ? omit(cur, path) : { ...cur, [path]: value };
    write(productId, lang, next);
  }
  function set(productId, lang, patch) {
    const cur = read(productId, lang);
    const next = { ...cur, ...patch };
    Object.keys(next).forEach((k) => { if (next[k] == null || next[k] === "") delete next[k]; });
    write(productId, lang, next);
  }
  function clearLang(productId, lang) { write(productId, lang, {}); }
  function clearAll(productId) {
    LANGS.forEach((L) => localStorage.removeItem(key(productId, L)));
    emit({ productId, all: true });
  }
  function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }

  function omit(obj, k) { const n = { ...obj }; delete n[k]; return n; }

  window.TsBrochureEdit = { get, set, setOne, clearLang, clearAll, subscribe, has, count, LANGS };
})();
