#!/usr/bin/env python3
"""Render the brochure's page-4 company image: Touchstone's offices on a
dot-matrix map of Asia-Pacific (one image shared by every brochure).

    python3 tools/brochure-images/company-map.py

Writes assets/brochure/company-p4.webp, records it in provenance.json and
lists it in app/brochure-images.js under COMPANY → p4. Page 4 ("Global vision,
local presence") is the same company page in every brochure, so it gets one
exact image instead of an imagined photo: land is drawn from the GLOBE 1-km
land mask (NOAA NGDC, public domain) through the global-land-mask package
(MIT; pip install global-land-mask), in Mercator projection; offices are
placed at the coordinates of the addresses in app/i18n.js (brochure.office_*).
No text, so it suits all five document languages. Colours are the brand's
Pantone set from assets/touchstone-tokens.css.
"""
import datetime, importlib.util, json, math, os

from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
spec = importlib.util.spec_from_file_location("gen", os.path.join(ROOT, "tools", "gen-brochure-images.py"))
gen = importlib.util.module_from_spec(spec); spec.loader.exec_module(gen)

# The page-4 slot is 698 px wide on the A4 page and its height follows the text, so its
# proportions run from 3.64:1 (Chinese) to 4.89:1 (Malay), measured in all five document
# languages. The image is made at 3.6:1 and the offices sit inside the central band that a
# 4.9:1 crop keeps, so every language shows all four.
W, H, SS = 2480, 689, 2                      # 2480 px wide = A4 at 300 ppi; 2x supersampling
Y_C, Y_SPAN, LON_C = 0.262, 0.70, 112.0      # Mercator centre (offices' mid-latitude), height, centre longitude
PITCH = 13                                   # dot pitch in output pixels (1.1 mm in print)
BLACK, OLIVE, OCHRE, GOLD, LIGHT = (0, 0, 0), (0x3E, 0x2D, 0x01), (0xB4, 0x7C, 0x01), (0xEC, 0xB0, 0x00), (0xFE, 0xDA, 0x48)

# Office addresses (app/i18n.js brochure.office_*_addr) and their coordinates.
OFFICES = [
    ("tw", 25.04, 121.37, "No. 18, Ln. 949, Datong Rd., Guishan Dist., Taoyuan City, Taiwan (headquarters)"),
    ("hk", 22.336, 114.198, "Ka Wing Factory Building, 19-21 Ng Fong St., San Po Kong, Hong Kong"),
    ("my", 3.106, 101.596, "Sunway Mas Commercial Center, Jalan PJU 1/3B, Petaling Jaya, Selangor, Malaysia"),
    ("vn", 10.7735, 106.7005, "Saigon Centre, 65 Le Loi St., District 1, Ho Chi Minh City, Vietnam"),
]

merc = lambda lat: math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))
Y0, Y1 = Y_C - Y_SPAN / 2, Y_C + Y_SPAN / 2
SPAN = (Y1 - Y0) * W / H                     # longitude span (radians) that keeps the projection undistorted
LON0 = LON_C - math.degrees(SPAN) / 2


def to_px(lat, lon, s=1):
    return ((math.radians(lon - LON0)) / SPAN * W * s, (Y1 - merc(lat)) / (Y1 - Y0) * H * s)


def to_geo(x, y):
    lon = (LON0 + math.degrees(x / W * SPAN) + 180) % 360 - 180   # wrap past the date line
    lat = math.degrees(math.atan(math.sinh(Y1 - y / H * (Y1 - Y0))))
    return lat, lon


def mix(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def main():
    from global_land_mask import globe
    s = SS
    img = Image.new("RGB", (W * s, H * s), BLACK)
    d = ImageDraw.Draw(img)
    offices_px = [(k, *to_px(la, lo)) for k, la, lo, _ in OFFICES]
    # Land as a dot matrix: a dot where at least 4 of 9 sample points in its cell are land.
    for gy in range(PITCH // 2, H, PITCH):
        for gx in range(PITCH // 2, W, PITCH):
            hits = sum(globe.is_land(*to_geo(gx + dx * PITCH / 3, gy + dy * PITCH / 3))
                       for dx in (-1, 0, 1) for dy in (-1, 0, 1))
            if hits < 4:
                continue
            near = min(math.hypot(gx - ox, gy - oy) for _, ox, oy in offices_px)
            t = max(0.0, 1 - near / 230) ** 1.4      # warm the land around each office
            col = mix(mix(OLIVE, OCHRE, 0.42), GOLD, 0.75 * t)
            r = (2.4 + 0.6 * t) * s
            d.ellipse((gx * s - r, gy * s - r, gx * s + r, gy * s + r), fill=col)
    # Arcs from headquarters to each branch, fanned apart so none overlap.
    BOW = {"hk": -0.28, "vn": -0.14, "my": 0.16}
    arcs = Image.new("L", img.size, 0); ad = ImageDraw.Draw(arcs)
    _, hx, hy = offices_px[0]
    for k, ox, oy in offices_px[1:]:
        mx, my = (hx + ox) / 2, (hy + oy) / 2
        dx, dy = ox - hx, oy - hy
        cx, cy = mx + dy * BOW[k], my - dx * BOW[k]
        pts = [((1 - t) ** 2 * hx + 2 * (1 - t) * t * cx + t * t * ox, (1 - t) ** 2 * hy + 2 * (1 - t) * t * cy + t * t * oy)
               for t in (i / 200 for i in range(201))]
        ad.line([(x * s, y * s) for x, y in pts], fill=150, width=round(1.6 * s))
    img.paste(Image.new("RGB", img.size, GOLD), (0, 0), arcs)
    # Office markers: soft halo, gold core, a ring for headquarters.
    glow = Image.new("L", img.size, 0); gd = ImageDraw.Draw(glow)
    for k, ox, oy in offices_px:
        r = (20 if k == "tw" else 16) * s
        gd.ellipse((ox * s - r, oy * s - r, ox * s + r, oy * s + r), fill=90)
    glow = glow.filter(ImageFilter.GaussianBlur(10 * s))
    img.paste(Image.new("RGB", img.size, LIGHT), (0, 0), glow)
    d = ImageDraw.Draw(img)
    for k, ox, oy in offices_px:
        r = (6.5 if k == "tw" else 5.5) * s
        d.ellipse((ox * s - r, oy * s - r, ox * s + r, oy * s + r), fill=GOLD)
        if k == "tw":
            R = 24 * s
            d.ellipse((ox * s - R, oy * s - R, ox * s + R, oy * s + R), outline=GOLD, width=round(1.6 * s))
    out = img.resize((W, H), Image.LANCZOS)
    os.makedirs(gen.OUT_DIR, exist_ok=True)
    path = os.path.join(gen.OUT_DIR, "company-p4.webp")
    out.save(path, "WEBP", quality=92, method=6)
    prov = json.load(open(gen.PROVENANCE, encoding="utf8")) if os.path.exists(gen.PROVENANCE) else {"images": {}}
    prov["images"]["company-p4"] = {
        "id": "company-p4", "family": "COMPANY", "product": None, "slot": "p4", "provider": "rendered",
        "model": "tools/brochure-images/company-map.py: dot-matrix Mercator map from the GLOBE 1-km land mask "
                 "(NOAA NGDC, public domain) via global-land-mask (MIT)",
        "date": datetime.date.today().isoformat(), "px": [W, H],
        "prompt": "Touchstone's offices on a dot-matrix map of Asia-Pacific: Taoyuan headquarters (gold ring), "
                  "Hong Kong, Petaling Jaya and Ho Chi Minh City, joined to headquarters by fine gold arcs; no text.",
        "source_file": None,
        "offices": [{"id": k, "lat": la, "lon": lo, "address": a} for k, la, lo, a in OFFICES],
    }
    json.dump(prov, open(gen.PROVENANCE, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    gen.write_manifest(prov)
    print("wrote %s %dx%d %d KB" % (os.path.relpath(path, ROOT), W, H, os.path.getsize(path) // 1024))


if __name__ == "__main__":
    main()
