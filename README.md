# Touchstone Design Guide

The Touchstone Paint Group brand & design-guide web app — a self-contained,
**vanilla static site** (no build step). React 18 and Babel are loaded from a
CDN and JSX is transpiled in the browser, so the site runs by simply opening
`index.html` or serving the folder over HTTP.

## What's inside

- **`index.html`** — entry point (identical to `Touchstone Design Guide.html`).
- **`Touchstone 20L Bucket Labels.html`** — standalone Vietnam bucket-label page.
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
- **`app/docx-build.js`** — structured Word files (styles, headings, bullet
  lists, specification table, header with logo, footer with page numbers,
  East-Asian fonts and language tags).
- **`app/vendor/`** — pinned copies of html2canvas-pro 2.6.3, jsPDF 4.2.1 and
  JSZip 3.10.2, loaded only when exporting (a pinned CDN copy is the fallback).
- **`assets/`** — design tokens (`touchstone-tokens.css`), logos, packaging
  renders, GHS pictograms, and imagery referenced by the app.
- **`CLAUDE.md`** — project file-naming conventions for template exports.

## Design system

Colours derive from the five brand Pantone values (gold `#ECB000` primary,
warm olive-black `#3E2D01`), with interpolated gold/olive scales. Typography
pairs a Georgia-family display serif with a Helvetica Neue UI sans. All tokens
live in [`assets/touchstone-tokens.css`](assets/touchstone-tokens.css).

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
