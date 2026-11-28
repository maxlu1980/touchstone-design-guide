#!/usr/bin/env python3
"""Usage: python3 tools/build-ui.py tools .
Build app/i18n-ui.js from tools/ui/<lang>.json and apply the
"i18n_patch" dotted keys in place into app/i18n.js (replace existing value,
or insert the key into its parent block)."""
import json, re, sys, os
SP, G = sys.argv[1], sys.argv[2]
LANGS = ['en', 'zh', 'ja', 'vi', 'ms']
data = {l: json.load(open(os.path.join(SP, 'ui', l + '.json'), encoding='utf8')) for l in LANGS}

def same_shape(a, b, path=''):
    if isinstance(a, dict):
        assert isinstance(b, dict) and set(a) == set(b), ('keys differ at', path, set(a) ^ set(b))
        for k in a: same_shape(a[k], b[k], path + '.' + k)
    elif isinstance(a, list):
        assert isinstance(b, list) and len(a) == len(b), ('len differs at', path)
    else:
        assert isinstance(b, str), ('not str at', path)
for l in LANGS[1:]: same_shape(data['en'], data[l])

# ── i18n-ui.js ─────────────────────────────────────────────────────────
ui = {l: {k: v for k, v in data[l].items() if k != 'i18n_patch'} for l in LANGS}
js = '''/* Touchstone Design Guide — interface labels that were previously hard-coded
   in components (home map, type & imagery pages, footer, editors, studio
   pickers). Merged into window.TS_I18N[lang].ui with English as fallback,
   so every component reads t.ui.<key>. */
(function () {
  const UI = %s;
  const merge = (base, over) => {
    if (Array.isArray(base)) return Array.isArray(over) && over.length === base.length ? over : base;
    if (base && typeof base === "object") {
      const out = {};
      Object.keys(base).forEach((k) => { out[k] = merge(base[k], over && over[k]); });
      return out;
    }
    return over != null && over !== "" ? over : base;
  };
  Object.keys(UI).forEach((l) => {
    if (window.TS_I18N && window.TS_I18N[l]) window.TS_I18N[l].ui = merge(UI.en, UI[l]);
  });
})();
''' % json.dumps(ui, ensure_ascii=False, indent=2)
open(os.path.join(G, 'app', 'i18n-ui.js'), 'w', encoding='utf8').write(js)
print('i18n-ui.js', len(js) // 1024, 'KB')

# ── in-place patch of app/i18n.js ──────────────────────────────────────
p = os.path.join(G, 'app', 'i18n.js')
s = open(p, encoding='utf8').read()
marks = [m.start() for m in re.finditer(r'\n  (en|zh|ja|vi|ms): \{\n', s)]
assert len(marks) == 5
bounds = marks + [len(s)]
order = [s[m + 3:m + 5] for m in marks]
segs = {order[i]: s[bounds[i]:bounds[i + 1]] for i in range(5)}

def block_span(seg, path_parts, indent):
    """Return (start,end) of the body of nested object path inside seg."""
    start, end = 0, len(seg)
    for depth, key in enumerate(path_parts):
        ind = ' ' * (indent + 2 * depth)
        m = re.compile(r'\n' + ind + re.escape(key) + r': \{').search(seg, start, end)
        if not m:
            return None
        # find matching closing brace
        i = m.end(); lvl = 1; inq = None
        while i < end:
            c = seg[i]
            if inq:
                if c == '\\': i += 2; continue
                if c == inq: inq = None
            elif c in '"\'`': inq = c
            elif c == '{': lvl += 1
            elif c == '}':
                lvl -= 1
                if lvl == 0: break
            i += 1
        start, end = m.end(), i
    return start, end

applied = {l: 0 for l in LANGS}
for l in LANGS:
    seg = segs[l]
    for dotted, val in data[l]['i18n_patch'].items():
        parts = dotted.split('.')
        parent, key = parts[:-1], parts[-1]
        span = block_span(seg, parent, 4) if parent else (0, len(seg))
        assert span, (l, dotted, 'parent not found')
        a, b = span
        body = seg[a:b]
        lit = json.dumps(val, ensure_ascii=False)
        rx = re.compile(r'(?<![A-Za-z0-9_])' + re.escape(key) + r': "(?:[^"\\]|\\.)*"')
        if rx.search(body):
            body = rx.sub(lambda m: key + ': ' + lit, body, count=1)
        else:
            ind = ' ' * (4 + 2 * len(parent))
            body = '\n' + ind + key + ': ' + lit + ',' + body
        seg = seg[:a] + body + seg[b:]
        applied[l] += 1
    segs[l] = seg
s = s[:marks[0]] + ''.join(segs[o] for o in order)
open(p, 'w', encoding='utf8').write(s)
print('i18n.js patched', applied)
