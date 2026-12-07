# Weekly check — harness

This branch (`weekly-check`) holds the weekly inspection's own tests and its
log. It is never merged into `main`. Before each weekly run, merge
`origin/main` into it.

## Order of a weekly run

1. Build check on `main`: `node tools/build.mjs`, then
   `git diff --exit-code -- app/dist index.html "Touchstone Design Guide.html" "Touchstone 20L Bucket Labels.html"`;
   `python3 tools/build-lib.py .` leaves no diff;
   `python3 tools/build-theme.py . --check` reports `app/theme.css is up to date`.
2. Interface check (the release gate, on `main`):
   `AXE_DIR=<folder with node_modules/axe-core> python3 tools/ui-check/check.py --exports`
   (about 30 min on 2 CPUs; run it in the background). Record the totals per part.
3. Content: `python3 tests/weekly/content.py .` (needs Node, and
   `pip install --break-system-packages opencc-python-reimplemented pyspellchecker`).
   It writes `reports/weekly-content.json` and exits 1 when numbers, list
   lengths or brochure-copy paths differ between languages, a brochure photo
   is missing or unlisted, a product lacks its own cover/p2/p3 photo, or the
   brochure copy uses a British form where the product data is American.
   The Traditional-Chinese and English word lists are for reading: Taiwan
   variants (台, 群, 霉, 岩, 干擾) and Japanese kanji are expected there.
4. Vietnamese: `node tests/weekly/vi.mjs .` (nspell + dictionary-vi) over every string with Vietnamese
   letters; loanwords, units and accepted variants (hóa/hoá, tùy, xóa) are
   expected.
5. Template artifact drift: `list_files` on the artifact and compare the sha256
   of every `project/<path>` with `main` (skip `uploads/`,
   `.image-slots.state.json`, `compat.json`, `.py`, `index.html`).

## Log

`reports/weekly.md` — one row per run: date, main commit, artifact version,
interface-check totals, content findings.
