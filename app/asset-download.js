/* Touchstone Design Guide — Downloads (real files only)
   ─────────────────────────────────────────────────────────────────────────
   Every entry in window.TS_ASSET_LIB (app/asset-library.js) is a real file
   or is built in the browser from real data:
     file      a file in /assets, downloaded as-is
     recolor   the master monogram PNG recoloured (alpha kept, same pixels)
     ase/gpl   the brand palette as Adobe Swatch Exchange / GIMP palette
     zip       several files packed with JSZip
     template  opens the live generator in Templates
     page      opens a standalone page                                     */
(function () {
  "use strict";
  const E = () => window.TsExport;
  const abs = (href) => new URL(href, document.baseURI).href;

  // Brand palette: the four official colours (with their Pantone references)
  // and the gold / olive / neutral scales, read from the live design tokens.
  const PRIMARIES = [
    ["Touchstone Gold (PANTONE 131 C)", "#ECB000"],
    ["Light Yellow (PANTONE 129 C)", "#FEDA48"],
    ["Dark Ochre (PANTONE 1395 C)", "#B47C01"],
    ["Touchstone Olive (PANTONE Black 4 C)", "#3E2D01"],
  ];
  // Read inside a light island (.ts-light): the palette files always carry
  // the brand values, also when the guide is shown in the dark appearance.
  function scales() {
    const el = document.createElement("div");
    el.className = "ts-light"; el.hidden = true;
    document.body.appendChild(el);
    const cs = getComputedStyle(el);
    const pick = (prefix, keys) => keys.map((k) => [prefix + " " + k, cs.getPropertyValue("--ts-" + prefix.toLowerCase() + "-" + k).trim()]).filter((x) => /^#[0-9a-f]{6}$/i.test(x[1]));
    const out = [
      ["Gold scale", pick("Gold", ["100", "200", "300", "400", "500", "600", "700", "800"])],
      ["Olive scale", pick("Olive", ["100", "200", "300", "400", "500", "600", "700", "800", "900"])],
      ["Neutral scale", pick("Gray", ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"])],
    ];
    el.remove();
    return out;
  }
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

  // Adobe Swatch Exchange 1.0 (big-endian): header, then group-start /
  // colour / group-end blocks; colours are RGB floats, type "Global".
  function buildAse() {
    const bytes = [];
    const u8 = (v) => bytes.push(v & 255);
    const u16 = (v) => { u8(v >> 8); u8(v); };
    const u32 = (v) => { u16(v >>> 16); u16(v & 65535); };
    const nameBytes = (s) => { const out = []; const t = String(s); out.push((t.length + 1) >> 8, (t.length + 1) & 255); for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); out.push(c >> 8, c & 255); } out.push(0, 0); return out; };
    const blocks = [];
    const group = (name, colours) => {
      blocks.push({ type: 0xC001, body: nameBytes(name) });
      colours.forEach(([n, hex]) => {
        const body = nameBytes(n);
        "RGB ".split("").forEach((ch) => body.push(ch.charCodeAt(0)));
        rgb(hex).forEach((v) => { const b = new DataView(new ArrayBuffer(4)); b.setFloat32(0, v / 255); for (let i = 0; i < 4; i++) body.push(b.getUint8(i)); });
        body.push(0, 0); // colour type 0 = global
        blocks.push({ type: 0x0001, body });
      });
      blocks.push({ type: 0xC002, body: [] });
    };
    group("Touchstone primaries", PRIMARIES);
    scales().forEach(([n, c]) => group("Touchstone " + n.toLowerCase(), c));
    "ASEF".split("").forEach((ch) => u8(ch.charCodeAt(0)));
    u16(1); u16(0); u32(blocks.length);
    blocks.forEach((b) => { u16(b.type); u32(b.body.length); b.body.forEach(u8); });
    return new Blob([new Uint8Array(bytes)], { type: "application/octet-stream" });
  }
  function buildGpl() {
    const lines = ["GIMP Palette", "Name: Touchstone", "Columns: 8", "#"];
    const add = (n, hex) => { const [r, g, b] = rgb(hex); lines.push(String(r).padStart(3) + " " + String(g).padStart(3) + " " + String(b).padStart(3) + "\t" + n); };
    PRIMARIES.forEach(([n, h]) => add(n, h));
    scales().forEach(([, c]) => c.forEach(([n, h]) => add(n, h)));
    return new Blob([lines.join("\n") + "\n"], { type: "text/plain;charset=utf-8" });
  }

  async function fetchBlob(href) {
    const r = await fetch(href, { cache: "force-cache" });
    if (!r.ok) throw new Error("HTTP " + r.status + " · " + href);
    return r.blob();
  }
  // Same pixels and alpha as the master; every visible pixel set to one colour.
  async function recolor(href, hex) {
    const img = new Image();
    img.src = href;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    const g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height);
    const [r, gg, b] = rgb(hex);
    for (let i = 0; i < d.data.length; i += 4) { d.data[i] = r; d.data[i + 1] = gg; d.data[i + 2] = b; }
    g.putImageData(d, 0, 0);
    return new Promise((res, rej) => c.toBlob((bl) => (bl ? res(bl) : rej(new Error("PNG encode failed"))), "image/png"));
  }
  async function zip(files) {
    const JSZip = await E().lib("jszip");
    const z = new JSZip();
    await Promise.all(files.map(async (f) => z.file(f.split("/").pop(), await fetchBlob(f))));
    return z.generateAsync({ type: "blob", compression: "DEFLATE" });
  }

  function openTemplate(id) {
    if (window.TsNav) { window.TsNav.open({ template: id }); return; }
    try { const d = window.TsDrafts && window.TsDrafts.load(); if (d) { d.ui.active = id; window.TsDrafts.flush(); } } catch (e) {}
    location.hash = "templates";
  }

  async function download(entry, btn) {
    if (!entry) return;
    if (entry.kind === "template") return openTemplate(entry.tmpl);
    if (entry.kind === "page") { window.open(entry.href, "_blank", "noopener"); return; }
    const run = E() && E().run;
    const job = async () => {
      let blob;
      if (entry.kind === "file") blob = await fetchBlob(entry.href);
      else if (entry.kind === "recolor") blob = await recolor(entry.from, entry.color);
      else if (entry.kind === "ase") blob = buildAse();
      else if (entry.kind === "gpl") blob = buildGpl();
      else if (entry.kind === "zip") blob = await zip(entry.files);
      else throw new Error("Unknown asset kind");
      await E().save(blob, entry.file);
    };
    if (run) return run(btn || null, entry.fmt, job);
    return job();
  }
  function link(entry) {
    if (!entry) return "";
    if (entry.kind === "template") return abs("index.html#templates");
    if (entry.href) return abs(entry.href);
    if (entry.from) return abs(entry.from);
    return abs("index.html#downloads");
  }
  const byId = (id) => (window.TS_ASSET_LIB || []).find((x) => x.id === id);

  window.TsAssets = { download, link, byId, buildAse, buildGpl };
})();
