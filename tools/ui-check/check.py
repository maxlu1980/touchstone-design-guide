#!/usr/bin/env python3
"""Interface check for the Touchstone Design Guide.

    python3 tools/ui-check/check.py            # layout matrix + flows + appearance + invitation legibility + accessibility (light and dark)
    python3 tools/ui-check/check.py --quick    # three sizes, two languages, flows
    python3 tools/ui-check/check.py --exports  # also export every template in every format

Needs Playwright with Chromium (pip install playwright; playwright install chromium).
Accessibility needs axe-core (npm install --no-save axe-core). Run after
`node tools/build.mjs`; exits 1 if any check fails."""
import os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import a11y, flows, layout, legibility, theme
from harness import Report, session

quick, with_exports = "--quick" in sys.argv, "--exports" in sys.argv
reports = []
_root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
if subprocess.run([sys.executable, os.path.join(_root, "tools", "build-theme.py"), _root, "--check"]).returncode:
    sys.exit(1)
with session() as S:
    R = Report(); reports.append(R)
    if quick: layout.run(S, R, ["phone-s", "tablet", "desktop"], ["en", "zh"])
    else: layout.run(S, R)
    R.summary("layout")
    R = Report(); reports.append(R)
    flows.touch(S, R, "phone", "en"); flows.desktop(S, R)
    if not quick:
        flows.touch(S, R, "phone-xs", "ja"); flows.touch(S, R, "phone-s", "zh"); flows.touch(S, R, "tablet", "vi")
        flows.touch(S, R, "phone", "en", "dark-os"); flows.desktop(S, R, "dark")
    R.summary("flows")
    R = Report(); reports.append(R)
    theme.setting(S, R)
    if not quick: theme.exports(S, R)
    R.summary("appearance")
    R = Report(); reports.append(R)
    legibility.run(S, R, quick)
    R.summary("legibility")
    R = Report(); reports.append(R)
    vps = ("phone", "desktop") if quick else ("phone", "tablet", "desktop")
    if a11y.run(S, R, vps) and a11y.run(S, R, vps, "dark-os"): R.summary("accessibility (light + dark)")
    if with_exports:
        R = Report(); reports.append(R)
        out = tempfile.mkdtemp(prefix="ts-exports-")
        flows.exports(S, R, "desktop", "en", out); flows.exports(S, R, "phone", "zh", out)
        R.summary("exports"); print("exported files:", out)
ok = all(r.ok for r in reports)
print("INTERFACE CHECK:", "PASS" if ok else "FAIL", "—", sum(r.passed for r in reports), "checks passed,", sum(len(r.failed) for r in reports), "failed")
sys.exit(0 if ok else 1)
