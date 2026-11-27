/* Touchstone — manual-edit override store (brochure, business card).
   Holds per-language text overrides, saved in this browser.

   Storage (one localStorage key per scope + language):
     ts.br.edits.{lang}.{productId}  product-specific edits
     ts.br.edits.{lang}.__brand      company-wide edits (office addresses,
                                     phone, e-mail, brand line, company page)
                                     shared by every product's brochure

   Values: a string (an empty string is a deliberate blank, not "reset");
           null / undefined removes the override (back to the default).

   API:
     get(productId, lang)              merged { path: value } (brand, then product)
     setOne(productId, lang, path, v)  routes company-wide paths to __brand
     set(productId, lang, patch)
     count(productId, lang)            product-specific edits
     brandCount(lang)                  company-wide edits
     clearLang(productId, lang)        product edits in one language
     clearAll(productId)               product edits in every language
     clearBrand()                      company-wide edits in every language
     isBrandPath(path)
     subscribe(fn) → unsubscribe
*/
(function () {
  const PREFIX = "ts.br.edits.";
  const BRAND = "__brand";
  const LANGS = ["en", "zh", "ja", "vi", "ms"];
  // Paths that describe the company, not the product: edit once, apply to all.
  const BRAND_RX = /^(brand\.|office\.|p4\.|upload\.)/;
  const listeners = new Set();
  // Storage can be blocked or full (private mode, quota): keep edits in
  // memory for the session instead of losing them or throwing.
  const mem = {};
  const lsGet = (k) => { try { const v = localStorage.getItem(k); return v != null ? v : (mem[k] != null ? mem[k] : null); } catch (e) { return mem[k] != null ? mem[k] : null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); delete mem[k]; } catch (e) { mem[k] = v; } };
  const lsDel = (k) => { try { localStorage.removeItem(k); } catch (e) {} delete mem[k]; };

  const norm = (l) => String(l || "en").toLowerCase().slice(0, 2);
  const key = (scope, lang) => PREFIX + norm(lang) + "." + scope;
  function read(scope, lang) {
    try {
      const raw = lsGet(key(scope, lang));
      const o = raw ? JSON.parse(raw) : {};
      return o && typeof o === "object" ? o : {};
    } catch (_) { return {}; }
  }
  function write(scope, lang, obj, silent) {
    const k = key(scope, lang);
    if (!obj || Object.keys(obj).length === 0) lsDel(k);
    else lsSet(k, JSON.stringify(obj));
    if (!silent) emit({ productId: scope, lang: norm(lang) });
  }
  function emit(ev) { listeners.forEach((fn) => { try { fn(ev); } catch (_) {} }); }

  const isBrandPath = (path) => BRAND_RX.test(String(path || ""));
  // The business card keeps its own scope ("bcard"); only brochures share brand edits.
  const usesBrand = (productId) => productId !== "bcard" && productId !== BRAND;

  function get(productId, lang) {
    const own = read(productId, lang);
    return usesBrand(productId) ? Object.assign({}, read(BRAND, lang), own) : own;
  }
  function count(productId, lang) {
    const own = read(productId, lang);
    return Object.keys(own).filter((p) => !(usesBrand(productId) && isBrandPath(p))).length;
  }
  function brandCount(lang) { return Object.keys(read(BRAND, lang)).length; }
  function has(productId, lang) { return count(productId, lang) > 0; }

  function setOne(productId, lang, path, value) {
    const toBrand = usesBrand(productId) && isBrandPath(path);
    const scope = toBrand ? BRAND : productId;
    const next = Object.assign({}, read(scope, lang));
    if (value == null) delete next[path]; else next[path] = String(value);
    if (toBrand) {
      // A company-wide edit supersedes an older per-product edit of the same path.
      const own = read(productId, lang);
      if (path in own) { delete own[path]; write(productId, lang, own, true); }
    }
    write(scope, lang, next);
  }
  function set(productId, lang, patch) {
    Object.keys(patch || {}).forEach((p) => setOne(productId, lang, p, patch[p]));
  }
  function clearLang(productId, lang) { write(productId, lang, {}); }
  function clearAll(productId) {
    LANGS.forEach((L) => lsDel(key(productId, L)));
    emit({ productId, all: true });
  }
  function clearBrand() {
    LANGS.forEach((L) => lsDel(key(BRAND, L)));
    emit({ productId: BRAND, all: true });
  }
  function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }

  window.TsBrochureEdit = { get, set, setOne, clearLang, clearAll, clearBrand, subscribe, has, count, brandCount, isBrandPath, LANGS, BRAND };
})();
