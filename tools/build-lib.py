#!/usr/bin/env python3
"""Generate app/asset-library.js: the Downloads library, real files only,
with sizes and pixel dimensions measured from the files themselves."""
import json, os, sys
from PIL import Image
G = sys.argv[1]
def meta(rel):
    p = os.path.join(G, rel)
    d = {"bytes": os.path.getsize(p)}
    try:
        with Image.open(p) as im: d["px"] = [im.width, im.height]
    except Exception: pass
    return d
N = lambda en, zh, ja, vi, ms: {"en": en, "zh": zh, "ja": ja, "vi": vi, "ms": ms}
lib = []
def file(id, fam, rel, fmt, dl, name, thumb=None, bg=None):
    e = {"id": id, "fam": fam, "kind": "file", "href": rel, "fmt": fmt, "file": dl, "name": name, "thumb": thumb or rel}
    if bg: e["bg"] = bg
    e.update(meta(rel)); lib.append(e)
file("wordmark", "BRAND", "assets/logo-full-wordmark.jpg", "JPG", "touchstone-wordmark.jpg",
     N("Wordmark · full logo", "標準字 · 完整標誌", "ワードマーク · フルロゴ", "Logo chữ · logo đầy đủ", "Tanda kata · logo penuh"))
file("mark", "BRAND", "assets/logo-mark-transparent.png", "PNG", "touchstone-monogram.png",
     N("Monogram · full colour, transparent", "字母標誌 · 全彩、透明背景", "モノグラム · フルカラー・透過", "Biểu tượng · đủ màu, nền trong suốt", "Monogram · warna penuh, latar telus"))
m = meta("assets/logo-mark-transparent.png")
lib.append({"id": "mark-white", "fam": "BRAND", "kind": "recolor", "from": "assets/logo-mark-transparent.png", "color": "#FFFFFF", "fmt": "PNG",
            "file": "touchstone-monogram-white.png", "thumb": "assets/logo-mark-transparent.png", "bg": "#000000", "filter": "brightness(0) invert(1)", "px": m.get("px"),
            "name": N("Monogram · white, for dark backgrounds", "字母標誌 · 白色（深色底用）", "モノグラム · 白（濃色背景用）", "Biểu tượng · trắng (cho nền tối)", "Monogram · putih (untuk latar gelap)")})
lib.append({"id": "mark-black", "fam": "BRAND", "kind": "recolor", "from": "assets/logo-mark-transparent.png", "color": "#000000", "fmt": "PNG",
            "file": "touchstone-monogram-black.png", "thumb": "assets/logo-mark-transparent.png", "bg": "#ECB000", "filter": "brightness(0)", "px": m.get("px"),
            "name": N("Monogram · black, for light and gold backgrounds", "字母標誌 · 黑色（淺色及金色底用）", "モノグラム · 黒（淡色・ゴールド背景用）", "Biểu tượng · đen (cho nền sáng và nền vàng)", "Monogram · hitam (untuk latar cerah dan emas)")})
lib.append({"id": "palette-ase", "fam": "BRAND", "kind": "ase", "fmt": "ASE", "file": "touchstone-colours.ase",
            "name": N("Colour palette · Adobe swatches", "品牌色票 · Adobe 色票檔", "ブランドカラー · Adobe スウォッチ", "Bảng màu · mẫu màu Adobe", "Palet warna · swatch Adobe")})
lib.append({"id": "palette-gpl", "fam": "BRAND", "kind": "gpl", "fmt": "GPL", "file": "touchstone-colours.gpl",
            "name": N("Colour palette · GIMP / Inkscape", "品牌色票 · GIMP／Inkscape", "ブランドカラー · GIMP／Inkscape", "Bảng màu · GIMP / Inkscape", "Palet warna · GIMP / Inkscape")})
file("tokens", "BRAND", "assets/touchstone-tokens.css", "CSS", "touchstone-tokens.css",
     N("Design tokens · CSS variables", "設計變數 · CSS 變數", "デザイントークン · CSS 変数", "Design token · biến CSS", "Token reka bentuk · pemboleh ubah CSS"), thumb="")
file("hero", "BRAND", "assets/hero-cinematic.png", "PNG", "touchstone-key-visual.png",
     N("Key visual · cinematic hero", "主視覺 · 電影感主圖", "キービジュアル · シネマティック", "Hình ảnh chủ đạo · phong cách điện ảnh", "Visual utama · gaya sinematik"), thumb="assets/hero-cinematic.webp")
PK = [
 ("pail20", "packaging-bucket-20L", N("20 L pail render (PP)", "20 L 塑膠桶渲染圖（PP）", "20 L ペール缶レンダー（PP）", "Hình thùng 20 L (PP)", "Render baldi 20 L (PP)")),
 ("tin18", "packaging-bucket-18L-metal", N("18 L tin-plate pail render", "18 L 馬口鐵桶渲染圖", "18 L ブリキペール缶レンダー", "Hình thùng thiếc 18 L", "Render baldi timah 18 L")),
 ("pail35", "packaging-pail-3.5L", N("3.5 L pail render", "3.5 L 塑膠桶渲染圖", "3.5 L ペール缶レンダー", "Hình thùng 3.5 L", "Render baldi 3.5 L")),
 ("drum", "packaging-drum-200L", N("200 L steel drum render · blue", "200 L 鋼桶渲染圖 · 藍", "200 L スチールドラムレンダー · 青", "Hình phuy thép 200 L · xanh", "Render dram keluli 200 L · biru")),
 ("drumred", "packaging-drum-200L-red", N("200 L steel drum render · red", "200 L 鋼桶渲染圖 · 紅", "200 L スチールドラムレンダー · 赤", "Hình phuy thép 200 L · đỏ", "Render dram keluli 200 L · merah")),
 ("rect", "packaging-can-rect", N("Rectangular tin can render", "方形馬口鐵罐渲染圖", "角缶レンダー", "Hình lon thiếc vuông", "Render tin segi empat")),
 ("rectwhite", "packaging-can-rect-white", N("Rectangular tin can render · white", "方形馬口鐵罐渲染圖 · 白", "角缶レンダー · 白", "Hình lon thiếc vuông · trắng", "Render tin segi empat · putih")),
 ("rectsilver", "packaging-can-rect-silver", N("Rectangular tin can render · silver", "方形馬口鐵罐渲染圖 · 銀", "角缶レンダー · 銀", "Hình lon thiếc vuông · bạc", "Render tin segi empat · perak")),
 ("rectgold", "packaging-can-rect-gold", N("Rectangular tin can render · gold", "方形馬口鐵罐渲染圖 · 金", "角缶レンダー · 金", "Hình lon thiếc vuông · vàng", "Render tin segi empat · emas")),
 ("round", "packaging-can-round-gold", N("Round paint can render · gold", "圓形油漆罐渲染圖 · 金", "丸缶レンダー · 金", "Hình lon sơn tròn · vàng", "Render tin cat bulat · emas")),
 ("tall", "packaging-can-tall-gold", N("Tall tin can render · gold", "高型馬口鐵罐渲染圖 · 金", "トール缶レンダー · 金", "Hình lon thiếc cao · vàng", "Render tin tinggi · emas")),
]
for id, base, nm in PK:
    file(id, "PACKAGING", "assets/%s.png" % base, "PNG", "touchstone-%s.png" % base.replace("packaging-", "packaging-"), nm, thumb="assets/%s.webp" % base)
ghs = sorted(f for f in os.listdir(os.path.join(G, "assets/ghs")) if f.endswith(".png"))
lib.append({"id": "ghs", "fam": "PACKAGING", "kind": "zip", "files": ["assets/ghs/" + f for f in ghs], "fmt": "ZIP", "file": "ghs-pictograms.zip",
            "thumb": "assets/ghs/flame.png", "bytes": sum(os.path.getsize(os.path.join(G, "assets/ghs", f)) for f in ghs),
            "name": N("GHS hazard pictograms · %d PNG" % len(ghs), "GHS 危害圖式 · %d 個 PNG" % len(ghs), "GHS 絵表示 · PNG %d 点" % len(ghs), "Hình đồ cảnh báo GHS · %d PNG" % len(ghs), "Piktogram bahaya GHS · %d PNG" % len(ghs))})
for t, fmt in [("t_brochure", "PDF · HTML"), ("t_specsheet", "PDF · DOCX · HTML"), ("t_letterhead", "DOCX · PDF"), ("t_businesscard", "PDF"),
               ("t_label20", "PDF"), ("t_studio", "PNG · PDF"), ("t_invitation", "PNG · PDF")]:
    lib.append({"id": t, "fam": "TEMPLATES", "kind": "template", "tmpl": t, "fmt": fmt})
lib.append({"id": "vn-labels", "fam": "TEMPLATES", "kind": "page", "href": "Touchstone%2020L%20Bucket%20Labels.html", "fmt": "PDF",
            "name": N("Vietnam distribution label sheet · 17 labels", "越南經銷標籤總表 · 17 張", "ベトナム販売用ラベル一覧 · 17 枚", "Bảng nhãn phân phối tại Việt Nam · 17 nhãn", "Helaian label pengedaran Vietnam · 17 label")})
js = "/* Generated by tools/build-lib.py — the Downloads library (real files only;\n   sizes and pixel dimensions measured from the files). */\nwindow.TS_ASSET_LIB = " + json.dumps(lib, ensure_ascii=False, indent=1) + ";\n"
open(os.path.join(G, "app", "asset-library.js"), "w", encoding="utf8").write(js)
print(len(lib), "entries")
