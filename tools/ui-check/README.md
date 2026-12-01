# Interface check

Automated checks for the Touchstone Design Guide interface. Run after
`node tools/build.mjs`:

```bash
python3 tools/ui-check/check.py            # layout matrix, flows, appearance, invitation legibility, accessibility
python3 tools/ui-check/check.py --quick    # three sizes, two languages
python3 tools/ui-check/check.py --exports  # also every template × every format
```

Needs Playwright with Chromium (`pip install playwright`, then
`playwright install chromium`). Accessibility needs axe-core
(`npm install --no-save axe-core` in the repository root or this folder, or
set `AXE_DIR` to a folder that contains `node_modules/axe-core`); without it
that part is skipped with a notice. The script exits 1 if any check fails.

| File | What it checks |
| --- | --- |
| `layout.py` | Every section and template × eleven screen sizes × five languages: no horizontal overflow (measured against the device width — a phone silently widens its layout viewport, which hides the problem from `scrollWidth - innerWidth`), navigation on one line, no clipped tab label, no script errors. |
| `flows.py` | What people do: search, product picker, Preview / Edit, export from the Edit view, tab and scroll memory, keyboard-only operation, deep links; and, with `--exports`, every template in every format. |
| `a11y.py` | axe-core (WCAG 2.2 A/AA + best practice) on every section, template and open sheet. Artwork (`.tp`, studio canvases) is excluded because it keeps print values. |
| `theme.py` | Appearance: Auto / Light / Dark, remembered, searchable; with `--exports`, exports identical in Light and Dark. |
| `legibility.py` | Invitation text over the event photo: each line against the bright parts of the photo behind it (90th percentile), 4.5:1 and 3:1 for the headline, for every distinct default photo × format × palette. |
| `harness.py` | Static server, screen sizes, report helper. |

The 404 for `.image-slots.state.json` is expected outside the Template
artifact and is ignored.
