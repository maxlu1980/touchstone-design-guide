"""Shared harness for the interface checks: a static server for the site and
Playwright pages at the screen sizes the guide supports."""
import contextlib, http.server, os, socket, threading
from playwright.sync_api import sync_playwright

SITE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
LANGS = ["en", "zh", "ja", "vi", "ms"]
ROUTES = ["home", "logo", "color", "type", "imagery", "downloads", "guidelines"]
TEMPLATES = ["t_brochure", "t_specsheet", "t_letterhead", "t_businesscard", "t_label20", "t_studio", "t_invitation"]
_touch = dict(has_touch=True, is_mobile=True)
VIEWPORTS = {
    "phone-xs": dict(viewport={"width": 320, "height": 568}, device_scale_factor=2, **_touch),
    "phone-s": dict(viewport={"width": 360, "height": 740}, device_scale_factor=2, **_touch),
    "phone": dict(viewport={"width": 393, "height": 852}, device_scale_factor=2, **_touch),
    "phone-land": dict(viewport={"width": 852, "height": 393}, device_scale_factor=2, **_touch),
    "tablet": dict(viewport={"width": 820, "height": 1180}, device_scale_factor=1.5, **_touch),
    "tablet-land": dict(viewport={"width": 1180, "height": 820}, device_scale_factor=1.5, **_touch),
    "bp1199": dict(viewport={"width": 1199, "height": 800}, device_scale_factor=1),
    "bp1200": dict(viewport={"width": 1200, "height": 800}, device_scale_factor=1),
    "laptop": dict(viewport={"width": 1280, "height": 720}, device_scale_factor=1),
    "desktop": dict(viewport={"width": 1440, "height": 900}, device_scale_factor=1),
    "wide": dict(viewport={"width": 1920, "height": 1080}, device_scale_factor=1),
}


class Report:
    """Collects PASS / FAIL lines; `ok` is False as soon as one check fails."""
    def __init__(self): self.passed = 0; self.failed = []
    def check(self, name, cond, info=""):
        if cond: self.passed += 1
        else: self.failed.append(name); print("FAIL", name, info)
    @property
    def ok(self): return not self.failed
    def summary(self, title):
        print("%-22s %d passed, %d failed" % (title, self.passed, len(self.failed)))


@contextlib.contextmanager
def session(site=SITE):
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
    handler = lambda *a, **k: http.server.SimpleHTTPRequestHandler(*a, directory=site, **k)
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        browser = pw.chromium.launch()

        class S:
            base = "http://127.0.0.1:%d/" % port

            def page(self, vp="desktop", lang="en", theme=None):
                """theme: None = device light, "dark-os" = device dark with Auto, "dark" / "light" = chosen in the guide."""
                opts = dict(VIEWPORTS[vp])
                if theme == "dark-os": opts["color_scheme"] = "dark"
                ctx = browser.new_context(**opts)
                ctx.add_init_script("try{localStorage.setItem('ts.lang','%s')}catch(e){}" % lang)
                if theme in ("dark", "light"):
                    ctx.add_init_script("try{localStorage.setItem('ts.theme','%s')}catch(e){}" % theme)
                pg = ctx.new_page(); pg.errors = []
                pg.on("pageerror", lambda e: pg.errors.append(str(e)[:300]))
                # .image-slots.state.json exists only in the Template artifact: its 404 is expected here.
                pg.on("console", lambda m: pg.errors.append("console: " + m.text[:300]) if m.type == "error" and "404" not in m.text else None)
                return pg

            def open(self, pg, route="home", wait=900):
                pg.goto(self.base + "#" + route)
                pg.wait_for_selector(".ts-main", timeout=60000)
                pg.wait_for_timeout(wait)

        try: yield S()
        finally:
            browser.close(); srv.shutdown()
