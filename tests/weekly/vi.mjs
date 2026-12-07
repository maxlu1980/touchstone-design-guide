// Vietnamese spelling, syllable by syllable. Needs: npm install --no-save nspell dictionary-vi (run from a folder that has them).
// Usage: node tests/weekly/vi.mjs <repo>
import fs from 'node:fs';
import path from 'node:path';
import nspell from 'nspell';
import dict from 'dictionary-vi';
const sp = nspell(dict);
const root = process.argv[2];
const files = [];
for (const d of ['app', 'tools/ui', '.']) {
  for (const f of fs.readdirSync(path.join(root, d))) {
    if (/\.(js|jsx|json|html)$/.test(f) && !/\.min\.js$/.test(f)) files.push(path.join(root, d, f));
  }
}
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const hits = new Map();
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  // string literals
  const re = /(['"`])((?:\\.|(?!\1)[^\\\n])*)\1/g;
  let m;
  while ((m = re.exec(s))) {
    const t = m[2];
    if (!VI.test(t)) continue;
    for (const w of t.normalize('NFC').split(/[^A-Za-zÀ-ỹĐđ]+/)) {
      if (!w || w.length < 2) continue;
      if (/^[A-Z0-9-]+$/.test(w)) continue;          // codes, acronyms
      if (!VI.test(w) && /^[A-Za-z]+$/.test(w) && sp.correct(w.toLowerCase())) continue;
      if (sp.correct(w) || sp.correct(w.toLowerCase())) continue;
      const k = w.toLowerCase();
      if (!hits.has(k)) hits.set(k, { n: 0, ex: [] });
      const h = hits.get(k); h.n++;
      if (h.ex.length < 2) h.ex.push(path.relative(root, f) + ': ' + t.slice(Math.max(0, t.toLowerCase().indexOf(k) - 40), t.toLowerCase().indexOf(k) + 40));
    }
  }
}
const arr = [...hits.entries()].sort((a, b) => b[1].n - a[1].n);
console.log('unknown syllables:', arr.length);
for (const [k, h] of arr) console.log(h.n, k, '|', h.ex.join(' || '));
