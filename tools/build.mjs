#!/usr/bin/env node
/* Touchstone Design Guide — build
   ─────────────────────────────────────────────────────────────────────────
   1. Compiles every app/*.jsx to app/dist/*.js (JSX → React.createElement).
      No bundling and no renaming: each file stays a classic script and the
      files share globals exactly as before, so the source stays the .jsx.
   2. Stamps ?v=<content hash> on every local script / stylesheet URL in the
      HTML entry points, so a deploy is never mixed with cached old files.

   Run after editing any .jsx, .js or .css under app/ or assets/:
       node tools/build.mjs
   (CI runs the same command and fails if app/dist or the HTML is stale.)  */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ESBUILD = "esbuild@0.24.0";
const HTML = ["index.html", "Touchstone Design Guide.html", "Touchstone 20L Bucket Labels.html"];

// 1 ── compile
const entries = readdirSync(join(root, "app")).filter((f) => f.endsWith(".jsx")).map((f) => "app/" + f);
mkdirSync(join(root, "app/dist"), { recursive: true });
execFileSync("npx", ["--yes", ESBUILD, ...entries,
  "--outdir=app/dist", "--loader:.jsx=jsx", "--jsx=transform",
  "--jsx-factory=React.createElement", "--jsx-fragment=React.Fragment",
  "--target=es2020", "--charset=utf8", "--minify-whitespace", "--minify-syntax",
  "--legal-comments=none", "--sourcemap", "--log-level=warning"],
  { cwd: root, stdio: "inherit", shell: process.platform === "win32" });

// 2 ── cache-busting versions
const hash = (rel) => createHash("sha1").update(readFileSync(join(root, decodeURI(rel)))).digest("hex").slice(0, 10);
for (const h of HTML) {
  const p = join(root, h);
  if (!existsSync(p)) continue;
  const src = readFileSync(p, "utf8");
  const out = src.replace(/\b(src|href)="((?:app|assets)\/[^"?#]+\.(?:js|css))(?:\?v=[0-9a-f]+)?"/g,
    (m, attr, rel) => `${attr}="${rel}?v=${hash(rel)}"`);
  if (out !== src) writeFileSync(p, out);
}
console.log(`built ${entries.length} scripts → app/dist; versioned ${HTML.length} HTML files`);
