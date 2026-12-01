# Project conventions — Touchstone Design Guide 20260509

## File naming — template downloads (PDF, DOCX, HTML & PNG)

All files downloaded/exported from Templates **must** be pre-named using this
exact pattern (underscore-separated, no spaces). The date appears LAST:

```
<product_article_code>_<print_type>_<lang>_<media>_<audience>_<name>_<YYYYMMDD>.<ext>
```

| Slot                 | Meaning                                        | Allowed values (extend as needed)                                                  |
| -------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| `product_article_code` | Touchstone product code, uppercase, hyphenated | `SM-2420`, `SM-2420-EC`, `UT-230`, `LSS` (Leak Sealing Solutions), `GEN` (generic) |
| `print_type`         | How the file is intended to be printed         | `Digital`, `Offset`, `Inkjet`, `Laser`, `LargeFormat`, `Flexo`, `Screen`, `Thermal`, `Gravure`, `Label` (generic) |
| `lang`               | Language of the CONTENT (ISO 639-1, region if needed) | `EN`, `ZH-TW`, `ZH-HK`, `ZH-CN`, `VI`, `MS`, `JA`, `KO`, `Multi` — Traditional Chinese (Taiwan) is always `ZH-TW`; studio assets use the market's copy language (TW→`ZH-TW`, HK→`Multi`, MY→`EN`, VN→`VI`, JP→`JA`) |
| `media`              | Deliverable medium                             | `Brochure`, `Datasheet`, `Catalog`, `Label`, `Card`, `Letterhead`, `Stationery`, `Slide`, `Web`, `Email`, `Poster`, `Manual`, `Guide`, `SpecSheet`, `CaseStudy`, `Dieline`, `Packaging`, `Render`, `Social`, `Invitation` |
| `audience`           | Primary reader                                 | `Spec` (specifiers), `Architect`, `Engineer`, `Contractor`, `Distributor`, `Sales`, `Internal`, `EndUser` |
| `name`               | Short human-readable slug, PascalCase or hyphenated, no spaces | e.g. `CoverHero`, `SpecTable`, `BucketLabel20L`                |
| `date`               | Creation date, **YYYYMMDD** (no separators), at the END of the stem | e.g. `20260526`                                       |
| `ext`                | `pdf`, `docx`, `html` or `png` (lowercase)     | `.pdf`, `.docx`, `.html`, `.png` (Word files are real Office Open XML, so `.docx`) |

### Rules
- **No spaces.** Use underscores between slots and PascalCase/hyphens within the `name` slot.
- **Underscores separate slots only** — never inside a slot value.
- **Case:** product code uppercase; everything else as listed in the table.
- **Date is always 8 digits** (`YYYYMMDD`) and always appears LAST, just before the extension.
- **Use `GEN`** as the product code for files not tied to a single SKU.
- **Use `Multi`** for language when ≥ 2 languages share one file.
- Product-agnostic templates (business card, letterhead, studio assets that
  promote the brand) use `GEN`. Two-component labels add the part to the
  name slot: `BucketLabel20L-PartA` / `BucketLabel20L-PartB`.
- **Print-ready PDFs** (3 mm bleed + crop marks) add `-Bleed3mm` to the name
  slot: `GEN_Offset_EN_Card_Sales_BusinessCard-Bleed3mm_20260526.pdf`.
- **Language slot = the document's content language**, which can differ from
  the interface language (Templates → Document language).
- Applies to **PDF, DOCX, HTML and PNG exports** from the Templates surface and from
  any embedded studio (Packaging, Social). HTML source files, third-party
  imagery and design-tool working files keep their existing names.

### Examples
```
SM-2420_Offset_EN_Brochure_Spec_CoverHero_20260526.pdf
SM-2420_Inkjet_ZH-TW_Datasheet_Contractor_SpecTable_20260526.pdf
UT-230_Digital_Multi_Catalog_Distributor_LeakSealing_20260526.pdf
GEN_Label_EN_Label_EndUser_BucketLabel20L_20260526.pdf
GEN_Digital_EN_Slide_Internal_DesignGuide_20260526.pdf
LSS_Offset_ZH-HK_Brochure_Spec_InjectionResins_20260526.docx
SM-2420_Inkjet_EN_Packaging_Internal_BucketRender_20260526.png
```

### Not renamed
Existing files in the project predate this rule and are kept as-is:
- `Touchstone Design Guide.html`
- `Touchstone 20L Bucket Labels.html`

## Build
`app/*.jsx` are the sources; the site loads the compiled `app/dist/*.js`.
After any code or CSS change run `node tools/build.mjs` (compiles JSX and
stamps `?v=<hash>` on local script/style URLs). After adding or changing files
in `assets/`, also run `python3 tools/build-lib.py .` to refresh the Downloads
library. Never re-introduce in-browser Babel or CDN React.

## Interface
The shared interaction layer is `app/ux.jsx` (`window.TsUX`, `window.TsNav`):
search, sheets, the product picker, the segmented control and template
"intents". README → "Interface principles" lists the rules (one pattern per
job, nothing wider than the screen, copy that matches what the guide offers,
new strings under `ux` in all five `tools/ui/<lang>.json`). After any interface
change run `python3 tools/ui-check/check.py` (add `--exports` when the Templates
workspace or the export engine changed) and release only when it passes.

Dark appearance: `app/theme.css` is generated by `python3 tools/build-theme.py .`
from the brand tokens — never edit it by hand, never change the brand tokens
for it. Artwork and exports must look identical in Light and Dark: a new
artwork container goes into `ISLANDS` in that script.
