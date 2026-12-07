// Loads the product catalogue (all languages) and the brochure copy into one JSON file.
// Usage: node tests/weekly/dump.js <repo> <out.json>
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = process.argv[2] || '.', out = process.argv[3] || '/tmp/ts-weekly-data.json';
const ctx = { window: {}, console }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['app/products.js', 'app/products.zh.js', 'app/products.ja.js', 'app/products.vi.js', 'app/products.ms.js', 'app/brochure-copy.js'])
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const w = ctx.window;
fs.writeFileSync(out, JSON.stringify({ en: w.TS_PRODUCTS, i18n: w.TS_PRODUCTS_I18N, copy: w.TS_BROCHURE_COPY }));
console.log('products', w.TS_PRODUCTS.length, '→', out);
