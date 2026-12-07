"""Weekly content checks that tools/ui-check does not cover.

  python3 tests/weekly/content.py [repo]      (writes reports/weekly-content.json)

1. Every translated product (zh, ja, vi, ms) has the English entry's fields and
   list lengths, and the same numbers in every field (decimal commas allowed;
   ja/zh may spell 1-4 and 8 as words).
2. Brochure copy: same paths in every language as English, same numbers
   (product codes and standard names ignored).
3. Brochure photos: every image app/brochure-images.js lists exists, none is
   unlisted, and every product has its own cover, p2 and p3.
4. ZH-TW: characters that OpenCC s2t would change in Traditional Chinese text
   (Japanese strings without kana are listed too; read them before acting).
5. English: words pyspellchecker does not know, and British forms in the
   brochure copy where the product data uses the American form.
Prints a summary; exits 1 when 1-3 find a defect (4 and 5 are for reading).
"""
import json, os, re, subprocess, sys, collections
root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
here = os.path.dirname(os.path.abspath(__file__))
tmp = '/tmp/ts-weekly-data.json'
subprocess.run(['node', os.path.join(here, 'dump.js'), root, tmp], check=True)
d = json.load(open(tmp, encoding='utf8'))
NUM = re.compile(r'\d+(?:[.,]\d+)?')
CODE = re.compile(r'\b[A-Z]{2,3}-\d+[A-Z]*(?:-\d+)?\b|\bCS-?17\b|ASTM [A-Z]\d+|Cr\(VI\)')
WORDNUM = {'1', '2', '3', '4', '8'}
def nums(s):
    if isinstance(s, dict): s = ' '.join(str(v) for v in s.values())
    return collections.Counter(n.replace(',', '.') for n in NUM.findall(CODE.sub(' ', str(s or ''))))
def diff(a, b):
    A, B = nums(a), nums(b)
    miss = {k: v for k, v in (A - B).items() if k not in WORDNUM}
    extra = {k: v for k, v in (B - A).items() if k not in WORDNUM}
    return miss, extra
res = {'products': [], 'copy': [], 'images': [], 'zh_simplified': {}, 'en_unknown': {}}
en = {p['id']: p for p in d['en']}
for L, tab in d['i18n'].items():
    for pid, p in en.items():
        t = tab.get(pid)
        if not t: res['products'].append([L, pid, 'missing']); continue
        for k, ev in p.items():
            if k in ('id', 'family', 'color', 'textOnColor') or k not in t: continue
            tv = t[k]
            if isinstance(ev, list):
                if not isinstance(tv, list) or len(tv) != len(ev):
                    res['products'].append([L, pid, k, 'length']); continue
                for i, (a, b) in enumerate(zip(ev, tv)):
                    m, x = diff(a.get('value') if isinstance(a, dict) else a, b.get('value') if isinstance(b, dict) else b)
                    if m or x: res['products'].append([L, pid, k, i, m, x])
            else:
                m, x = diff(ev, tv)
                if m or x: res['products'].append([L, pid, k, m, x])
def walk(v, p=''):
    if isinstance(v, dict):
        for k, x in v.items(): yield from walk(x, p + '/' + str(k))
    elif isinstance(v, list):
        for i, x in enumerate(v): yield from walk(x, p + f'[{i}]')
    else: yield p, str(v)
cp = d['copy']['products']; cen = dict(walk(cp['en']))
for L in [k for k in cp if k != 'en']:
    o = dict(walk(cp[L]))
    for p in set(cen) ^ set(o): res['copy'].append([L, p, 'path'])
    for p, a in cen.items():
        if p in o:
            m, x = diff(a, o[p])
            if m or x: res['copy'].append([L, p, m, x])
t = open(os.path.join(root, 'app/brochure-images.js'), encoding='utf8').read()
paths = set(re.findall(r'assets/brochure/[A-Za-z0-9_.\-]+', t))
files = {'assets/brochure/' + f for f in os.listdir(os.path.join(root, 'assets/brochure'))}
res['images'] += [['missing', p] for p in sorted(paths - files)] + [['unlisted', p] for p in sorted(files - paths)]
for pid in en:
    k = pid.lower().replace('-', '')
    for slot in ('cover', 'p2', 'p3'):
        if not any(re.search(r'/' + re.escape(k) + '-' + slot + r'\.', p) for p in paths): res['images'].append(['no own photo', pid, slot])
try:
    from opencc import OpenCC
    cc = OpenCC('s2t'); c = collections.Counter()
    for f in ['app/products.zh.js', 'tools/brochure-copy/zh.py', 'tools/ui/zh.json', 'app/i18n.js', 'app/sections.jsx', 'app/brochure.data.js']:
        for seg in re.findall(r'[^\x00-\x7f]+', open(os.path.join(root, f), encoding='utf8').read()):
            if re.search(r'[぀-ヿ]', seg): continue
            for a, b in zip(seg, cc.convert(seg)):
                if a != b: c[a + '→' + b] += 1
    res['zh_simplified'] = dict(c.most_common())
except ImportError:
    res['zh_simplified'] = 'opencc not installed'
try:
    from spellchecker import SpellChecker
    sp = SpellChecker(); c = collections.Counter()
    for f in ['app/products.js', 'tools/brochure-copy/en.py', 'tools/ui/en.json']:
        for m in re.finditer(r'(["\'`])((?:\\.|(?!\1)[^\\\n])*)\1', open(os.path.join(root, f), encoding='utf8').read()):
            for w in re.findall(r"[A-Za-z][a-z]+", m.group(2)):
                if len(w) > 2 and w.lower() not in sp: c[w.lower()] += 1
    res['en_unknown'] = dict(c.most_common())
    pd = open(os.path.join(root, 'app/products.js'), encoding='utf8').read().lower()
    bc = open(os.path.join(root, 'tools/brochure-copy/en.py'), encoding='utf8').read().lower()
    pairs = [('colour', 'color'), ('odour', 'odor'), ('vapour', 'vapor'), ('fibre', 'fiber'), ('centre', 'center')]
    res['en_mixed'] = [[uk, us] for uk, us in pairs if uk in bc and re.search(r'\b' + us, pd)]
except ImportError:
    res['en_unknown'] = 'pyspellchecker not installed'
os.makedirs(os.path.join(root, 'reports'), exist_ok=True)
json.dump(res, open(os.path.join(root, 'reports/weekly-content.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('product number/length mismatches:', len(res['products']))
print('brochure copy mismatches:', len(res['copy']))
print('brochure image defects:', len(res['images']))
print('zh characters s2t would change:', sum(res['zh_simplified'].values()) if isinstance(res['zh_simplified'], dict) else res['zh_simplified'])
print('English unknown words (to read):', len(res['en_unknown']) if isinstance(res['en_unknown'], dict) else res['en_unknown'])
print('British/American mixed between product data and brochure copy:', res.get('en_mixed'))
for k in ('products', 'copy', 'images'):
    for x in res[k][:20]: print(' ', k, x)
sys.exit(1 if res['products'] or res['copy'] or res['images'] or res.get('en_mixed') else 0)
