#!/usr/bin/env python3
"""Build app/theme.css — the dark appearance of the Touchstone Design Guide.

    python3 tools/build-theme.py .            # then: node tools/build.mjs
    python3 tools/build-theme.py . --check    # exit 1 if app/theme.css is out of date

How dark mode works
- The brand tokens in assets/touchstone-tokens.css are never changed. Dark mode
  re-points the interface's colour tokens on <html data-theme="dark">: the
  neutral and olive scales are mirrored (pale tints become dark surfaces, dark
  shades become light text), the gold tints become dark gold washes and the gold
  shades used for small accent text become light golds. Gold 300-600 (Pantone
  129 C, 131 C and the steps between) keep their brand values.
- Artwork and brand specimens are "light islands": template pages (.tp), the
  export stage, logo and colour specimens, the hero photograph, the footer and
  a few other brand surfaces get every colour token back at its light value, so
  documents, exports and specimens look exactly the same in both appearances.
- The island rules have zero specificity (:where), so a component's own token
  settings and inline styles inside artwork still win, as they do today.
- Exported HTML and print documents are new documents without data-theme, so
  they are always light.

The dark values below are the only hand-chosen part; contrast of the main text
pairs is printed (WCAG 2.2: 4.5:1 for text, 3:1 for large text and UI)."""
import os, re, sys

ARGS = [a for a in sys.argv[1:] if not a.startswith("--")]
ROOT = ARGS[0] if ARGS else "."
CHECK = "--check" in sys.argv
TOKENS = os.path.join(ROOT, "assets", "touchstone-tokens.css")
STYLES = os.path.join(ROOT, "app", "styles.css")
OUT = os.path.join(ROOT, "app", "theme.css")

# Dark values for the base tokens (everything else follows through var()).
DARK = {
    "--ts-paper": "#13110C",     # page
    "--ts-white": "#1C1912",     # raised surfaces: cards, fields, panels
    "--ts-gray-50": "#18150F",   # sunk surfaces: preview desk
    "--ts-gray-100": "#221E16",
    "--ts-gray-200": "#37322A",  # hairlines and borders
    "--ts-gray-300": "#575145",  # control borders
    "--ts-gray-400": "#716B5E",
    "--ts-gray-500": "#958F82",  # least-emphasised text
    "--ts-gray-600": "#B8B2A5",  # muted text
    "--ts-gray-700": "#D2CDC2",
    "--ts-gray-800": "#E7E3DA",
    "--ts-gray-900": "#F6F3EC",
    "--ts-olive-100": "#2A2310",  # palest wash -> darkest olive wash
    "--ts-olive-200": "#3B321A",
    "--ts-olive-300": "#6E6136",
    "--ts-olive-400": "#9A8A4C",
    "--ts-olive-500": "#BBAE78",
    "--ts-olive-600": "#D5CBA2",
    "--ts-olive-700": "#EEE8D6",  # body text
    "--ts-olive-800": "#F6F1E3",  # strong text
    "--ts-olive-900": "#FFFCF3",  # headings
    "--ts-gold-100": "#2E2509",   # hover / selection wash
    "--ts-gold-200": "#3D310A",
    "--ts-gold-700": "#F2C33A",   # accent text on dark
    "--ts-gold-800": "#F5CC55",   # small accent text on dark
    "--ts-danger": "#FF8F80",
    "--ts-info": "#8CC4F2",
    "--ts-success": "#7FD08A",
    "--ts-shadow-sm": "0 1px 2px rgba(0, 0, 0, 0.5)",
    "--ts-shadow-md": "0 4px 14px rgba(0, 0, 0, 0.55)",
    "--ts-shadow-lg": "0 12px 32px rgba(0, 0, 0, 0.6)",
}

# Light islands: artwork, specimens and brand surfaces keep their light values.
ISLANDS = [
    ".ts-light", ".tp", ".tsx-stage", ".tsx-toasts",
    ".hero", ".ribbon", ".ts-foot", ".guide-contact", ".ts-skip",
    ".logo-card__hero", ".dont__hero", ".primary-card", ".scale-cell", ".mood-band",
    ".imagery-card", ".dl-thumb", ".dl-table thead",
    ".ss-pcard__glyph", ".ss-mcard__code", ".ss-dropveil", ".ss-imghover",
]
# Parts of an island that belong to the page again.
REDARK = [".hero__stats"]


def strip_comments(s):
    return re.sub(r"/\*.*?\*/", "", s, flags=re.S)


def root_decls(css):
    css = strip_comments(css)
    out = {}
    # Only top-level ":root {...}" blocks count (not those inside @media).
    pos, level = 0, 0
    buf = ""
    while pos < len(css):
        ch = css[pos]
        if ch == "{":
            sel = buf.strip()
            end = css.find("}", pos)
            inner = css[pos + 1:end]
            if level == 0 and sel == ":root" and "{" not in inner:
                for name, val in re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", inner):
                    out[name] = val.strip()
                pos = end + 1; buf = ""; continue
            if sel.startswith("@"):
                level += 1; pos += 1; buf = ""; continue
            pos = end + 1; buf = ""; continue
        if ch == "}":
            level = max(0, level - 1); pos += 1; buf = ""; continue
        buf += ch; pos += 1
    return out


def resolve(name, table, seen=()):
    val = table[name]
    def sub(m):
        ref, fallback = m.group(1), m.group(2)
        if ref in table and ref not in seen:
            return resolve(ref, table, seen + (name,))
        return (fallback or "").strip()
    for _ in range(8):
        new = re.sub(r"var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)", sub, val)
        if new == val: break
        val = new
    return val


def is_colour(v):
    return bool(re.search(r"#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|color-mix\(", v)) or v.strip().lower() in ("transparent", "white", "black")


def lum(hexv):
    h = hexv.lstrip("#")
    if len(h) == 3: h = "".join(c * 2 for c in h)
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def main():
    light = root_decls(open(TOKENS, encoding="utf8").read())
    light.update(root_decls(open(STYLES, encoding="utf8").read()))   # e.g. --ts-fg-accent
    unknown = [k for k in DARK if k not in light]
    assert not unknown, ("dark values for tokens that do not exist", unknown)
    dark = dict(light); dark.update(DARK)
    names = [n for n in light if is_colour(resolve(n, light)) or n in DARK]
    L = {n: resolve(n, light) for n in names}
    D = {n: resolve(n, dark) for n in names}
    changed = [n for n in names if L[n] != D[n]]

    def block(sel, vals, scheme):
        body = "\n".join("  %s: %s;" % (n, vals[n]) for n in changed)
        return "%s {\n  color-scheme: %s;\n%s\n}\n" % (sel, scheme, body)

    islands = ", ".join(ISLANDS)
    redark = ", ".join(REDARK)
    css = ("/* GENERATED by tools/build-theme.py from assets/touchstone-tokens.css — do not edit by hand.\n"
           "   Dark appearance: interface tokens re-pointed on <html data-theme=\"dark\">;\n"
           "   artwork and brand specimens stay light (islands). See README → Appearance. */\n\n")
    css += block('html[data-theme="dark"]', {n: D[n] if n in DARK else dark[n] for n in changed}, "dark")
    css += "\n/* Light islands: documents, exports, specimens and brand surfaces keep print values. */\n"
    css += block(':where(html[data-theme="dark"]) :where(%s)' % islands, L, "light")
    css += "\n/* Page surfaces inside an island follow the page again. */\n"
    css += block(':where(html[data-theme="dark"]) :where(%s)' % redark, D, "dark")
    css += "\n/* Printing the guide page itself is always light. */\n@media print {\n" + \
        block('  html[data-theme="dark"]', L, "light").replace("\n  ", "\n    ") + "}\n"
    if CHECK:
        current = open(OUT, encoding="utf8").read() if os.path.exists(OUT) else ""
        if current != css:
            print("app/theme.css is out of date: run python3 tools/build-theme.py ."); sys.exit(1)
        print("app/theme.css is up to date")
    else:
        open(OUT, "w", encoding="utf8").write(css)

    pairs = [("body text", "--ts-olive-700", "--ts-paper"), ("headings", "--ts-olive-900", "--ts-paper"),
             ("muted text", "--ts-gray-600", "--ts-paper"), ("muted on card", "--ts-gray-600", "--ts-white"),
             ("subtle text", "--ts-gray-500", "--ts-paper"), ("accent text", "--ts-gold-800", "--ts-paper"),
             ("accent on card", "--ts-gold-800", "--ts-white"), ("accent on wash", "--ts-gold-800", "--ts-gold-100"),
             ("gold on page", "--ts-gold-500", "--ts-paper"), ("text on wash", "--ts-olive-900", "--ts-gold-100"),
             ("control border", "--ts-gray-300", "--ts-paper"), ("danger text", "--ts-danger", "--ts-paper")]
    print("theme.css: %d tokens differ in dark mode, %d islands" % (len(changed), len(ISLANDS)))
    worst = 99
    for label, fg, bg in pairs:
        c = contrast(D[fg], D[bg]); print("  %-16s %s on %s  %.1f:1" % (label, D[fg], D[bg], c))
        if label != "control border": worst = min(worst, c)
    assert worst >= 4.5, "a text pair is below 4.5:1"


if __name__ == "__main__":
    main()
