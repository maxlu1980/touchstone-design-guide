"""Layout matrix: every section and every template at every screen size in
every interface language. Fails on real horizontal overflow (measured against
the device width, because a phone silently widens its layout viewport), on a
navigation bar that wraps or collides, and on a clipped tab label."""
from harness import LANGS, ROUTES, TEMPLATES, VIEWPORTS

OVER = """(w) => { const out=[]; for (const e of document.querySelectorAll('body *')) { const r=e.getBoundingClientRect(); if (r.width>0 && r.height>0 && r.right > w + 1) {
  let clipped=false; for (let p=e.parentElement; p && p!==document.body; p=p.parentElement) { if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) { clipped=true; break; } }
  if (!clipped && !e.closest('.tsx-stage')) out.push(e.tagName.toLowerCase()+'.'+String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).split(' ').slice(0,2).join('.')+'@'+Math.round(r.right)); } }
  return { sw: document.documentElement.scrollWidth, bad: out.slice(0,5) }; }"""
SHELL = """() => { const q=(s)=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed');
  const nav=q('.topbar__navlink'); const rows=new Set(nav.map(e=>Math.round(e.getBoundingClientRect().top))).size;
  const tb=document.querySelector('.topbar'); const tools=document.querySelector('.topbar__tools').getBoundingClientRect(); const last=nav.length?nav[nav.length-1].getBoundingClientRect():null;
  const seg=q('.subnav .ux-seg');
  return { navRows: rows, navClash: last ? last.right > tools.left - 4 : false, topbarOver: tb.scrollWidth > tb.clientWidth + 1,
    tabsCut: q('.tabbar__l').filter(e=>e.scrollWidth>e.clientWidth+0.5).map(e=>e.textContent), segScroll: seg.length ? seg[0].scrollWidth - seg[0].clientWidth : 0 }; }"""


def run(S, R, viewports=None, langs=None):
    for vp in viewports or list(VIEWPORTS):
        w = VIEWPORTS[vp]["viewport"]["width"]
        for lang in langs or LANGS:
            pg = S.page(vp, lang); tag = "%s %s " % (vp, lang)
            for r in ROUTES:
                S.open(pg, r, 450)
                m = pg.evaluate(OVER, w); R.check(tag + r + ": no horizontal overflow", m["sw"] <= w and not m["bad"], m)
                sh = pg.evaluate(SHELL)
                R.check(tag + r + ": navigation fits", sh["navRows"] <= 1 and not sh["navClash"] and not sh["topbarOver"] and not sh["tabsCut"] and sh["segScroll"] <= 0, sh)
            for t in TEMPLATES:
                S.open(pg, "templates/" + t, 900)
                R.check(tag + t + ": deep link selects the template", pg.get_attribute(".tmpl-pick.is-on", "data-tmpl") == t)
                m = pg.evaluate(OVER, w); R.check(tag + t + ": no horizontal overflow", m["sw"] <= w and not m["bad"], m)
                seg = pg.query_selector_all(".tmpl-view .ux-seg__b")
                if seg:
                    seg[1].click(); pg.wait_for_timeout(350)
                    m = pg.evaluate(OVER, w); R.check(tag + t + ": no overflow in the Edit view", m["sw"] <= w and not m["bad"], m)
            R.check(tag + "no script errors", not pg.errors, pg.errors[:3])
            pg.context.close()
