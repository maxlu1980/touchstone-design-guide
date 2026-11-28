#!/usr/bin/env python3
"""Generate the automatic product-brochure photography.

    python3 tools/gen-brochure-images.py [--provider auto|openai|gemini]
                                         [--only id,id] [--force] [--dry-run]

Reads tools/brochure-images/prompts.json, generates each image with the
newest available model of the chosen provider, crops it to its brochure slot,
saves assets/brochure/<id>.webp and rewrites app/brochure-images.js (the map
the brochure reads) plus tools/brochure-images/provenance.json (prompt, model
and date of every image, because these are AI-generated illustrations).

Keys (never committed, never sent to the browser):
    OPENAI_API_KEY            OpenAI GPT Image (the model behind ChatGPT images)
    GEMINI_API_KEY / GOOGLE_API_KEY   Google Gemini image models (Nano Banana)
In a Claude cloud session the key may be injected by the network proxy
instead; pass --provider explicitly and the script sends a placeholder key.
Existing images are kept unless --force is given. Only the Python standard
library and Pillow are needed.
"""
import argparse, base64, datetime, io, json, os, re, sys, time, urllib.error, urllib.request
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PROMPTS = os.path.join(ROOT, "tools", "brochure-images", "prompts.json")
OUT_DIR = os.path.join(ROOT, "assets", "brochure")
MANIFEST = os.path.join(ROOT, "app", "brochure-images.js")
PROVENANCE = os.path.join(ROOT, "tools", "brochure-images", "provenance.json")
PLACEHOLDER_KEY = "injected-by-proxy"


def http(method, url, headers, body=None, timeout=300):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers=dict(headers, **({"Content-Type": "application/json"} if data else {})))
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        raise RuntimeError("HTTP %s %s: %s" % (e.code, url.split("?")[0], e.read().decode(errors="replace")[:600]))


# ── OpenAI GPT Image ────────────────────────────────────────────────────
class OpenAI:
    base = "https://api.openai.com/v1"

    def __init__(self, key):
        self.h = {"Authorization": "Bearer " + key}
        self.model = os.environ.get("IMAGE_MODEL") or self.pick()

    def pick(self):
        try:
            ids = [m["id"] for m in http("GET", self.base + "/models", self.h)["data"]]
        except Exception as e:
            print("  model list unavailable (%s); using gpt-image-1" % str(e)[:80]); return "gpt-image-1"
        cand = [i for i in ids if re.match(r"^gpt-image-\d", i) and "mini" not in i]
        ver = lambda i: [int(x) for x in re.findall(r"\d+", i.split("gpt-image-")[1])[:3]]
        return sorted(cand, key=ver, reverse=True)[0] if cand else "gpt-image-1"

    def generate(self, prompt, aspect):
        sizes = {"portrait": ["1024x1536"], "landscape": ["1536x1024"]}[aspect]
        last = None
        for size in sizes:
            try:
                r = http("POST", self.base + "/images/generations", self.h,
                         {"model": self.model, "prompt": prompt, "size": size, "quality": "high", "n": 1})
                return base64.b64decode(r["data"][0]["b64_json"])
            except RuntimeError as e:
                last = e
        raise last


# ── Google Gemini image models (Nano Banana) ────────────────────────────
class Gemini:
    base = "https://generativelanguage.googleapis.com/v1beta"

    def __init__(self, key):
        self.h = {"x-goog-api-key": key}
        self.model = os.environ.get("IMAGE_MODEL") or self.pick()

    def pick(self):
        try:
            ms = http("GET", self.base + "/models?pageSize=200", self.h).get("models", [])
        except Exception as e:
            print("  model list unavailable (%s); using gemini-2.5-flash-image" % str(e)[:80]); return "gemini-2.5-flash-image"
        cand = [m["name"].split("/", 1)[1] for m in ms
                if "image" in m["name"] and "imagen" not in m["name"] and "generateContent" in m.get("supportedGenerationMethods", [])]
        ver = lambda n: [float(x) for x in re.findall(r"\d+(?:\.\d+)?", n)[:1]] or [0]
        cand.sort(key=lambda n: ("pro" in n, ver(n), "preview" not in n), reverse=True)
        return cand[0] if cand else "gemini-2.5-flash-image"

    def generate(self, prompt, aspect):
        ar = {"portrait": "2:3", "landscape": "3:2"}[aspect]
        url = "%s/models/%s:generateContent" % (self.base, self.model)
        last = None
        for cfg in ({"aspectRatio": ar, "imageSize": "2K"}, {"aspectRatio": ar}):
            try:
                r = http("POST", url, self.h, {"contents": [{"role": "user", "parts": [{"text": prompt}]}],
                                               "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": cfg}})
                for part in r["candidates"][0]["content"]["parts"]:
                    d = part.get("inlineData") or part.get("inline_data")
                    if d and d.get("data"):
                        return base64.b64decode(d["data"])
                raise RuntimeError("no image in response: " + json.dumps(r)[:300])
            except (RuntimeError, KeyError, IndexError) as e:
                last = e
        raise last


def finish(raw, slot):
    """Centre-crop to the slot's proportions, cap the width, return WebP bytes."""
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    cw, ch = slot["crop"]
    target = cw / ch
    w, h = im.size
    if w / h > target:
        nw = round(h * target); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = round(w / target); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    if im.width > slot["maxW"]:
        im = im.resize((slot["maxW"], round(slot["maxW"] / target)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=90, method=6)
    return buf.getvalue(), im.size


def write_manifest(prov):
    m = {}
    for it in prov["images"].values():
        m.setdefault(it["family"], {})[it["slot"]] = "assets/brochure/%s.webp" % it["id"]
    js = ("/* Automatic brochure photography — generated by tools/gen-brochure-images.py.\n"
          "   AI-generated illustrations (see tools/brochure-images/provenance.json).\n"
          "   Keys: product family → { cover, p2, p3 }, COMPANY → { p4 }. */\n"
          "window.TS_BROCHURE_IMAGES = " + json.dumps(m, indent=1, sort_keys=True) + ";\n")
    open(MANIFEST, "w", encoding="utf8").write(js)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--provider", default="auto", choices=["auto", "openai", "gemini"])
    ap.add_argument("--only", default="")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    cfg = json.load(open(PROMPTS, encoding="utf8"))
    prov = json.load(open(PROVENANCE, encoding="utf8")) if os.path.exists(PROVENANCE) else {"images": {}}
    only = set(x for x in a.only.split(",") if x)
    todo = [it for it in cfg["items"] if (not only or it["id"] in only)
            and (a.force or not os.path.exists(os.path.join(OUT_DIR, it["id"] + ".webp")))]
    if not todo:
        print("nothing to generate (use --force to regenerate)"); write_manifest(prov); return
    p = a.provider
    ok_key = os.environ.get("OPENAI_API_KEY"), os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    if p == "auto":
        p = "openai" if ok_key[0] else "gemini" if ok_key[1] else None
        if not p:
            sys.exit("No key: set OPENAI_API_KEY or GEMINI_API_KEY (or pass --provider when a proxy injects the key).")
    key = (ok_key[0] if p == "openai" else ok_key[1]) or PLACEHOLDER_KEY
    gen = OpenAI(key) if p == "openai" else Gemini(key)
    print("provider %s · model %s · %d image(s)" % (p, gen.model, len(todo)))
    os.makedirs(OUT_DIR, exist_ok=True)
    fails = 0
    for it in todo:
        slot = cfg["slots"][it["slot"]]
        prompt = it["prompt"] + "\n\n" + cfg["style"]
        if a.dry_run:
            print("  [dry-run]", it["id"], slot["aspect"]); continue
        for attempt in range(3):
            try:
                t0 = time.time()
                webp, size = finish(gen.generate(prompt, slot["aspect"]), slot)
                open(os.path.join(OUT_DIR, it["id"] + ".webp"), "wb").write(webp)
                prov["images"][it["id"]] = {"id": it["id"], "family": it["family"], "slot": it["slot"], "provider": p,
                                            "model": gen.model, "date": datetime.date.today().isoformat(),
                                            "px": list(size), "prompt": it["prompt"]}
                json.dump(prov, open(PROVENANCE, "w", encoding="utf8"), indent=1, ensure_ascii=False)
                print("  ✓ %-18s %dx%d  %d KB  %.0fs" % (it["id"], size[0], size[1], len(webp) // 1024, time.time() - t0))
                break
            except Exception as e:
                print("  ✗ %s attempt %d: %s" % (it["id"], attempt + 1, str(e)[:300]))
                time.sleep(4 * (attempt + 1))
        else:
            fails += 1
    write_manifest(prov)
    print("done; %d failed" % fails)
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
