#!/usr/bin/env python3
"""Generate the automatic product-brochure photography.

    python3 tools/gen-brochure-images.py [--provider auto|openai|gemini]
                                         [--only id,id] [--force] [--dry-run]

Reads tools/brochure-images/prompts.json, generates each image with the
newest available model of the chosen provider, crops it to its brochure slot,
saves assets/brochure/<id>.webp and rewrites app/brochure-images.js (the map
the brochure reads) plus tools/brochure-images/provenance.json (prompt, model
and date of every image, because these are AI-generated illustrations).

Free providers only with --provider auto (owner's decision, 2026-11-29), in
this order (keys are never committed and never sent to the browser):
    GITHUB_TOKEN              GitHub Models, free in GitHub Actions
                              (permission models: read), if it lists an
                              image-generation model
    POLLINATIONS_TOKEN        Pollinations FLUX (free account token). The
                              keyless tier is never used: it stamps a
                              pollinations.ai logo and caps the size at
                              ~0.6 MP, which is not fit for print.
Paid providers run only when chosen explicitly with --provider:
    OPENAI_API_KEY            OpenAI GPT Image (the model behind ChatGPT images)
    GEMINI_API_KEY / GOOGLE_API_KEY   Google Gemini image models (Nano Banana)
In a Claude cloud session the key may be injected by the network proxy
instead; pass --provider explicitly and the script sends a placeholder key.
Existing images are kept unless --force is given. Only the Python standard
library and Pillow are needed.
"""
import argparse, base64, datetime, io, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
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


# ── GitHub Models (free with the Actions token) ─────────────────────────
class GitHubModels:
    base = "https://models.github.ai"

    def __init__(self, token):
        self.h = {"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"}
        cat = http("GET", self.base + "/catalog/models", self.h)
        img = [m for m in cat if "image" in (m.get("supported_output_modalities") or [])]
        print("  GitHub Models catalog: %d models, image output: %s" % (len(cat), [m.get("id") for m in img] or "none"))
        if not img:
            raise RuntimeError("no image-generation model in the GitHub Models catalog")
        self.model = os.environ.get("IMAGE_MODEL") or img[0]["id"]

    def generate(self, prompt, aspect):
        size = {"portrait": "1024x1536", "landscape": "1536x1024"}[aspect]
        r = http("POST", self.base + "/inference/images/generations", self.h,
                 {"model": self.model, "prompt": prompt, "size": size, "n": 1})
        d = r["data"][0]
        if d.get("b64_json"):
            return base64.b64decode(d["b64_json"])
        with urllib.request.urlopen(d["url"], timeout=120) as f:
            return f.read()


# ── Pollinations (free, keyless FLUX.1 [schnell]) ───────────────────────
class Pollinations:
    model = "flux (FLUX.1 [schnell] via Pollinations)"
    # Generate at the slot's own proportions (multiples of 16, ≤ ~1.8 MP).
    SIZES = {"cover": (1088, 1536), "p2": (1600, 800), "p3": (1920, 640), "p4": (1920, 640)}
    GAP = 50  # seconds between requests (keyless tier: one at a time)

    def __init__(self, token):
        self.last = 0.0
        self.token = token
        self.seed = int(os.environ.get("IMAGE_SEED") or 2026)

    def generate(self, prompt, aspect, slot_name=None):
        w, h = self.SIZES.get(slot_name) or ((1088, 1536) if aspect == "portrait" else (1600, 800))
        wait = self.GAP - (time.time() - self.last)
        if wait > 0:
            time.sleep(wait)
        q = urllib.parse.urlencode({"width": w, "height": h, "model": "flux", "seed": self.seed,
                                    "nologo": "true", "private": "true", "enhance": "false", "safe": "true"})
        url = "https://image.pollinations.ai/prompt/" + urllib.parse.quote(prompt, safe="") + "?" + q
        req = urllib.request.Request(url, headers={"User-Agent": "touchstone-design-guide/1.0 (brochure image build)",
                                                   "Authorization": "Bearer " + self.token})
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                data = r.read()
                ctype = r.headers.get("Content-Type", "")
        except urllib.error.HTTPError as e:
            raise RuntimeError("HTTP %s from Pollinations: %s" % (e.code, e.read().decode(errors="replace")[:300]))
        finally:
            self.last = time.time()
        if not ctype.startswith("image/"):
            raise RuntimeError("Pollinations returned %s: %s" % (ctype, data[:200]))
        im = Image.open(io.BytesIO(data))
        if im.width * im.height < 0.9 * w * h:
            raise RuntimeError("Pollinations returned %dx%d instead of %dx%d (free tier limits); not used" % (im.width, im.height, w, h))
        return data


def finish(raw, slot, focus=None, upscale=True):
    """Crop to the slot's proportions around `focus` (fractions of width and
    height, default the centre), enlarge with Real-ESRGAN when the crop is
    narrower than the slot's print width (tools/upscale.py; skipped with a
    note when its runtime is missing), cap the width, return WebP bytes."""
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    cw, ch = slot["crop"]
    target = cw / ch
    fx, fy = focus or (0.5, 0.5)
    w, h = im.size
    if w / h > target:
        nw = round(h * target); x0 = min(max(0, round(fx * w - nw / 2)), w - nw)
        im = im.crop((x0, 0, x0 + nw, h))
    else:
        nh = round(w / target); y0 = min(max(0, round(fy * h - nh / 2)), h - nh)
        im = im.crop((0, y0, w, y0 + nh))
    if upscale and im.width < slot["maxW"]:
        try:
            sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
            import upscale as esr
            print("  enlarging %dx%d with Real-ESRGAN x4plus" % im.size)
            im = esr.upscale4(im)
        except Exception as e:  # runtime not installed: keep the native size
            print("  ::notice::not enlarged (%s); pip install ncnn numpy to print at 300 ppi" % str(e)[:120])
    if im.width > slot["maxW"]:
        im = im.resize((slot["maxW"], round(slot["maxW"] / target)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=90, method=6)
    return buf.getvalue(), im.size


def style_for(cfg, it):
    """The photographic style an item is generated in: its own "style" key,
    else the standard one ("standard_style", currently "jobsite")."""
    styles = cfg.get("styles") or {}
    std = cfg.get("standard_style", "")
    return styles.get(it.get("style") or std) or styles.get(std) or cfg.get("style", "")


def write_manifest(prov):
    """app/brochure-images.js: product code -> its own { cover, p2, p3 };
    COMPANY -> { p4 }, the one company page shared by every brochure.
    Owner's decision (2026-12-01): one product, one set - a photo is never
    shown by two products (prompts.json product_set_rule), so an image
    without a product, or one claimed by two products, stops the build."""
    m, owner = {}, {}
    for it in prov["images"].values():
        path = "assets/brochure/%s.webp" % it["id"]
        key = it.get("product") or ("COMPANY" if it["family"] == "COMPANY" else None)
        if not key:
            raise SystemExit("::error::%s belongs to no product; shared sets are retired (product_set_rule)" % it["id"])
        if owner.setdefault(path, key) != key:
            raise SystemExit("::error::%s would be shown by %s and %s (product_set_rule)" % (path, owner[path], key))
        m.setdefault(key, {})[it["slot"]] = path
    js = ("/* Brochure photography - generated by tools/gen-brochure-images.py.\n"
          "   Sources and prompts: tools/brochure-images/provenance.json.\n"
          "   Keys: product code -> its own { cover, p2, p3 } (never shared between products);\n"
          "   COMPANY -> { p4 }. A product not listed keeps the blank photo slots. */\n"
          "window.TS_BROCHURE_IMAGES = " + json.dumps(m, indent=1, sort_keys=True) + ";\n")
    open(MANIFEST, "w", encoding="utf8").write(js)
    write_prompts_md(prov=prov)


def full_prompt(cfg, it):
    """The exact text pasted into the image generator: the item's prompt and its style."""
    return "Create a photograph. " + it["prompt"] + " " + style_for(cfg, it)


def write_prompts_md(cfg=None, prov=None):
    """tools/brochure-images/CHATGPT-PROMPTS.md, written from prompts.json so the
    page always matches what is pasted into ChatGPT / Codex."""
    cfg = cfg or json.load(open(PROMPTS, encoding="utf8"))
    prov = prov or (json.load(open(PROVENANCE, encoding="utf8")) if os.path.exists(PROVENANCE) else {"images": {}})
    codes = re.findall(r'\bid:\s*"([^"]+)"', open(os.path.join(ROOT, "app", "products.js"), encoding="utf8").read())
    have = {}
    for it in prov["images"].values():
        if it.get("product"): have.setdefault(it["product"], set()).add(it["slot"])
    written = {}
    for it in cfg["items"]:
        if it.get("product"): written.setdefault(it["product"], set()).add(it["slot"])
    L = ["# Brochure photos with ChatGPT / Codex · 用 ChatGPT／Codex 產生型錄照片", "",
         "_Written by `tools/gen-brochure-images.py` from `prompts.json`; edit the prompts there._", "",
         "Paste one prompt per new chat, save the image under its id (anything after the id, such as `-a1`, is ignored) in "
         "`tools/brochure-images/incoming/`, then run `python3 tools/import-brochure-images.py --source codex` and "
         "`node tools/build.mjs`. A photo the user drops on a brochure slot always wins.", "",
         "每則新對話貼一段提示，以代號命名存入 `tools/brochure-images/incoming/`（代號後的 `-a1` 等文字會被忽略），再執行上面兩行指令。使用者自行放入的照片永遠優先。", "",
         "## Rules · 規則", ""]
    for key, title in [("product_set_rule", "One product, one set · 一個產品一組照片"),
                       ("applicator_rule", "Applicator at work · 施工人員實際施作"),
                       ("scene_rule", "Three steps per set · 三張照片三個步驟"),
                       ("benchmark_rule", "Data sheet and benchmark first · 先讀技術資料表與標竿"),
                       ("depiction_rule", "Correct application · 施工方式必須正確"),
                       ("single_component_rule", "Single-component products · 單液型產品"),
                       ("area_rule", "Area of use · 適用範圍"),
                       ("spray_equipment_rule", "Spray-applied polyurea · 噴塗型聚脲設備")]:
        if cfg.get(key): L += ["**%s:** %s" % (title, cfg[key]), ""]
    L += ["## Status · 進度", "", "| Product | Photos in the brochure | Prompts written |", "| --- | --- | --- |"]
    for c in codes:
        h = ", ".join(s for s in ("cover", "p2", "p3") if s in have.get(c, ())) or "-"
        w = ", ".join(s for s in ("cover", "p2", "p3") if s in written.get(c, ())) or "-"
        L.append("| %s | %s | %s |" % (c, h, w))
    L += ["", "Page 4 is the one company image for every brochure, rendered by `tools/brochure-images/company-map.py`. "
          "第 4 頁為所有型錄共用的公司據點地圖，由程式繪製。", "", "## Prompts · 提示", ""]
    for it in cfg["items"]:
        if not it.get("product"): continue
        L += ["### `%s` — %s · %s" % (it["id"], it["product"], it["slot"]), ""]
        if it.get("tds"): L += ["Data sheet: " + "; ".join(it["tds"]), ""]
        if it.get("references"): L += ["References: " + "; ".join(it["references"]), ""]
        L += ["```text", full_prompt(cfg, it), "```", ""]
    open(os.path.join(ROOT, "tools", "brochure-images", "CHATGPT-PROMPTS.md"), "w", encoding="utf8").write("\n".join(L))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--provider", default="auto", choices=["auto", "openai", "gemini", "github", "pollinations"])
    ap.add_argument("--only", default="")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    cfg = json.load(open(PROMPTS, encoding="utf8"))
    prov = json.load(open(PROVENANCE, encoding="utf8")) if os.path.exists(PROVENANCE) else {"images": {}}
    only = set(x for x in a.only.split(",") if x)
    std = cfg.get("standard_style")
    handmade = {k for k, v in prov["images"].items() if v.get("provider") in ("codex", "chatgpt", "gemini", "rendered")}
    todo, held = [], []
    for it in cfg["items"]:
        if only and it["id"] not in only:
            continue
        if os.path.exists(os.path.join(OUT_DIR, it["id"] + ".webp")) and not a.force:
            continue
        # Owner's decision (2026-11-30): real jobsite close-ups ("jobsite") are the standard.
        # Sets still in an older style wait until their prompts are rewritten,
        # and photos made by hand on the owner's account are never replaced
        # unless named with --only.
        # Product sets ("product": "UT-230") are made by hand on the owner's
        # account after a benchmark check, so automatic runs leave them alone.
        if not only and ((std and it.get("style", std) != std) or it["id"] in handmade or it.get("product")):
            held.append(it["id"]); continue
        todo.append(it)
    if held:
        print("held back (older style awaiting a rewrite, a product set, or a photo made by hand): " + ", ".join(held))
    if not todo:
        print("nothing to generate (use --force to regenerate)"); write_manifest(prov); return
    p = a.provider
    ok_key = os.environ.get("OPENAI_API_KEY"), os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    gen = None
    if p == "auto":
        # Owner's decision (2026-11-29): free sources only. "auto" never uses a
        # paid API, even when a paid key exists; OpenAI or Gemini run only when
        # chosen explicitly with --provider (workflow input "provider").
        p = None
        if os.environ.get("GITHUB_TOKEN"):
            try:
                gen = GitHubModels(os.environ["GITHUB_TOKEN"]); p = "github"
            except Exception as e:
                print("  GitHub Models has no usable image model (%s)" % str(e)[:160])
        if not p and os.environ.get("POLLINATIONS_TOKEN"):
            p = "pollinations"
        if not p:
            print("::warning::No free image generator available: add the POLLINATIONS_TOKEN repository secret "
                  "(free account at auth.pollinations.ai), or upload photos made with ChatGPT to "
                  "tools/brochure-images/incoming/ (see tools/brochure-images/CHATGPT-PROMPTS.md).")
            write_manifest(prov); return
    if gen is None:
        if p == "openai": gen = OpenAI(ok_key[0] or PLACEHOLDER_KEY)
        elif p == "gemini": gen = Gemini(ok_key[1] or PLACEHOLDER_KEY)
        elif p == "github": gen = GitHubModels(os.environ.get("GITHUB_TOKEN") or sys.exit("GITHUB_TOKEN is not set"))
        else: gen = Pollinations(os.environ.get("POLLINATIONS_TOKEN") or sys.exit("POLLINATIONS_TOKEN is not set"))
    print("provider %s · model %s · %d image(s)" % (p, gen.model, len(todo)))
    os.makedirs(OUT_DIR, exist_ok=True)
    fails = 0
    for it in todo:
        slot = cfg["slots"][it["slot"]]
        prompt = full_prompt(cfg, it)
        if a.dry_run:
            print("  [dry-run]", it["id"], slot["aspect"]); continue
        for attempt in range(3):
            try:
                t0 = time.time()
                raw = gen.generate(prompt, slot["aspect"], it["slot"]) if isinstance(gen, Pollinations) else gen.generate(prompt, slot["aspect"])
                webp, size = finish(raw, slot, it.get("crop_focus"))
                open(os.path.join(OUT_DIR, it["id"] + ".webp"), "wb").write(webp)
                prov["images"][it["id"]] = {"id": it["id"], "family": it["family"], "product": it.get("product"), "slot": it["slot"], "provider": p,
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
