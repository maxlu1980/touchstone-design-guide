"""Accessibility: axe-core (WCAG 2.2 A/AA + best practice) on every section,
every template and the open sheets. Artwork (print pages, studio canvases)
keeps its brand values for print fidelity and is excluded, as in milestone M4.
Skipped with a notice when axe-core is not installed
(npm install --no-save axe-core, from the repository root or this folder)."""
import os

RUN = """async (exclude) => { const r = await axe.run({ exclude: exclude.map(s => [s]) }, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'] } });
  return r.violations.map(v => v.id + ' ×' + v.nodes.length + ' ' + v.nodes.slice(0,2).map(n => n.target.join(' ')).join(' | ')); }"""
EXCLUDE = [".tp", ".ss-stage", ".is-stage", ".tsx-stage", ".bl-sim", ".tdsc-page", ".br-page"]
PAGES = ["home", "logo", "color", "type", "imagery", "templates/tds/UT-230", "templates/brochure", "templates/label", "templates/card", "templates/letterhead", "templates/social", "templates/invitation", "downloads", "guidelines"]


def find_axe():
    here = os.path.dirname(os.path.abspath(__file__))
    for base in (here, os.path.join(here, "..", ".."), os.getcwd(), os.environ.get("AXE_DIR", "")):
        p = os.path.join(base, "node_modules", "axe-core", "axe.min.js")
        if base and os.path.exists(p): return p
    return None


def run(S, R, viewports=("phone", "tablet", "desktop"), theme=None):
    path = find_axe()
    if not path:
        print("a11y: axe-core not installed — skipped (npm install --no-save axe-core)"); return False
    axe = open(path, encoding="utf8").read()
    def scan(pg, label):
        pg.evaluate(axe); v = pg.evaluate(RUN, EXCLUDE)
        R.check("a11y " + (theme + " " if theme else "") + label, not v, v)
    for vp in viewports:
        pg = S.page(vp, "en", theme)
        for r in PAGES:
            S.open(pg, r, 900); scan(pg, vp + " " + r)
        S.open(pg, "home", 600)
        pg.click(".topbar__search"); pg.wait_for_selector(".ux-sheet--search"); pg.wait_for_timeout(300); scan(pg, vp + " search")
        pg.fill(".ux-search__in", "ut"); pg.wait_for_timeout(200); scan(pg, vp + " search results"); pg.keyboard.press("Escape")
        S.open(pg, "templates/tds/UT-230", 900)
        pg.click(".tmpl-product"); pg.wait_for_selector(".ux-sheet--pick"); pg.wait_for_timeout(300); scan(pg, vp + " product picker")
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
        if pg.query_selector(".tmpl-fab"):
            pg.click(".tmpl-fab"); pg.wait_for_selector(".ux-sheet--export"); pg.wait_for_timeout(300); scan(pg, vp + " export sheet"); pg.keyboard.press("Escape")
            pg.query_selector_all(".tmpl-view .ux-seg__b")[1].click(); pg.wait_for_timeout(300); scan(pg, vp + " TDS edit view")
        pg.context.close()
    return True
