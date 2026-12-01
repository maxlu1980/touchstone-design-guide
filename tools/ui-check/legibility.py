"""Invitation legibility: text over the event photo must stay readable.

For every distinct default photo (one event per image), every format and one
market per palette, the Invitation Studio preview is rendered twice — as is,
and with the text made transparent (its glow kept) — and each text line is
compared with the background behind it. The background value is the 90th
percentile of the luminance in the line's box (the 10th for dark text), i.e.
the bright parts of the photo, not the average. Targets are WCAG 2.2 1.4.3:
4.5:1 for all text, 3:1 for the headline (large text)."""
import io
from PIL import Image
import numpy as np

SEL = [".iv-l__eyebrow", ".iv-l__host", ".iv-l__h", ".iv-l__tag", ".iv-det__l", ".iv-det__v", ".iv-l__rsvp"]
HIDE = ".ss-stage__board .iv-l :is(%s){color:transparent!important}" % ",".join(SEL)


def _lum(a):
    a = np.asarray(a, dtype=float) / 255.0
    a = np.where(a <= 0.03928, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    return 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]


def _rgb(css):
    return [float(x) for x in css[css.index("(") + 1:css.index(")")].split(",")[:3]]


def run(S, R, quick=False):
    pg = S.page("desktop", "en")
    pg.goto(S.base + "#templates/invitation")
    pg.wait_for_selector(".is-event"); pg.wait_for_timeout(800)
    events = pg.evaluate("window.IS_EVENTS.map(e => e.id)")
    formats = pg.evaluate("window.IS_FORMATS.map(f => f.id)")
    markets = pg.evaluate("window.IS_MARKETS.map(m => [m.id, m.palette])")
    photos = pg.evaluate("window.TS_INVITATION_IMAGES || {}")
    # one event per distinct default image (events without a photo share the hero)
    seen, evs = set(), []
    for e in events:
        src = photos.get(e, "hero")
        if src not in seen: seen.add(src); evs.append(e)
    pals, mks = set(), []
    for m, p in markets:
        if p not in pals: pals.add(p); mks.append(m)
    fms = ["card_a5p", "square"] if quick else formats
    if quick: mks = [m for m in mks if dict(markets)[m] in ("olive", "warm", "paper")]
    mids = [m for m, _ in markets]
    worst = 99.0
    for ev in evs:
        pg.locator(".is-event").nth(events.index(ev)).click()
        for f in fms:
            pg.locator(".ss-pcard").nth(formats.index(f)).click()
            for m in mks:
                pg.locator(".ss-mcard").nth(mids.index(m)).click()
                pg.mouse.move(2, 2); pg.wait_for_timeout(250)
                root = pg.locator(".ss-stage__board .iv-l").first
                boxes = pg.evaluate("""(sel) => {
                  const r = document.querySelector('.ss-stage__board .iv-l').getBoundingClientRect(), out = [];
                  for (const s of sel) for (const e of document.querySelectorAll('.ss-stage__board .iv-l ' + s)) {
                    const b = e.getBoundingClientRect(); if (!b.width || !e.textContent.trim()) continue;
                    out.push({sel: s, text: e.textContent.trim().slice(0, 20), x: (b.left - r.left) / r.width, y: (b.top - r.top) / r.height,
                              w: b.width / r.width, h: b.height / r.height, color: getComputedStyle(e).color});
                  } return out; }""", SEL)
                tag = pg.add_style_tag(content=HIDE); pg.wait_for_timeout(100)
                bg = np.asarray(Image.open(io.BytesIO(root.screenshot())).convert("RGB"))
                tag.evaluate("t => t.remove()")
                L = _lum(bg); H, W = L.shape
                for b in boxes:
                    reg = L[int(b["y"] * H):int((b["y"] + b["h"]) * H) + 1, int(b["x"] * W):int((b["x"] + b["w"]) * W) + 1]
                    if not reg.size: continue
                    lt = float(_lum(np.array([_rgb(b["color"])])[0]))
                    lb = float(np.percentile(reg, 90 if lt > np.median(reg) else 10))
                    cr = (max(lt, lb) + 0.05) / (min(lt, lb) + 0.05)
                    need = 3.0 if b["sel"] == ".iv-l__h" else 4.5
                    worst = min(worst, cr / need)
                    R.check("legibility %s %s %s %s %r" % (ev, f, m, b["sel"], b["text"]), cr >= need, "%.2f:1 < %.1f:1" % (cr, need))
    pg.context.close()
    print("  invitation legibility: %d photo(s), %d format(s), %d palette(s); tightest margin %.2f× the target"
          % (len(evs), len(fms), len(mks), worst))
