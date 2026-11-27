/* Touchstone Design Guide — product text resolver (single source of truth)
   ─────────────────────────────────────────────────────────────────────────
   Every template (TDS, brochure, label, studios, Word export) asks this one
   module for product wording, so preview and every export always agree.

     TsProductText.get(id, lang)        product object in that language
                                        (field-level fallback to English)
     TsProductText.family(fam, lang, short)   localised family name
     TsProductText.partWeights(p)       { A, B, single } net kg per can
     TsProductText.mixRatio(p)          "1:1" / "2:1" … or ""
     TsProductText.labelSystem(p)       "EPOXY" | "PU" | "POLYUREA" | "ACRYLIC" | ""

   Translations live in app/products.<lang>.js (window.TS_PRODUCTS_I18N);
   they are static, reviewed text — no runtime machine translation.        */
(function () {
  "use strict";
  const norm = (l) => {
    const s = String(l || "en").slice(0, 2).toLowerCase();
    return ["en", "zh", "ja", "vi", "ms"].indexOf(s) >= 0 ? s : "en";
  };
  const empty = (v) => v == null || v === "" || (Array.isArray(v) && !v.length);

  const cache = new Map();
  function get(id, lang) {
    const p = window.TS_PRODUCT_BY_ID && window.TS_PRODUCT_BY_ID[id];
    if (!p) return null;
    const L = norm(lang);
    if (L === "en") return p;
    const key = L + "|" + id;
    if (cache.has(key)) return cache.get(key);
    const t = window.TS_PRODUCTS_I18N && window.TS_PRODUCTS_I18N[L] && window.TS_PRODUCTS_I18N[L][id];
    const out = Object.assign({}, p);
    if (t) Object.keys(t).forEach((k) => { if (!empty(t[k])) out[k] = t[k]; });
    out._lang = L;
    cache.set(key, out);
    return out;
  }

  const FAMILY = {
    WATERPROOF: { en: ["Waterproofing", "WATERPROOF"], zh: ["防水系統", "防水"], ja: ["防水", "防水"], vi: ["Chống thấm", "CHỐNG THẤM"], ms: ["Kalis air", "KALIS AIR"] },
    FLOORING: { en: ["Flooring · Epoxy", "FLOORING"], zh: ["地坪・環氧樹脂", "地坪"], ja: ["床材・エポキシ", "床材"], vi: ["Sàn · Epoxy", "SÀN"], ms: ["Lantai · Epoksi", "LANTAI"] },
    SPORT: { en: ["Sport Surfacing", "SPORT FIELD"], zh: ["運動場地", "運動場"], ja: ["スポーツサーフェス", "スポーツ"], vi: ["Mặt sân thể thao", "SÂN THỂ THAO"], ms: ["Permukaan Sukan", "PADANG SUKAN"] },
    OTHER: { en: ["Specialty", "SPECIALTY"], zh: ["特殊用途", "特殊用途"], ja: ["特殊用途", "特殊用途"], vi: ["Chuyên dụng", "CHUYÊN DỤNG"], ms: ["Khas", "KHAS"] },
  };
  function family(fam, lang, short) {
    const f = FAMILY[String(fam || "").toUpperCase()];
    if (!f) return String(fam || "");
    const v = f[norm(lang)] || f.en;
    return short ? v[1] : v[0];
  }

  // Net weight per can, read from the English packaging text, e.g.
  // "32 KG/SET (16 + 16)", "30 KG/SET · A: 20 kg / B: 10 kg",
  // "27 KG/SET (Part A 20 kg + Part B 7 kg)", "16 KG/PAIL".
  function partWeights(p) {
    if (!p) return {};
    const src = String(p.packaging || "") + " " + String(p.volume || "");
    const pairs = [];
    let m;
    const reAB = /A[^0-9]{0,8}(\d+(?:\.\d+)?)\s*kg[^0-9]{0,12}B[^0-9]{0,8}(\d+(?:\.\d+)?)\s*kg/gi;
    while ((m = reAB.exec(src))) pairs.push([+m[1], +m[2]]);
    const rePlus = /\((\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)\)/g;
    while ((m = rePlus.exec(src))) pairs.push([+m[1], +m[2]]);
    if (pairs.length) {
      // Several set sizes (e.g. 8 + 8 and 16 + 16): the pail label uses the largest.
      const best = pairs.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]))[0];
      return { A: String(best[0]), B: String(best[1]) };
    }
    const kgs = (src.match(/(\d+(?:\.\d+)?)\s*KG/gi) || []).map((s) => parseFloat(s));
    if (!kgs.length) return {};
    const total = Math.max.apply(null, kgs);
    const r = mixRatio(p).split(":").map(Number);
    if (/SET/i.test(src) && r.length === 2 && r[0] > 0 && r[1] > 0) {
      const a = total * r[0] / (r[0] + r[1]), b = total - a;
      const fmt = (v) => String(Math.round(v * 10) / 10);
      return { A: fmt(a), B: fmt(b) };
    }
    return { single: String(total) };
  }

  function mixRatio(p) {
    const s = ((p && p.specs) || []).find((x) => /mix/i.test(x.label || ""));
    if (!s) return "";
    const m = String(s.value).match(/(\d+(?:\.\d+)?)\s*:\s*(?:Part\s*B\s*)?(\d+(?:\.\d+)?)/i) || String(s.value).match(/(\d+)\s*\D{1,12}?\s*:\s*\D{0,12}?(\d+)/);
    return m ? `${m[1]}:${m[2]}` : "";
  }

  function labelSystem(p) {
    if (!p) return "";
    const n = `${p.id} ${p.name}`;
    if (/^EP-/.test(p.id) || /epoxy/i.test(n)) return "EPOXY";
    if (/polyurea/i.test(n)) return "POLYUREA";
    if (/acrylic/i.test(n) || ["UT-100F", "UT-1006I", "UT-233"].indexOf(p.id) >= 0) return "ACRYLIC";
    if (/\bPU\b|polyurethane/i.test(n) || /^(DT-|UT-5|UT-230|UT-1022|UT-211|UT-302)/.test(p.id)) return "PU";
    return "";
  }

  window.TsProductText = { get, family, partWeights, mixRatio, labelSystem, norm };
})();
