# Touchstone Design Guide

The Touchstone Paint Group brand & design-guide web app — a self-contained,
**vanilla static site** (no build step). React 18 and Babel are loaded from a
CDN and JSX is transpiled in the browser, so the site runs by simply opening
`index.html` or serving the folder over HTTP.

## What's inside

- **`index.html`** — entry point (identical to `Touchstone Design Guide.html`).
- **`Touchstone 20L Bucket Labels.html`** — standalone Vietnam bucket-label sheet
  (17 labels, editable, saved in the browser, prints each label at 16 × 10 cm
  with its colours; linked from Templates → 20 L bucket label).
- **`app/`** — the application: shell/navigation (`main.jsx`), content sections
  (`sections.jsx`), embedded studios (social, invitation, 20L bucket-label
  simulator, TDS), product data and i18n (EN · ZH-TW · JA · VI · MS).
- **`app/export-core.js`** — one export engine for every template, the same on
  desktop, Android and iOS:
  - **PDF** — each page is rendered off-screen at its design size and captured
    at print resolution (A4/label 300 ppi, business card 600 ppi), then
    downloaded as a real PDF at the exact physical size. No print dialog, so
    it works on phones and tablets.
  - **Print · vector PDF** — the system print dialog for a text-selectable PDF
    (desktop: hidden frame; touch devices: a print tab that fits the screen).
  - **PNG** at each platform's native resolution; **HTML** as one
    self-contained file (CSS and images inlined, opens offline).
  - File names follow `CLAUDE.md`; progress and errors appear as toasts.
  - **Print-ready option** for brochure, business card, label and invitation:
    3 mm bleed (edge-extended artwork), crop marks, TrimBox/BleedBox.
- **Editing** — everything typed in the template editors, the brochure, the
  business card and both studios is saved in the browser (localStorage /
  IndexedDB for uploaded photos, kept at 300 ppi) and survives language,
  template and page switches and reloads. Company details edited in the
  brochure apply to every product. "Restore defaults" uses a two-step confirm.
- **Document language** — documents can be produced in any of the five
  languages independently of the interface language.
- **Layout fidelity** — brochure image areas absorb leftover space and text
  scales down (≥ 80 %) before anything is clipped, with an on-screen warning;
  long letters continue on further letterhead pages.
- **`app/products.{zh,ja,vi,ms}.js`** + **`app/product-text.js`** — reviewed
  product translations and the single resolver every template uses.
- **`app/i18n-ui.js`** — interface labels for all five languages.
- **`app/docx-build.js`** — structured Word files (styles, headings, bullet
  lists, specification table, header with logo, footer with page numbers,
  East-Asian fonts and language tags).
- **`app/vendor/`** — pinned copies of React 18.3.1 (production build),
  html2canvas-pro 2.6.3, jsPDF 4.2.1, JSZip 3.10.2 and qrcode-generator 1.4.4
  (real business-card QR codes). No third-party CDN is needed to run the site.
- **`app/*.jsx` → `app/dist/*.js`** — JSX sources are precompiled by
  `tools/build.mjs` (no in-browser Babel); the HTML loads `app/dist`.
- **`app/asset-library.js` + `app/asset-download.js`** — the Downloads library:
  real files only (logos, palette as Adobe ASE / GIMP GPL, design tokens,
  packaging renders, GHS pictograms as ZIP) plus links to the live document
  generators. Sizes are measured from the files by `tools/build-lib.py`.
- **Images** — WebP copies are shown on the page (≈ 96 % smaller); the PNG
  originals stay in `assets/` as lossless download masters.
- **Accessibility** — WCAG 2.2 AA contrast for interface text, 12 px minimum
  label size, 44 px touch targets on touch screens, visible focus, menus that
  close on outside tap / Esc, reduced-motion support.
- **`assets/`** — design tokens (`touchstone-tokens.css`), logos, packaging
  renders, GHS pictograms, and imagery referenced by the app.
- **`CLAUDE.md`** — project file-naming conventions for template exports.

## Design system

Colours derive from the five brand Pantone values (gold `#ECB000` primary,
warm olive-black `#3E2D01`), with interpolated gold/olive scales. Typography
pairs a Georgia-family display serif with a Helvetica Neue UI sans. All tokens
live in [`assets/touchstone-tokens.css`](assets/touchstone-tokens.css).

## Build (after editing code)

Run once after changing any `app/*.jsx`, `app/*.js` or CSS file:

```bash
node tools/build.mjs          # compiles app/*.jsx → app/dist, versions URLs
python3 tools/build-lib.py .  # only when files in assets/ change
```

The *Build check* GitHub workflow fails if the committed `app/dist` or the
versioned URLs in the HTML are out of date.

Interface labels live in `tools/ui/<lang>.json`; after editing them run
`python3 tools/build-ui.py tools .` (writes `app/i18n-ui.js` and patches
`app/i18n.js`), then `node tools/build.mjs`.

## Brochure photography (AI-generated)

The 4-page product brochure fills its photo areas automatically with images
for the product's family (injection, waterproofing, flooring, sport,
specialty) and a company image for page 4. A photo dropped on a slot always
replaces the automatic one; *Remove* hides it, *Restore automatic image*
brings it back. The images are AI-generated illustrations, made once from the
brand imagery rules and served as static files, so no API key ever reaches
the browser.

**Free sources only.** The owner's rule (2026-11-29) is that the automatic
images come from free sources. The **Brochure images** workflow in GitHub
Actions (*Run workflow* with provider `auto`) therefore uses only:

1. GitHub Models, free in Actions, when it offers an image model;
2. Pollinations FLUX with the `POLLINATIONS_TOKEN` repository secret — a free
   account made at [auth.pollinations.ai](https://auth.pollinations.ai). The
   keyless tier is never used: it adds a logo watermark and caps the
   resolution. FLUX.1 [schnell] is Apache-2.0 licensed (commercial use allowed).

Paid generators (`OPENAI_API_KEY` → GPT Image, `GEMINI_API_KEY` → Nano Banana)
run only when chosen explicitly as the workflow's provider.

**Standard (owner's decisions, 2026-11-30): real jobsite close-ups.** Before
any brochure photo is written or generated, the segment's leading
manufacturers' method statements, application guides and jobsite photos are
checked, and the scene is described from them — substrate, tools, parts,
sequence and the visible result at real scale — with the sources kept in the
item's `references` in `prompts.json` (`benchmark_rule`). Each product is shown
exactly as it is applied (`depiction_rule`): an injection resin such as UT-230
through 45° mechanical packers, never as a coating; a primer such as DT-004 as
a rolled or sprayed film. The premium consumer-tech look applies to
composition and light only. A product can have its own photo set
(`"product": "UT-230"`). A shared set is shown only by the products named in
its `applies_to` (`shared_set_rule`): products that are themselves applied
the way the photos show, checked one by one against `app/products.js`. A
family name is not enough — a primer, clear sealer, additive, sealant or
lining in the same family keeps the blank photo slot until it has a correct
set of its own. Photos are made a few
at a time in the Codex / ChatGPT app on the owner's account, so the plan's
image allowance is never used up, and imported with
`python3 tools/import-brochure-images.py --source codex`, which crops each one
to its slot and enlarges small crops with Real-ESRGAN x4plus
(`tools/upscale.py`, BSD-3, CPU only) up to 2480 px wide. Family sets in the
older style are held back by the generator until rewritten. A photo the user
drops on a slot is never overwritten.

**Page 4 (company page) — one image for every brochure.** Page 4 is the same
company page in every brochure ("Global vision, local presence" and the four
offices), so it uses one exact image: the offices on a dot-matrix map of
Asia-Pacific, rendered by `python3 tools/brochure-images/company-map.py` from
the GLOBE 1-km land mask (NOAA, public domain) via `global-land-mask` (MIT),
with no text so it suits all five languages. Re-run it if an office moves
(coordinates and addresses are at the top of the script).

**With ChatGPT (free account, no API key):** copy the prompts from
[`tools/brochure-images/CHATGPT-PROMPTS.md`](tools/brochure-images/CHATGPT-PROMPTS.md)
into ChatGPT, save each image under its id (e.g. `injection-cover.png`) and
upload it to `tools/brochure-images/incoming/` on GitHub. The workflow imports
it (`tools/import-brochure-images.py`), attaches it and republishes the site. Prompts are in
`tools/brochure-images/prompts.json`; every image's prompt, model and date is
recorded in `tools/brochure-images/provenance.json`.

## Run locally

Any static file server works, e.g.:

```bash
python -m http.server 8000
# then open http://localhost:8000/
```

Opening `index.html` directly via `file://` also works.

## Deployment

Served as a static site via **GitHub Pages** from the repository root. A
`.nojekyll` file is present so Pages serves every file and folder verbatim
(no Jekyll processing).
