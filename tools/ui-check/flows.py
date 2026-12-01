"""Interaction flows: what a person actually does — search, pick a product,
edit, export, move between tabs — on a phone, a tablet and a computer."""
import os, re, subprocess

NAME = re.compile(r"^[A-Z0-9-]+_(Digital|Offset|Inkjet|Laser|LargeFormat|Flexo|Screen|Thermal|Gravure|Label)_(EN|ZH-TW|ZH-HK|ZH-CN|VI|MS|JA|KO|Multi)_[A-Za-z]+_[A-Za-z]+_[A-Za-z0-9-]+_\d{8}\.(pdf|docx|html|png)$")
FORMATS = {"t_brochure": ["PDF", "HTML"], "t_specsheet": ["PDF", "DOCX", "HTML"], "t_letterhead": ["DOCX", "PDF"], "t_businesscard": ["PDF"],
           "t_label20": ["PDF"], "t_studio": ["PNG", "PDF"], "t_invitation": ["PNG", "PDF"]}
h = lambda pg: pg.evaluate("location.hash")


def touch(S, R, vp="phone", lang="en", theme=None):
    """Phone or tablet (below 1200 px): tab bar, sheets, Preview / Edit, Export button."""
    T = "%s %s%s: " % (vp, lang, " " + theme if theme else "")
    pg = S.page(vp, lang, theme); S.open(pg, "home")
    pg.click(".topbar__search"); pg.wait_for_selector(".ux-sheet--search"); pg.wait_for_timeout(300)
    R.check(T + "search field is focused", pg.evaluate("document.activeElement.classList.contains('ux-search__in')"))
    pg.fill(".ux-search__in", "ut230"); pg.wait_for_timeout(250)
    first = pg.eval_on_selector_all(".ux-opt", "els => els.slice(0,4).map(e => e.innerText)")
    R.check(T + "search finds UT-230 without the hyphen", any("UT-230" in x for x in first), first)
    pg.click(".ux-opt >> nth=0"); pg.wait_for_timeout(1200)
    R.check(T + "result opens the TDS for UT-230", h(pg) == "#templates" and pg.get_attribute(".tmpl-pick.is-on", "data-tmpl") == "t_specsheet" and "UT-230" in pg.inner_text(".tmpl-product"))
    R.check(T + "search closes after a choice", pg.query_selector(".ux-scrim") is None)
    pg.click(".tmpl-product"); pg.wait_for_selector(".ux-sheet--pick"); pg.wait_for_timeout(300)
    R.check(T + "picker marks the current product", pg.query_selector(".ux-opt.is-cur") is not None and "UT-230" in pg.inner_text(".ux-opt.is-cur"))
    pg.fill(".ux-sheet--pick .ux-search__in", "ep 3041"); pg.wait_for_timeout(250)
    pg.click(".ux-sheet--pick .ux-opt >> nth=0"); pg.wait_for_timeout(900)
    R.check(T + "picker changes the product and the preview", "EP-3041" in pg.inner_text(".tmpl-product") and "EP-3041" in pg.inner_text(".tmpl-canvas"))
    seg = pg.query_selector_all(".tmpl-view .ux-seg__b")
    R.check(T + "Preview / Edit switch", len(seg) == 2)
    seg[1].click(); pg.wait_for_timeout(400)
    R.check(T + "Edit shows fields and the TDS editor, not the preview", pg.is_visible(".tmpl-fields") and pg.is_visible(".tdsc-edit") and not pg.is_visible(".tmpl-canvas"))
    pg.click(".tmpl-fab"); pg.wait_for_selector(".ux-sheet--export"); pg.wait_for_timeout(300)
    acts = pg.eval_on_selector_all(".ux-action__k", "els => els.map(e => e.textContent)")
    R.check(T + "export sheet lists the formats with Print last", acts[:3] == ["PDF", "DOCX", "HTML"] and len(acts) == 4, acts)
    with pg.expect_download(timeout=120000) as dl: pg.click(".ux-action >> nth=2")
    name = dl.value.suggested_filename
    R.check(T + "export from Edit downloads a correctly named file", bool(NAME.match(name)) and name.startswith("EP-3041_"), name)
    pg.wait_for_timeout(500)
    R.check(T + "export returns to the preview and restores the button", pg.is_visible(".tmpl-canvas") and pg.inner_text(".tmpl-fab").strip() != "")
    for x in pg.query_selector_all(".tsx-toast__x"): x.click()
    pg.click('.tmpl-pick[data-tmpl="t_brochure"]'); pg.wait_for_timeout(1500)
    seg = pg.query_selector_all(".tmpl-view .ux-seg__b")
    R.check(T + "brochure Preview is the clean artwork", len(seg) == 2 and pg.is_visible(".tmpl-canvas") and not pg.is_visible(".br-edbar"))
    seg[1].click(); pg.wait_for_timeout(500)
    R.check(T + "brochure Edit adds the tools above the artwork", pg.is_visible(".br-edbar") and pg.is_visible(".br-upload-bar") and pg.is_visible(".tmpl-canvas"))
    clash = pg.evaluate("""() => { const li=[...document.querySelectorAll('.br-upload-bar__legend li')].map(e=>e.getBoundingClientRect()); let n=0; for (let i=0;i<li.length;i++) for (let j=i+1;j<li.length;j++) { const a=li[i], b=li[j]; if (a.left < b.right-1 && b.left < a.right-1 && a.top < b.bottom-1 && b.top < a.bottom-1) n++; } return n; }""")
    R.check(T + "upload legend items do not overlap", clash == 0, clash)
    seg[0].click(); pg.wait_for_timeout(300)
    pg.click(".tmpl-fab"); pg.wait_for_selector(".ux-sheet--export"); pg.wait_for_timeout(300)
    R.check(T + "brochure export offers bleed", pg.query_selector(".ux-sheet--export .tmpl-bleed") is not None)
    pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
    R.check(T + "Escape closes the sheet and unlocks scrolling", pg.query_selector(".ux-scrim") is None and pg.evaluate("!document.documentElement.classList.contains('ux-lock')"))
    # tab bar: brand memory, position memory, second tap to the top
    pg.click(".tabbar__b >> nth=1"); pg.wait_for_timeout(700)
    R.check(T + "Brand tab opens Logo", h(pg) == "#logo")
    pg.click(".subnav .ux-seg__b >> nth=1"); pg.wait_for_timeout(700)
    R.check(T + "brand sub-navigation opens Color", h(pg) == "#color")
    pg.evaluate("window.scrollTo(0, 900)"); pg.wait_for_timeout(300)
    pg.click(".tabbar__b >> nth=2"); pg.wait_for_timeout(900)
    pg.click(".tabbar__b >> nth=1"); pg.wait_for_timeout(900)
    R.check(T + "Brand tab returns to Color where it was left", h(pg) == "#color" and abs(pg.evaluate("scrollY") - 900) < 40, pg.evaluate("scrollY"))
    pg.click(".tabbar__b >> nth=1"); pg.wait_for_timeout(900)
    R.check(T + "second tap on a tab goes to the top", pg.evaluate("scrollY") < 5)
    pg.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)"); pg.wait_for_timeout(400)
    pg.click(".pager__b--next"); pg.wait_for_timeout(700)
    R.check(T + "Next goes to Typography, at the top", h(pg) == "#type" and pg.evaluate("scrollY") < 5)
    pg.click(".tabbar__b >> nth=3"); pg.wait_for_timeout(900)
    n0 = len(pg.query_selector_all(".dl-table tbody tr"))
    pg.fill(".dl-filters .ux-search__in", "monogram"); pg.wait_for_timeout(300)
    n1 = len(pg.query_selector_all(".dl-table tbody tr"))
    R.check(T + "file search narrows the library", 0 < n1 < n0, (n0, n1))
    pg.click(".tabbar__b >> nth=0"); pg.wait_for_timeout(600)
    pg.click(".quick__card >> nth=2"); pg.wait_for_timeout(1500)
    R.check(T + "Home task opens the pail label", pg.get_attribute(".tmpl-pick.is-on", "data-tmpl") == "t_label20")
    pg.click(".topbar__search"); pg.wait_for_selector(".ux-sheet--search"); pg.wait_for_timeout(200)
    pg.go_back(); pg.wait_for_timeout(600)
    R.check(T + "Back never leaves search open over another section", pg.query_selector(".ux-scrim") is None)
    R.check(T + "no script errors", not pg.errors, pg.errors[:3])
    pg.context.close()


def desktop(S, R, theme=None):
    """Computer (1200 px and wider): keyboard, top navigation, side-by-side editing."""
    T = "desktop%s: " % (" " + theme if theme else "")
    pg = S.page("desktop", "en", theme); S.open(pg, "home")
    pg.keyboard.press("Tab")
    R.check(T + "first Tab stop is the skip link", pg.evaluate("document.activeElement.className") == "ts-skip")
    pg.keyboard.press("Enter"); pg.wait_for_timeout(200)
    R.check(T + "skip link moves focus to the content", pg.evaluate("document.activeElement.id") == "ts-main")
    pg.keyboard.press("/"); pg.wait_for_selector(".ux-sheet--search"); pg.wait_for_timeout(250)
    pg.keyboard.type("label"); pg.wait_for_timeout(250)
    rows = pg.eval_on_selector_all(".ux-opt", "els => els.map(e => e.innerText)")
    R.check(T + "'/' opens search; the template outranks products that only mention the word", bool(rows) and "label" in rows[0].lower() and "UT-" not in rows[0] and "EP-" not in rows[0], rows[:3])
    a = pg.evaluate("document.querySelector('.ux-opt.is-sel').id"); pg.keyboard.press("ArrowDown"); pg.wait_for_timeout(100)
    b = pg.evaluate("document.querySelector('.ux-opt.is-sel').id")
    R.check(T + "arrow keys move the selection and announce it", a != b and pg.get_attribute(".ux-search__in", "aria-activedescendant") == b)
    pg.keyboard.press("ArrowUp"); pg.keyboard.press("Enter"); pg.wait_for_timeout(1200)
    R.check(T + "Enter runs the result", pg.query_selector(".ux-scrim") is None and pg.get_attribute(".tmpl-pick.is-on", "data-tmpl") == "t_label20")
    S.open(pg, "guidelines")
    pg.focus(".topbar__search"); pg.keyboard.press("Control+k"); pg.wait_for_selector(".ux-sheet--search"); pg.wait_for_timeout(200)
    inside = []
    for _ in range(12):
        pg.keyboard.press("Tab"); inside.append(pg.evaluate("!!document.activeElement.closest('.ux-sheet')"))
    R.check(T + "Tab stays inside the open sheet", all(inside))
    pg.keyboard.press("Escape"); pg.wait_for_timeout(250)
    R.check(T + "Ctrl+K opens, Escape closes, focus returns", pg.query_selector(".ux-scrim") is None and pg.evaluate("document.activeElement.className") == "topbar__search")
    S.open(pg, "downloads"); pg.click(".dl-filters .ux-search__in"); pg.keyboard.type("a/b"); pg.wait_for_timeout(200)
    R.check(T + "'/' inside a field types normally", pg.query_selector(".ux-scrim") is None and pg.input_value(".dl-filters .ux-search__in") == "a/b")
    S.open(pg, "templates/tds/UT-230", 1500)
    R.check(T + "deep link opens the TDS for UT-230 and is normalised", pg.get_attribute(".tmpl-pick.is-on", "data-tmpl") == "t_specsheet" and "UT-230" in pg.inner_text(".tmpl-product") and h(pg) == "#templates")
    R.check(T + "preview and editor side by side, direct export buttons", pg.is_visible(".tmpl-canvas") and pg.is_visible(".tmpl-fields") and pg.is_visible(".tdsc-edit") and pg.query_selector(".tmpl-view") is None and pg.query_selector(".tmpl-fab") is None)
    pg.evaluate("window.scrollTo(0, 900)"); pg.wait_for_timeout(400)
    r = pg.evaluate("""() => { const b=(s)=>document.querySelector(s).getBoundingClientRect(); return [b('.topbar').bottom, b('.tmpl-setup').top, b('.tmpl-setup').bottom, b('.tmpl-pane--edit').top]; }""")
    R.check(T + "setup bar sticks under the header; the editor stays below it", abs(r[1] - r[0]) < 2 and r[3] >= r[2], r)
    pg.evaluate("window.scrollTo(0, 0)")
    pg.fill(".tmpl-fields__grid input >> nth=0", "Interface check name"); pg.wait_for_timeout(500)
    R.check(T + "typing in a field updates the preview", "Interface check name" in pg.inner_text(".tmpl-canvas"))
    pg.click(".tmpl-fields__bar .ts-btn"); pg.wait_for_timeout(200); pg.click(".tmpl-fields__bar .ts-btn"); pg.wait_for_timeout(500)
    R.check(T + "Restore defaults (two taps) works", "Interface check name" not in pg.inner_text(".tmpl-canvas"))
    pg.focus(".tmpl-product"); pg.keyboard.press("Enter"); pg.wait_for_selector(".ux-sheet--pick"); pg.wait_for_timeout(250)
    pg.keyboard.type("ut 1006i"); pg.wait_for_timeout(250); pg.keyboard.press("Enter"); pg.wait_for_timeout(900)
    R.check(T + "picker works from the keyboard and returns focus", "UT-1006I" in pg.inner_text(".tmpl-product") and pg.evaluate("document.activeElement.classList.contains('tmpl-product')"))
    S.open(pg, "templates/label/UT-501", 1800)
    pg.click(".tmpl-product"); pg.wait_for_selector(".ux-sheet--pick"); pg.wait_for_timeout(250)
    parts = pg.eval_on_selector_all(".ux-opt__code", "els => els.map(e => e.textContent).filter(x => /UT-501 /.test(x))")
    R.check(T + "label picker lists Part A and Part B", parts == ["UT-501 PART A", "UT-501 PART B"], parts)
    pg.click(".ux-opt:has-text('UT-501 PART B')"); pg.wait_for_timeout(900)
    R.check(T + "choosing Part B applies", "PART B" in pg.inner_text(".tmpl-product"))
    R.check(T + "no script errors", not pg.errors, pg.errors[:3])
    pg.context.close()


def exports(S, R, vp="desktop", lang="en", out=None):
    """Every template in every format: the file arrives, is named to CLAUDE.md, and PDFs have the right page count."""
    T = "export %s %s: " % (vp, lang)
    pg = S.page(vp, lang)
    def pages(path):
        try: return int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", path], capture_output=True, text=True).stdout).group(1))
        except Exception: return None
    for t, fmts in FORMATS.items():
        S.open(pg, "templates/%s/UT-501" % t, 1800)
        wide = pg.query_selector(".tmpl-fab") is None
        for i, f in enumerate(fmts):
            seg = pg.query_selector_all(".tmpl-view .ux-seg__b")
            if seg: seg[1].click(); pg.wait_for_timeout(300)          # export from the Edit view when there is one
            with pg.expect_download(timeout=240000) as dl:
                if wide: pg.click(".tmpl-setup .tmpl-main__actions .ts-btn >> nth=%d" % i)
                else:
                    pg.click(".tmpl-fab"); pg.wait_for_selector(".ux-sheet--export"); pg.wait_for_timeout(250); pg.click(".ux-action >> nth=%d" % i)
            d = dl.value; name = d.suggested_filename; good = bool(NAME.match(name)) and name.lower().endswith("." + f.lower()); info = name
            if out:
                path = os.path.join(out, vp + "-" + name); d.save_as(path); good = good and os.path.getsize(path) > 2000
                if name.endswith(".pdf"):
                    n = pages(path); want = {"t_brochure": 4, "t_businesscard": 2}.get(t); info += " pages=%s" % n
                    good = good and (n is None or (n >= 1 and (want is None or n == want)))
            R.check(T + "%s %s" % (t, f), good, info)
            pg.wait_for_timeout(600)
            for x in pg.query_selector_all(".tsx-toast__x"):
                try: x.click(timeout=1000)
                except Exception: pass
    R.check(T + "no script errors", not pg.errors, pg.errors[:3])
    pg.context.close()
