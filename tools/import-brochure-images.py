#!/usr/bin/env python3
"""Import brochure photos made by hand (e.g. in ChatGPT) and attach them.

    python3 tools/import-brochure-images.py

    python3 tools/import-brochure-images.py --source codex   # records the source

Put each image in tools/brochure-images/incoming/ named after its id from
tools/brochure-images/prompts.json (e.g. injection-cover.png, sport-p3.jpg;
anything after the id is ignored, so injection-cover (2).png also works).
Each one is cropped to its brochure slot, saved as assets/brochure/<id>.webp,
recorded in provenance.json and listed in app/brochure-images.js; the
incoming file is then removed. The GitHub workflow "Brochure images" runs this
automatically whenever files are uploaded to that folder.
"""
import datetime, importlib.util, json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
INCOMING = os.path.join(ROOT, "tools", "brochure-images", "incoming")
spec = importlib.util.spec_from_file_location("gen", os.path.join(ROOT, "tools", "gen-brochure-images.py"))
gen = importlib.util.module_from_spec(spec); spec.loader.exec_module(gen)


def main():
    # Where the photos were made: --source codex|chatgpt|gemini (default chatgpt).
    source = "chatgpt"
    if "--source" in sys.argv:
        source = sys.argv[sys.argv.index("--source") + 1]
    model = {"codex": "OpenAI Codex app image generation (made on the owner's account, imported by hand)",
             "chatgpt": "ChatGPT image generation (uploaded by hand)",
             "gemini": "Gemini app image generation (uploaded by hand)"}.get(source, source)
    cfg = json.load(open(gen.PROMPTS, encoding="utf8"))
    items = {it["id"]: it for it in cfg["items"]}
    prov = json.load(open(gen.PROVENANCE, encoding="utf8")) if os.path.exists(gen.PROVENANCE) else {"images": {}}
    files = sorted(f for f in os.listdir(INCOMING) if re.search(r"\.(png|jpe?g|webp)$", f, re.I)) if os.path.isdir(INCOMING) else []
    if not files:
        print("no images in tools/brochure-images/incoming"); return
    os.makedirs(gen.OUT_DIR, exist_ok=True)
    done, unmatched = 0, []
    for f in files:
        stem = re.sub(r"\.[^.]+$", "", f).strip().lower().replace(" ", "-").replace("_", "-")
        match = next((i for i in sorted(items, key=len, reverse=True) if stem == i or stem.startswith(i)), None)
        if not match:
            unmatched.append(f); continue
        it = items[match]
        raw = open(os.path.join(INCOMING, f), "rb").read()
        webp, size = gen.finish(raw, cfg["slots"][it["slot"]], it.get("crop_focus"))
        open(os.path.join(gen.OUT_DIR, match + ".webp"), "wb").write(webp)
        prov["images"][match] = {"id": match, "family": it["family"], "product": it.get("product"), "slot": it["slot"],
                                 "provider": source, "model": model, "date": datetime.date.today().isoformat(),
                                 "px": list(size), "prompt": gen.full_prompt(cfg, it), "references": it.get("references", []),
                                 "tds": it.get("tds", []), "source_file": f}
        os.remove(os.path.join(INCOMING, f))
        print("  ✓ %-18s ← %s  %dx%d  %d KB" % (match, f, size[0], size[1], len(webp) // 1024))
        done += 1
    json.dump(prov, open(gen.PROVENANCE, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    gen.write_manifest(prov)
    print("imported %d image(s)" % done)
    if unmatched:
        print("::warning::Not imported (name must start with an id from prompts.json): " + ", ".join(unmatched))


if __name__ == "__main__":
    main()
