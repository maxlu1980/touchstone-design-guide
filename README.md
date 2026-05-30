# Touchstone Design Guide

The Touchstone Paint Group brand & design-guide web app — a self-contained,
**vanilla static site** (no build step). React 18 and Babel are loaded from a
CDN and JSX is transpiled in the browser, so the site runs by simply opening
`index.html` or serving the folder over HTTP.

## What's inside

- **`index.html`** — entry point (identical to `Touchstone Design Guide.html`).
- **`Touchstone 20L Bucket Labels.html`** — standalone Vietnam bucket-label page.
- **`app/`** — the application: shell/navigation (`main.jsx`), content sections
  (`sections.jsx`), embedded studios (packaging, social, invitation, 20L
  bucket-label simulator, TDS), product data, i18n (EN · ZH-TW · JA · VI · MS),
  and the PDF/DOCX/PNG export pipelines.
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
