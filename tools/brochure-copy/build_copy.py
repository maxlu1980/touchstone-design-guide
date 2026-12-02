#!/usr/bin/env python3
"""Build app/brochure-copy.js from the per-language sources in this folder.

    python3 tools/brochure-copy/build_copy.py

en.py, zh.py (Traditional Chinese, Taiwan), ja.py, vi.py and ms.py each hold
LABELS and COPY (three pillars and a value statement per product, plus the
UT-230 rewrite). KEYS picks the rows of each product's own data-sheet specs
(app/products.js) shown as key data on page 3. Wording rules: neutral and
factual, every figure from the technical data sheet, no superlatives, no
competitor names. Run node tools/build.mjs afterwards.
"""
import json, importlib.util, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "app", "brochure-copy.js")
LANGS = ["en", "zh", "ja", "vi", "ms"]
mods = {}
for L in LANGS:
    spec = importlib.util.spec_from_file_location(L, os.path.join(HERE, "%s.py" % L))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); mods[L] = m
ids = list(mods["en"].COPY)
for L in LANGS:
    miss = set(ids) ^ set(mods[L].COPY)
    assert not miss, (L, miss)
    lm = set(getattr(mods["en"], "LEDE", {})) ^ set(getattr(mods[L], "LEDE", {}))
    assert not lm, (L, "LEDE", lm)
    sm = set(getattr(mods["en"], "SPINE", {})) ^ set(getattr(mods[L], "SPINE", {}))
    assert not sm, (L, "SPINE", sm)
KEYS = {
 "DT-003A":[2,4,7,8], "DT-004":[1,3,8,9], "EP-700":[2,3], "EP-700NS":[2,3,4,5], "EP-703":[1,4,5,6],
 "EP-703-8":[1,2,3], "EP-706H":[0,1,2], "EP-708":[2,3,4,5], "EP-3041":[2,4,5,6], "EP-3046":[1,3,4],
 "EP-6100":[1,2,3], "KD-802":[2,3,4,5], "KD-803":[1,2,3], "SP-168":[1,3,5,6], "UT-100":[1,2,3],
 "UT-100F":[], "UT-202":[], "UT-202M":[1,2,3], "UT-204":[2,4,5,6], "UT-211SF":[4,6,7,8], "UT-230":[],
 "UT-233":[0,1,2], "UT-302":[0,1,2], "UT-501":[6,7,8,9], "UT-501-15":[4,5,6,7], "UT-501G":[6,7,8,9],
 "UT-501U":[1,2,4,5], "UT-511":[1,2,6,12], "UT-1006":[2,3,4,5], "UT-1006I":[2,3,4,7],
 "UT-1022M":[1,4,6,7], "UT-1022T":[1,2,5,6], "UT-1124":[], "UT-1490":[], "UT-3051":[], "WP-714":[5,8,9,10],
}
out = {"labels": {}, "products": {}}
for L in LANGS:
    m = mods[L]
    out["labels"][L] = m.LABELS
    prods = {}
    for pid, c in m.COPY.items():
        prods[pid] = {"pillars": [{"title": t, "desc": d} for t, d in c["pillars"]], "value": c["value"]}
        lede = getattr(m, "LEDE", {}).get(pid)
        if lede:
            prods[pid]["lede"] = lede
        spine = getattr(m, "SPINE", {}).get(pid)
        if spine:
            prods[pid]["spine_subject"] = spine
    u = m.UT230
    prods["UT-230"] = {"marketing_title": u["marketing_title"], "pillars": [{"title": t, "desc": d} for t, d in u["pillars"]], "value": u["value"]}
    out["products"][L] = prods
# length report
for L in LANGS:
    mx = max(len(p["desc"]) for v in out["products"][L].values() for p in v["pillars"])
    mv = max(len(v["value"]) for v in out["products"][L].values())
    print(L, "max pillar desc", mx, "max value", mv)
js = """/* Touchstone — brochure copy for decision makers (owners, specifiers, contractors).
   Neutral, data-sheet-based wording for every product brochure, per language:
     lede     page 2: neutral product description where the data sheet's reads as promotional
     spine_subject  cover subtitle and page spine, where the family line would mislead
   pillars  page 2: three advantages, each a short title and one sentence
     value    page 3: what the product means for the asset and the project
     keys     page 3: rows of the product's own data-sheet specs shown as key data
   Rules (owner's request, 2026-12-02): describe, don't oversell; every figure
   comes from the product's technical data sheet (app/products.js); no
   superlatives, no claims the data sheet does not support; competitors are
   never named. Static, reviewed text: no runtime machine translation.
   Merged into window.TS_BROCHURE by app/brochure.data.js's resolver. */
(function () {
  window.TS_BROCHURE_COPY = %s;
  window.TS_BROCHURE_COPY.keys = %s;
})();
""" % (json.dumps(out, ensure_ascii=False, indent=1), json.dumps(KEYS))
out_path = sys.argv[1] if len(sys.argv) > 1 else OUT
open(out_path, "w", encoding="utf8").write(js)
print("wrote", os.path.relpath(out_path), len(js))
