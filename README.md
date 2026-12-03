# Touchstone Design Guide

The Touchstone Paint Group brand & design-guide web app — a self-contained
**static site**. React 18 and every other library are pinned copies in
`app/vendor/`, and the JSX sources are precompiled by `tools/build.mjs`, so the
site runs by serving the folder over HTTP with no CDN and no server code.

## What's inside

- **`index.html`** — entry point (identical to `Touchstone Design Guide.html`).
- **`Touchstone 20L Bucket Labels.html`** — standalone Vietnam bucket-label sheet
  (17 labels, editable, saved in the browser, prints each label at 16 × 10 cm
  with its colours; linked from Templates → 20 L bucket label).
- **`app/`** — the application: shell/navigation (`main.jsx`), content sections
  (`sections.jsx`), embedded studios (social, invitation, 20L bucket-label
  simulator, TDS), product data and i18n (EN · ZH-TW · JA · VI · MS).
- **`app/ux.jsx`** — the interaction layer every section shares (`window.TsUX`,
  `window.TsNav`): universal search, the sheet (bottom sheet on phones, dialog
  on larger screens), the searchable product picker, the segmented control,
  icons, and "intents" that open a template for a product. See
  [Interface principles](#interface-principles).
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
  label size, 44 px touch targets on touch screens, visible focus, a skip
  link, labelled fields and landmarks, sheets that trap focus and close on
  outside tap / Esc / the Android back gesture, reduced-motion support.
  `tools/ui-check` runs axe-core on every section, template and sheet.
- **`assets/`** — design tokens (`touchstone-tokens.css`), logos, packaging
  renders, GHS pictograms, and imagery referenced by the app.
- **`CLAUDE.md`** — project file-naming conventions for template exports.

## Design system

Colours derive from the five brand Pantone values (gold `#ECB000` primary,
warm olive-black `#3E2D01`), with interpolated gold/olive scales. Typography
pairs a Georgia-family display serif with a Helvetica Neue UI sans. All tokens
live in [`assets/touchstone-tokens.css`](assets/touchstone-tokens.css).

## Interface principles

The interface was rebuilt in December 2026 (milestone M5) around the published
design principles of three companies, applied with Touchstone's own brand
tokens (square corners, the five Pantone colours, Georgia + Helvetica Neue):

| Source | Principle | How the guide applies it |
| --- | --- | --- |
| [Apple — Human Interface Guidelines, Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) | Consistency: once an element has a behaviour, use it everywhere | One sheet, one search field, one picker and one segmented control (`app/ux.jsx`) for every choice in the app |
| | Hierarchy; content before chrome | Compact header, no ribbon on small screens, the working pages start with their controls; one title per page |
| | Every input method, every platform | Keyboard (`/`, Ctrl/⌘ K, arrows, Esc, skip link), touch (44–48 px targets, 16 px field text so iOS never zooms), pointer; 320 px phones to 1920 px desktops |
| [Samsung — One UI design principles](https://developer.samsung.com/one-ui/overview.html) and [basic layout](https://developer.samsung.com/one-ui/layout/basic.html) | Focus on the task at hand; short journeys | Home "Start here" tasks; search results that open the document itself; deep links |
| | Interact naturally: viewing area above, interaction area below, controls within reach | Tab bar and the Export button at the bottom on phones and tablets; sheets rise from the bottom on phones |
| | Make things responsive | Preview \| Edit on small screens, preview and editor side by side from 1280 px |
| | Be visibly comfortable (dark mode to reduce eye fatigue and glare) | Dark appearance for the whole interface; documents stay as printed |
| [Tesla — Owner's Manual, Touchscreen](https://www.tesla.com/ownersmanual/model3/en_sg/GUID-518C51C1-E9AC-4A68-AE12-07F4FF8C881E.html) | Search for any setting and act directly from the result; persistent bottom bar for the most-used destinations | Universal search finds products, templates, sections, files, languages and the appearance, and runs the result (opens the TDS for a product, downloads a file, switches language or appearance) |
| | Display › Appearance: Dark, Light or Auto | The same three choices, grouped with the language in one "Display & language" menu |

**Navigation.** Below 1200 px a five-tab bar (Home · Brand · Templates · Assets ·
Rules) replaces the top navigation. The four brand chapters share the Brand
tab, with a segmented control under the header and Back / Next at the end of
each chapter. A tab returns to where it was left; tapping the active tab
scrolls to the top.

**Templates** follow one order on every screen: what to make (template chips) →
for which product, in which language (setup bar) → look and edit → export.
The setup bar is sticky on wide screens and carries the export buttons; on
phones and tablets a fixed Export button opens a sheet that explains each
format. Templates edited in place (brochure, business card) show their tools
in the Edit view on small screens.

**Search and deep links.** `#templates/<template>/<product>` opens a document
directly, e.g. `#templates/tds/UT-230`, `#templates/brochure/EP-3041`,
`#templates/label/UT-501` (`tds`, `brochure`, `letterhead`, `card`, `label`,
`social`, `invitation`). Search matching ignores case, accents and hyphens
(`ut230` finds UT-230); a query may name a document and a product together
(`label ut501`).

**Appearance (dark mode).** The header's display button (moon / sun / half
circle and the language code) opens "Display & language": Appearance Auto ·
Light · Dark, then the interface language. Auto follows the device and is the
default; a choice is remembered (`ts.theme`). Search finds it too ("dark",
「深色」). A script in `<head>` applies it before the first paint, so there is
no flash of the wrong appearance.

- `tools/build-theme.py` generates `app/theme.css` from
  `assets/touchstone-tokens.css` (the brand tokens themselves never change):
  on `<html data-theme="dark">` the neutral and olive scales are mirrored, the
  gold tints become dark gold washes and the small gold accent text becomes a
  light gold; Gold 300–600 keep their Pantone values. It prints the contrast of
  the main text pairs (all ≥ 5.9:1) and refuses a palette below 4.5:1.
- **Light islands** keep every token at its light value: template pages
  (`.tp`), the export stage, logo and colour specimens, the hero photograph,
  the footer and a few brand surfaces. Documents, exports, palette files and
  the Color page's values are therefore identical in both appearances;
  `tools/ui-check` proves it by exporting in Light and in Dark and comparing
  the pixels (PNG, rendered PDF pages) and the bytes (HTML, ASE, GPL).
- A new artwork container must be added to `ISLANDS` in
  `tools/build-theme.py`; a fill whose text must not flip (gold buttons,
  selected states) gets a rule in the "M6 · Dark appearance" block of
  `app/styles.css`. Then run `python3 tools/build-theme.py .`.
- On a dark header the monogram is shown in the brand's white version for dark
  backgrounds (Logo & Marks, 03). Exported and printed files are new documents
  without `data-theme`, so they are always light.

**Rules for future changes**

- A new choice, search or confirmation uses the `TsUX` components; do not add
  another dropdown, modal or menu pattern.
- Sticky bars read `--ts-top` and `--ts-setup` (measured at run time); do not
  hard-code header heights.
- Nothing may widen the page: `tools/ui-check` measures against the device
  width at 320, 360 and 393 px in all five languages.
- Interface copy must describe what the guide really offers (formats, files).
- New interface strings go in `tools/ui/<lang>.json` under `ux`, in all five
  languages, with the same keys.

## Interface check

```bash
pip install playwright && playwright install chromium   # once
npm install --no-save axe-core                          # once, for accessibility
node tools/build.mjs
python3 tools/ui-check/check.py            # layout, flows, appearance, legibility, accessibility
python3 tools/ui-check/check.py --quick    # three sizes, two languages
python3 tools/ui-check/check.py --exports  # also every template × every format
```

- **Layout** — every section and template at eleven screen sizes (320 px to
  1920 px, portrait and landscape) in five languages: no horizontal overflow,
  navigation on one line, no clipped tab label.
- **Appearance** — Auto follows the device (before the app starts, and when
  the device changes), Light / Dark apply at once and survive a reload, search
  changes it, the Color page shows brand values; with `--exports`, every kind
  of export and both palette files are identical in Light and Dark.
- **Flows** — search, product picker, Preview / Edit, export from the Edit
  view, tab memory, keyboard-only operation, deep links, on phone, tablet and
  desktop.
- **Accessibility** — axe-core, WCAG 2.2 A/AA and best practice, in Light and
  in Dark, including the open sheets (artwork is excluded: it keeps print
  values).
- **Invitation legibility** — axe cannot see text over a photo, so every
  line of an invitation is compared with the photo behind it (its bright
  parts: the 90th percentile of the luminance in the line's box), for every
  distinct default photo, every format and one market per palette: 4.5:1,
  3:1 for the headline (WCAG 2.2 1.4.3). New event photos are included
  automatically.
- **Exports** — each file arrives, is named to `CLAUDE.md`, and PDFs have the
  expected page count.

## Build (after editing code)

Run once after changing any `app/*.jsx`, `app/*.js` or CSS file:

```bash
node tools/build.mjs            # compiles app/*.jsx → app/dist, versions URLs
python3 tools/build-lib.py .    # only when files in assets/ change
python3 tools/build-theme.py .  # only when the tokens or the dark palette change
```

The *Build check* GitHub workflow fails if the committed `app/dist`, the
versioned URLs in the HTML or `app/theme.css` are out of date.

Interface labels live in `tools/ui/<lang>.json`; after editing them run
`python3 tools/build-ui.py tools .` (writes `app/i18n-ui.js` and patches
`app/i18n.js`), then `node tools/build.mjs`.

## Brochure copy for decision makers

The brochure's words are written for the people who choose the product —
owners, specifiers and consultants, contractors — and are kept neutral
(owner's decision, 2026-12-02): describe what the product does, never
oversell it.

- **Page 2** — a neutral description (the brochure's own `lede` where the
  data-sheet description reads as promotional; the data sheet itself is not
  changed), then three advantages per product, each a short title and one
  sentence that quotes the product's own data-sheet figure where there is one
  (e.g. elongation ≥ 300 % (ASTM D412)).
- **Page 3** — *Value for owners and specifiers*: two or three sentences on
  what the product means for the asset and the project (service life,
  programme, maintenance, compliance), beside *Key data*: rows taken directly
  from the product's specs in `app/products.<lang>.js`, so the figures always
  match the data sheet. A brochure that also carries a comparison table on
  page 3 (UT-230) shows the value statement on page 2 instead.
- **Rules:** every figure comes from the technical data sheet; no
  superlatives ("ultimate", "extreme"), no claims the data sheet does not
  support, caveats where results depend on the site (heat reflection, slip
  resistance, potable-water approval); competitors are never named.
- **Where it lives:** `tools/brochure-copy/<lang>.py` (en, zh — Traditional
  Chinese for Taiwan, ja, vi, ms) and `KEYS` in `build_copy.py`; run
  `python3 tools/brochure-copy/build_copy.py` to rebuild `app/brochure-copy.js`,
  then `node tools/build.mjs`. Every field stays editable in the brochure's
  *Edit* mode.
- **Area of use:** the words never suggest a use the product is not made for.
  UT-100 and UT-100F are for interior or covered areas under tiles, screed or
  a finish, never for surfaces exposed to sun and rain (owner, 2026-12-02);
  their data sheets in all five languages say so, and `SPINE` in each
  `<lang>.py` puts their own area of use on the cover subtitle and page spine.
  The family line used by other products describes the range, not an
  application ("Waterproofing and surface protection systems", "Reliable
  waterproofing, matched to each application"), so no brochure suggests a use
  its product does not have.

## Brochure photography (AI-generated)

The 4-page product brochure fills its photo areas automatically with the
product's own photos (see the standard below) and a company image for
page 4. A photo dropped on a slot always
replaces the automatic one; *Remove* hides it, *Restore automatic image*
brings it back. The images are AI-generated illustrations, made once from the
brand imagery rules and served as static files, so no API key ever reaches
the browser.

**Free sources only.** The owner's rule (2026-11-29) is that the automatic
images come from free sources. The **Brochure images** workflow in GitHub
Actions imports photos uploaded to `tools/brochure-images/incoming/`; product
sets are made by hand (below), so it generates an image only when an item is
named with *Only*, and then (provider `auto`) uses only:

1. GitHub Models, free in Actions, when it offers an image model;
2. Pollinations FLUX with the `POLLINATIONS_TOKEN` repository secret — a free
   account made at [auth.pollinations.ai](https://auth.pollinations.ai). The
   keyless tier is never used: it adds a logo watermark and caps the
   resolution. FLUX.1 [schnell] is Apache-2.0 licensed (commercial use allowed).

Paid generators (`OPENAI_API_KEY` → GPT Image, `GEMINI_API_KEY` → Nano Banana)
run only when chosen explicitly as the workflow's provider.

**Standard (owner's decisions, 2026-11-30 and 2026-12-01): one product, one
set, with the applicator at work.**

- **Own set per product** (`product_set_rule`): each product has its own three
  photos, written from its data sheet in `app/products.js` (description,
  applications, preparation and application steps, PPE notes). No photo is
  shown by two products, not even in the same family; the earlier family sets
  (`waterproof-*`, `flooring-*`) are retired. `tools/gen-brochure-images.py`
  refuses to write a manifest in which one image serves two products. Since
  2026-12-03 all 36 products have their own set; a product added later keeps
  the blank photo slots until it has one.
- **Applicator at work** (`applicator_rule`, style `applicator`): every photo
  shows a trained applicator doing one real step of the method with the tools
  the data sheet names, in the PPE it asks for (sleeves down over the gloves
  with no bare skin; a respirator for solvent or isocyanate products), anonymous (face out of frame, turned away or covered
  by PPE), at the kind of jobsite listed under the product's applications.
- **Three steps per set** (`scene_rule`): cover = the product going on;
  page 2 = preparation or mixing (e.g. mixing Parts A and B and loading the
  pump, stirring a primer); page 3 = a further step or detail (installing
  packers, brushing an upstand, a second coat).
- **Single-component products** (`single_component_rule`, owner, 2026-12-02):
  there is nothing to mix, so page 2 shows no mixing step. It is a
  photorealistic concept photo (style `concept`) of what the product means for
  the customer in real life — the finished room or building in everyday use
  (a dry car park in the rainy season, a hotel bathroom ready for the next
  guest) — real, believable and customer-oriented, never a glow, cut-away or
  diagram. Each product gets its own scene.
- **Area of use:** every scene stays inside the product's applications. UT-100
  and UT-100F are shown only indoors, under tiles or a finish — never on a
  roof or any surface exposed to the weather (owner, 2026-12-02).
- **Spray-applied polyurea** (UT-511; owner, 2026-12-02): the equipment is
  checked against the leading plural-component equipment maker's manuals and
  SSPC-PA 14 so every detail is right — a heated proportioner in a spray rig,
  feed pumps in the drums with an agitator in the resin drum and a desiccant
  dryer on the isocyanate drum, heated A and B hoses with the fluid
  temperature sensor and a short heated whip, and an impingement-mix gun (air-,
  mechanical- or liquid-purge) held square to the surface, passes
  cross-hatched; thickness checked after spraying (ASTM D6132). The equipment
  is always generic and unbranded: no maker's name, logo, colour scheme or
  product design is reproduced.
- **Data sheet and benchmark first** (`benchmark_rule`): the scene is checked
  against the segment leaders' method statements and application guides; the
  sources are kept in each item's `references`, the data-sheet steps shown in
  `tds`. Products are shown exactly as they are applied (`depiction_rule`):
  an injection resin such as UT-230 through mechanical packers, never as a
  coating; a primer such as DT-004 as a thin rolled film, the applicator
  working backwards so he never steps on wet primer.
- **Made a few at a time** in the Codex / ChatGPT app on the owner's account,
  so the plan's image allowance is never used up, and imported with
  `python3 tools/import-brochure-images.py --source codex`, which crops each
  one to its slot, enlarges it with Real-ESRGAN x4plus (`tools/upscale.py`,
  BSD-3, CPU only) up to 2480 px wide, and records the exact prompt,
  references and data-sheet steps in `provenance.json`.
  [`tools/brochure-images/CHATGPT-PROMPTS.md`](tools/brochure-images/CHATGPT-PROMPTS.md)
  is written from `prompts.json` and lists every prompt and which products
  have their set. A photo the user drops on a slot is never overwritten.

**Page 4 (company page) — one image for every brochure.** Page 4 is the same
company page in every brochure ("Global vision, local presence" and the four
offices), so it uses one exact image: the offices on a dot-matrix map of
Asia-Pacific, rendered by `python3 tools/brochure-images/company-map.py` from
the GLOBE 1-km land mask (NOAA, public domain) via `global-land-mask` (MIT),
with no text so it suits all five languages. Re-run it if an office moves
(coordinates and addresses are at the top of the script).

## Invitation photography (AI-generated)

The Invitation Studio (Templates → Invitation) shows a photo for the chosen
event by default: opening ceremony, product launch, distributor summit,
exhibition booth, training workshop, anniversary or partner dinner. An event
without its own photo yet uses the Touchstone hero. A photo the user uploads
always wins and stays when the event changes; *Remove* shows none and
*Reset to default* brings the event's photo back.

The photos follow the same rules as the brochure photos (owner's decision,
2026-12-01), written in `tools/invitation-images/prompts.json`:

- **Benchmark first** (`benchmark_rule`): before a prompt is written, the
  leading construction-chemicals companies' own coverage of that kind of
  event in Asia is checked (plant openings, launches, customer days, trade-fair
  stands, applicator training, anniversary and appreciation dinners), plus
  local custom such as the Taiwanese ribbon with silk flower balls. The
  sources are kept in each item's `references`.
- **Real, not imagined** (`depiction_rule`): the event as it really takes
  place in Taiwan and Southeast Asia; products are plain unlabeled containers
  or real material exhibits such as coated concrete samples; people are
  anonymous (from behind, hands, or out of focus). No text, logos or signage
  anywhere.
- **Made for the layout** (`layout_rule`): portrait 2:3, the subject in the
  middle third, the upper and lower thirds calm and dark, because the photo
  sits under the invitation text in every format (A5, square, story) and in
  the image panel of the A6 card and the e-mail banner.
- **A few at a time** in the Codex / ChatGPT app on the owner's account, so
  the plan's image allowance is never used up. Save each image under its id
  (e.g. `invite-opening.png`) in `tools/invitation-images/incoming/` and run
  `python3 tools/import-invitation-images.py --source codex`. It crops to 2:3,
  enlarges with Real-ESRGAN x4plus (`tools/upscale.py`) to 1800 px wide,
  writes `assets/invitation/<id>.webp`, records prompt, model, date and
  sources in `tools/invitation-images/provenance.json` and lists the photo in
  `app/invitation-images.js`. Run `node tools/build.mjs` afterwards.
- **Retouch, only to remove lettering**: an item's `retouch.blur` boxes soften
  out-of-focus background signs on which the image model left illegible
  pseudo-lettering; the reason is recorded with the image.
- **Legibility**: the studio lays a scrim over the photo where the text sits
  (densest behind the headline and details, lighter above the footer) and a
  soft glow behind each line; detail labels use the lightest gold on dark
  palettes and the darkest gold (`gold-800`) on the Japanese paper palette.
  `tools/ui-check/legibility.py` checks every photo against WCAG 4.5:1 / 3:1,
  so a new photo that is too bright behind the text fails the release check.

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
