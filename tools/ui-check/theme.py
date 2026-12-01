"""Appearance (Auto / Light / Dark): the setting works, and dark mode changes
the interface only — documents, exports, palette files and the Color page's
brand values are identical in both appearances."""
import hashlib, os, re, subprocess, tempfile

BRAND = {"gold-500": "#ECB000", "gold-300": "#FEDA48", "gold-700": "#B47C01", "olive-700": "#3E2D01", "gray-200": "#DDDAD0"}
# One export per template that produces pixels: PNG compared directly, PDF compared page by page as rendered pixels.
PIXELS = [("t_studio", "PNG"), ("t_invitation", "PNG"), ("t_specsheet", "PDF"), ("t_brochure", "PDF"), ("t_label20", "PDF"), ("t_businesscard", "PDF"), ("t_letterhead", "PDF")]
FORMATS = {"t_brochure": ["PDF", "HTML"], "t_specsheet": ["PDF", "DOCX", "HTML"], "t_letterhead": ["DOCX", "PDF"], "t_businesscard": ["PDF"],
           "t_label20": ["PDF"], "t_studio": ["PNG", "PDF"], "t_invitation": ["PNG", "PDF"]}


def _theme(pg): return pg.evaluate("document.documentElement.getAttribute('data-theme')")


def setting(S, R):
    T = "appearance: "
    # Auto follows the device, before the app has even started (no flash).
    pg = S.page("phone", "en", "dark-os")
    pg.route("**/app/dist/main.js*", lambda r: r.abort())
    pg.goto(S.base + "#home"); pg.wait_for_timeout(800)
    R.check(T + "the page is dark before the app starts on a dark device", _theme(pg) == "dark")
    pg.context.close()
    pg = S.page("phone", "zh", "dark-os"); S.open(pg, "home")
    R.check(T + "Auto follows a dark device", _theme(pg) == "dark" and pg.evaluate("localStorage.getItem('ts.theme')") is None)
    pg.click(".lang__btn"); pg.wait_for_timeout(250)
    radios = pg.query_selector_all(".lang__looks [role=radio]")
    R.check(T + "menu offers Auto / Light / Dark as a radio group", len(radios) == 3 and radios[0].get_attribute("aria-checked") == "true")
    radios[1].click(); pg.wait_for_timeout(250)
    R.check(T + "Light applies at once and is remembered", _theme(pg) == "light" and pg.evaluate("localStorage.getItem('ts.theme')") == "light")
    pg.reload(); pg.wait_for_selector(".ts-main"); pg.wait_for_timeout(600)
    R.check(T + "Light survives a reload on a dark device", _theme(pg) == "light")
    pg.click(".lang__btn"); pg.wait_for_timeout(250); pg.click(".lang__looks [role=radio] >> nth=0"); pg.wait_for_timeout(250)
    pg.emulate_media(color_scheme="light"); pg.wait_for_timeout(250)
    a = _theme(pg)
    pg.emulate_media(color_scheme="dark"); pg.wait_for_timeout(250)
    R.check(T + "Auto follows the device when it changes", a == "light" and _theme(pg) == "dark")
    pg.keyboard.press("Escape")
    meta = pg.evaluate("document.querySelector('meta[name=theme-color]').content")
    R.check(T + "browser bar colour follows the appearance", meta.upper() == "#13110C", meta)
    pg.click(".topbar__search"); pg.wait_for_selector(".ux-sheet--search"); pg.fill(".ux-search__in", "淺色"); pg.wait_for_timeout(250)
    first = pg.inner_text(".ux-opt >> nth=0")
    pg.click(".ux-opt >> nth=0"); pg.wait_for_timeout(300)
    R.check(T + "search changes the appearance directly", "淺色" in first and _theme(pg) == "light", first)
    R.check(T + "no script errors", not pg.errors, pg.errors[:3])
    pg.context.close()
    # The Color page shows the true brand values in dark mode.
    pg = S.page("desktop", "en", "dark"); S.open(pg, "color", 1200)
    shown = pg.evaluate("() => [...document.querySelectorAll('.scale-cell__v')].map(e => e.textContent.trim().toUpperCase())")
    R.check(T + "Color page shows brand values in dark mode", all(v.upper() in shown for v in BRAND.values()), [v for v in BRAND.values() if v.upper() not in shown])
    pg.context.close()


def _render_pdf(path, out):
    subprocess.run(["pdftoppm", "-r", "40", "-png", path, out], capture_output=True)
    return sorted(f for f in os.listdir(os.path.dirname(out)) if f.startswith(os.path.basename(out)))


def _pixels(path):
    from PIL import Image
    im = Image.open(path).convert("RGB")
    return im.size, hashlib.sha256(im.tobytes()).hexdigest()


def _export(S, pg, t, fmt):
    S.open(pg, "templates/%s/UT-501" % t, 1800)
    i = FORMATS[t].index(fmt)
    with pg.expect_download(timeout=240000) as dl:
        pg.click(".tmpl-setup .tmpl-main__actions .ts-btn >> nth=%d" % i)
    pg.wait_for_timeout(500)
    for x in pg.query_selector_all(".tsx-toast__x"):
        try: x.click(timeout=1000)
        except Exception: pass
    return dl.value


def exports(S, R):
    """Exports and palette files are byte- or pixel-identical in Light and Dark."""
    T = "appearance exports: "
    tmp = tempfile.mkdtemp(prefix="ts-theme-")
    pages = {th: S.page("desktop", "en", th) for th in ("light", "dark")}
    for t, fmt in PIXELS:
        got = {}
        for th, pg in pages.items():
            d = _export(S, pg, t, fmt); p = os.path.join(tmp, th + "-" + d.suggested_filename); d.save_as(p)
            if fmt == "PNG": got[th] = [_pixels(p)]
            else:
                base = os.path.join(tmp, th + "-" + t)
                got[th] = [_pixels(os.path.join(tmp, f)) for f in _render_pdf(p, base)]
        R.check(T + "%s %s identical" % (t, fmt), got["light"] == got["dark"] and len(got["light"]) > 0, (len(got["light"]), len(got["dark"])))
    # HTML export: same document in both appearances
    got = {}
    for th, pg in pages.items():
        d = _export(S, pg, "t_specsheet", "HTML"); p = os.path.join(tmp, th + "-tds.html"); d.save_as(p)
        got[th] = open(p, encoding="utf8").read()
    # (the inlined stylesheet contains the dark rules; the document itself never carries data-theme)
    R.check(T + "t_specsheet HTML identical and always light", got["light"] == got["dark"] and "data-theme" not in (re.search(r"<html\b[^>]*>", got["dark"]) or [""])[0])
    # palette files from the Asset Library
    for pid in ("palette-gpl", "palette-ase"):
        got = {}
        for th, pg in pages.items():
            S.open(pg, "downloads", 900)
            with pg.expect_download(timeout=60000) as dl:
                pg.evaluate("(id) => window.TsAssets.download(window.TsAssets.byId(id), null)", pid)
            p = os.path.join(tmp, th + "-" + dl.value.suggested_filename); dl.value.save_as(p)
            got[th] = open(p, "rb").read()
        R.check(T + pid + " identical", got["light"] == got["dark"] and len(got["dark"]) > 50)
    for pg in pages.values():
        R.check(T + "no script errors", not pg.errors, pg.errors[:3]); pg.context.close()
