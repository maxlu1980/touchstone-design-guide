/* Touchstone Design Guide — export core
   ─────────────────────────────────────────────────────────────────────────
   One engine behind every template export, built to behave the same on
   desktop, Android and iOS:

     pdf()          Renders each page surface off-screen at its design size,
                    captures it at print resolution and DOWNLOADS a real PDF
                    file. No print dialog, so it works on phones and tablets.
     printVector()  System print dialog → text-selectable vector PDF.
                    Desktop: hidden frame. Touch devices: a new tab.
     png()          Single surface at its native platform resolution.
     html()         Self-contained HTML (CSS and images inlined).
     stem()         File names per CLAUDE.md:
                    <code>_<print>_<lang>_<media>_<audience>_<name>_<YYYYMMDD>
     run()          Busy state, progress and error toasts around an export.

   Libraries are vendored under app/vendor (no third-party CDN needed at
   export time); a pinned CDN copy is only a fallback.               */
(function () {
  "use strict";

  const APP_BASE = (() => {
    const s = document.currentScript;
    try { return new URL(".", s && s.src ? s.src : location.href + "app/").href; } catch (e) { return "app/"; }
  })();

  /* ── Library loader (vendored first, pinned CDN second, retry-safe) ── */
  const LIBS = {
    html2canvas: {
      get: () => { const h = window.html2canvas; return h ? (typeof h === "function" ? h : h.default) : null; },
      urls: ["vendor/html2canvas-pro-2.6.3.min.js", "https://cdn.jsdelivr.net/npm/html2canvas-pro@2.6.3/dist/html2canvas-pro.min.js"],
    },
    jspdf: {
      get: () => (window.jspdf && window.jspdf.jsPDF) || null,
      urls: ["vendor/jspdf-4.2.1.umd.min.js", "https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js"],
    },
    jszip: {
      get: () => window.JSZip || null,
      urls: ["vendor/jszip-3.10.2.min.js", "https://cdn.jsdelivr.net/npm/jszip@3.10.2/dist/jszip.min.js"],
    },
  };
  const loading = {};
  function inject(url) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      const abs = /^https?:/i.test(url);
      s.src = abs ? url : APP_BASE + url;
      if (abs) s.crossOrigin = "anonymous";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => { s.remove(); reject(new Error("Could not load " + url)); };
      document.head.appendChild(s);
    });
  }
  function lib(name) {
    const L = LIBS[name];
    const have = L.get();
    if (have) return Promise.resolve(have);
    if (loading[name]) return loading[name];
    loading[name] = (async () => {
      let last = null;
      for (const u of L.urls) {
        try { await inject(u); const v = L.get(); if (v) return v; } catch (e) { last = e; }
      }
      throw last || new Error(name + " is unavailable");
    })();
    loading[name].catch(() => { delete loading[name]; });   // a failed load can be retried
    return loading[name];
  }

  /* ── Languages ───────────────────────────────────────────────────── */
  const LANG = {
    en: { code: "EN", bcp: "en" },
    zh: { code: "ZH-TW", bcp: "zh-Hant-TW" },
    ja: { code: "JA", bcp: "ja" },
    vi: { code: "VI", bcp: "vi" },
    ms: { code: "MS", bcp: "ms" },
  };
  // Content language of a market-driven studio asset (not the UI language).
  const MARKET_LANG = { tw: "ZH-TW", hk: "Multi", my: "EN", vn: "VI", jp: "JA", ms: "MS" };
  const uiLang = () => {
    const l = (document.documentElement.getAttribute("data-ui-lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return LANG[l] ? l : "en";
  };
  const langCode = (l) => (LANG[String(l || "").slice(0, 2).toLowerCase()] || LANG.en).code;
  const langBcp = (l) => (LANG[String(l || "").slice(0, 2).toLowerCase()] || LANG.en).bcp;

  /* ── File names (CLAUDE.md convention) ───────────────────────────── */
  function ymd(d) {
    d = d || new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
  }
  const slotCode = (s) => (String(s || "GEN").toUpperCase().replace(/[^A-Z0-9-]+/g, "").replace(/^-+|-+$/g, "") || "GEN");
  const slotWord = (s) => String(s || "").replace(/[_\s]+/g, "-").replace(/[^A-Za-z0-9-]+/g, "").replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "");
  function stem({ code, printType, lang, media, audience, name, date }) {
    return [slotCode(code), slotWord(printType) || "Digital", lang || "EN", slotWord(media) || "Web",
      slotWord(audience) || "Internal", slotWord(name) || "Asset", ymd(date)].join("_");
  }

  /* ── UI strings (follow the interface language) ──────────────────── */
  const UI = {
    en: { working: "Preparing {fmt}…", page: "Rendering page {i} of {n}…", done: "Downloaded {file}", open: "Open file",
      fail: "Export failed: {msg}. Please try again.", popup: "Your browser blocked the new tab. Allow pop-ups for this site and try again.",
      inapp: "This in-app browser may not save files. Open the page in Chrome or Safari (menu → Open in browser) and try again.",
      printTab: "Print version opened in a new tab. Choose “Save as PDF” there.", printHint: "Tap Print, then choose “Save as PDF”.",
      printBtn: "Print / Save as PDF", close: "Close", busy: "Working…", dismiss: "Dismiss", copied: "Copied: {text}", copyManual: "Copy blocked by the browser — the text is selected, press Ctrl+C / ⌘C (or long-press → Copy)." },
    zh: { working: "正在產生 {fmt}…", page: "正在處理第 {i}／{n} 頁…", done: "已下載 {file}", open: "開啟檔案",
      fail: "匯出失敗：{msg}。請再試一次。", popup: "瀏覽器封鎖了新分頁，請允許此網站的彈出式視窗後再試一次。",
      inapp: "此 App 內建瀏覽器可能無法儲存檔案。請點選單「以瀏覽器開啟」，改用 Chrome 或 Safari 再試一次。",
      printTab: "已在新分頁開啟列印版本，請在該分頁選擇「另存為 PDF」。", printHint: "請點「列印」，再選擇「另存為 PDF」。",
      printBtn: "列印／另存為 PDF", close: "關閉", busy: "處理中…", dismiss: "關閉通知", copied: "已複製：{text}", copyManual: "瀏覽器封鎖了複製功能，文字已選取，請按 Ctrl+C／⌘C（或長按 →「拷貝」）。" },
    ja: { working: "{fmt} を作成しています…", page: "{i}／{n} ページを処理中…", done: "{file} をダウンロードしました", open: "ファイルを開く",
      fail: "書き出しに失敗しました：{msg}。もう一度お試しください。", popup: "新しいタブがブロックされました。このサイトのポップアップを許可して再度お試しください。",
      inapp: "このアプリ内ブラウザではファイルを保存できない場合があります。メニューから Chrome または Safari で開いてお試しください。",
      printTab: "印刷用ページを新しいタブで開きました。「PDF として保存」を選んでください。", printHint: "「印刷」をタップし、「PDF として保存」を選んでください。",
      printBtn: "印刷／PDF 保存", close: "閉じる", busy: "処理中…", dismiss: "閉じる", copied: "コピーしました：{text}", copyManual: "ブラウザがコピーをブロックしました。テキストを選択済みです。Ctrl+C／⌘C（または長押し →「コピー」）を押してください。" },
    vi: { working: "Đang tạo {fmt}…", page: "Đang xử lý trang {i}/{n}…", done: "Đã tải xuống {file}", open: "Mở tệp",
      fail: "Xuất tệp thất bại: {msg}. Vui lòng thử lại.", popup: "Trình duyệt đã chặn tab mới. Hãy cho phép cửa sổ bật lên cho trang này rồi thử lại.",
      inapp: "Trình duyệt trong ứng dụng có thể không lưu được tệp. Hãy mở trang bằng Chrome hoặc Safari (menu → Mở bằng trình duyệt) rồi thử lại.",
      printTab: "Đã mở bản in trong tab mới. Hãy chọn “Lưu dưới dạng PDF” ở đó.", printHint: "Nhấn In, sau đó chọn “Lưu dưới dạng PDF”.",
      printBtn: "In / Lưu PDF", close: "Đóng", busy: "Đang xử lý…", dismiss: "Đóng", copied: "Đã sao chép: {text}", copyManual: "Trình duyệt chặn sao chép — văn bản đã được chọn, hãy nhấn Ctrl+C / ⌘C (hoặc nhấn giữ → Sao chép)." },
    ms: { working: "Menyediakan {fmt}…", page: "Memproses halaman {i} daripada {n}…", done: "{file} telah dimuat turun", open: "Buka fail",
      fail: "Eksport gagal: {msg}. Sila cuba lagi.", popup: "Pelayar menyekat tab baharu. Benarkan tetingkap timbul untuk laman ini dan cuba lagi.",
      inapp: "Pelayar dalam aplikasi ini mungkin tidak dapat menyimpan fail. Buka laman ini dalam Chrome atau Safari (menu → Buka dalam pelayar) dan cuba lagi.",
      printTab: "Versi cetakan dibuka dalam tab baharu. Pilih “Simpan sebagai PDF” di sana.", printHint: "Ketik Cetak, kemudian pilih “Simpan sebagai PDF”.",
      printBtn: "Cetak / Simpan PDF", close: "Tutup", busy: "Sedang diproses…", dismiss: "Tutup", copied: "Disalin: {text}", copyManual: "Pelayar menyekat salinan — teks telah dipilih, tekan Ctrl+C / ⌘C (atau tekan lama → Salin)." },
  };
  function S(key, vars) {
    const t = (UI[uiLang()] || UI.en)[key] || UI.en[key] || key;
    return t.replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] != null ? vars[k] : ""));
  }

  /* ── Toasts ──────────────────────────────────────────────────────── */
  function tray() {
    let t = document.getElementById("tsx-toasts");
    if (!t) {
      t = document.createElement("div");
      t.id = "tsx-toasts";
      t.className = "tsx-toasts";
      document.body.appendChild(t);
    }
    return t;
  }
  function toast(msg, opts) {
    opts = opts || {};
    const kind = opts.kind || "info";
    const el = document.createElement("div");
    el.className = "tsx-toast tsx-toast--" + kind;
    el.setAttribute("role", kind === "error" ? "alert" : "status");
    const txt = document.createElement("span");
    txt.className = "tsx-toast__msg";
    txt.textContent = msg;
    el.appendChild(txt);
    if (opts.href) {
      const a = document.createElement("a");
      a.className = "tsx-toast__act";
      a.href = opts.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = opts.linkText || S("open");
      el.appendChild(a);
    }
    const x = document.createElement("button");
    x.type = "button";
    x.className = "tsx-toast__x";
    x.setAttribute("aria-label", S("dismiss"));
    x.textContent = "×";
    x.addEventListener("click", () => el.remove());
    el.appendChild(x);
    tray().appendChild(el);
    const ms = opts.sticky ? 0 : (opts.ms || (kind === "error" ? 0 : 6000));
    if (ms) setTimeout(() => el.remove(), ms);
    return {
      el,
      set(text) { txt.textContent = text; },
      close() { el.remove(); },
    };
  }

  /* ── Saving a file on every platform ─────────────────────────────── */
  const IN_APP = /\b(Line\/|FBAN|FBAV|FB_IAB|Instagram|Zalo|MicroMessenger|KAKAOTALK|Messenger)\b|; wv\)/i;
  async function save(blob, filename) {
    const inApp = IN_APP.test(navigator.userAgent || "");
    if (inApp && navigator.canShare && typeof File === "function") {
      try {
        const file = new File([blob], filename, { type: blob.type });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: filename });
          toast(S("done", { file: filename }), { kind: "ok" });
          return;
        }
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    // Keep the object URL alive so the "Open file" link in the toast keeps
    // working (iOS opens it in a viewer from where it can be saved/shared).
    setTimeout(() => URL.revokeObjectURL(url), 10 * 60 * 1000);
    toast(inApp ? S("inapp") : S("done", { file: filename }), { kind: inApp ? "warn" : "ok", href: url, ms: inApp ? 0 : 9000 });
  }

  /* ── Busy state + error handling around an export ────────────────── */
  async function run(btn, fmtLabel, job) {
    if (btn && btn.getAttribute("aria-busy") === "true") return;
    const prevText = btn ? btn.textContent : "";
    if (btn) { btn.setAttribute("aria-busy", "true"); btn.disabled = true; btn.classList.add("is-busy"); }
    const note = toast(S("working", { fmt: fmtLabel }), { kind: "info", sticky: true });
    try {
      await job((i, n) => note.set(S("page", { i, n })));
      note.close();
    } catch (err) {
      note.close();
      console.error("[TsExport]", err);
      toast(S("fail", { msg: (err && err.message) || String(err) }), { kind: "error" });
    } finally {
      if (btn) { btn.removeAttribute("aria-busy"); btn.disabled = false; btn.classList.remove("is-busy"); btn.textContent = prevText; }
    }
  }

  /* ── Off-screen stage + export clones ────────────────────────────── */
  let stageEl = null;
  function stage() {
    if (stageEl && stageEl.isConnected) return stageEl;
    stageEl = document.createElement("div");
    stageEl.className = "tsx-stage";
    stageEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(stageEl);
    return stageEl;
  }

  // Replace each <image-slot> (shadow DOM is not cloned) with a plain box
  // that shows exactly what the live slot shows. Empty slots export as
  // nothing, so the page background shows instead of an edit placeholder.
  function flattenImageSlots(live, clone) {
    const liveSlots = [...live.querySelectorAll("image-slot")];
    const cloneSlots = [...clone.querySelectorAll("image-slot")];
    liveSlots.forEach((slot, i) => {
      const target = cloneSlots[i];
      if (!target) return;
      const shadow = slot.shadowRoot;
      const img = shadow && shadow.querySelector('img[part="image"]');
      const filled = slot.hasAttribute("data-filled") || !!(img && img.getAttribute("src"));
      const src = filled ? ((img && img.currentSrc) || (img && img.src) || slot.getAttribute("src") || "") : "";
      const cs = getComputedStyle(slot);
      const frame = shadow && shadow.querySelector(".frame");
      const fcs = frame ? getComputedStyle(frame) : null;
      const box = document.createElement("div");
      const positioned = cs.position && cs.position !== "static";
      box.setAttribute("style", [
        positioned ? `position:${cs.position}` : "position:relative",
        positioned && cs.top !== "auto" ? `top:${cs.top}` : "",
        positioned && cs.right !== "auto" ? `right:${cs.right}` : "",
        positioned && cs.bottom !== "auto" ? `bottom:${cs.bottom}` : "",
        positioned && cs.left !== "auto" ? `left:${cs.left}` : "",
        "overflow:hidden",
        `display:${cs.display === "inline" ? "inline-block" : cs.display}`,
        `width:${slot.offsetWidth}px`,
        `height:${slot.offsetHeight}px`,
        fcs && fcs.borderRadius && fcs.borderRadius !== "0px" ? `border-radius:${fcs.borderRadius}` : "",
        target.getAttribute("style") || "",
      ].filter(Boolean).join(";"));
      if (target.className) box.className = target.className;
      // Empty slots: "hide" leaves the image area (and its frame) out of the
      // export; "panel" prints the slot's brand colour with a faint logo mark;
      // anything else prints transparent (never the yellow edit placeholder).
      if (!src) {
        const mode = slot.getAttribute("data-print-empty");
        if (mode === "hide") {
          const wrap = target.closest("figure, [data-print-wrap]");
          (wrap && wrap !== clone ? wrap : target).remove();
          return;
        }
        if (mode === "panel") {
          const mark = document.createElement("img");
          mark.alt = "";
          mark.src = new URL("assets/logo-mark-transparent.png", document.baseURI).href;
          mark.setAttribute("style", "position:absolute;left:50%;top:50%;width:" + Math.round(Math.min(slot.offsetWidth, slot.offsetHeight) * 0.28) + "px;height:auto;transform:translate(-50%,-50%);opacity:.14;max-width:none");
          box.appendChild(mark);
        } else {
          box.style.background = "transparent";
          box.style.borderColor = "transparent";
        }
      }
      if (src && img) {
        const ics = getComputedStyle(img);
        const out = document.createElement("img");
        out.alt = "";
        out.src = src;
        out.setAttribute("style", [
          "position:absolute", `left:${ics.left}`, `top:${ics.top}`, `width:${ics.width}`, `height:${ics.height}`,
          `transform:${ics.transform === "none" ? "none" : ics.transform}`,
          `object-fit:${ics.objectFit || "cover"}`, `object-position:${ics.objectPosition || "50% 50%"}`,
          "max-width:none",
        ].join(";"));
        box.appendChild(out);
      }
      target.replaceWith(box);
    });
  }

  // Build a clone of a live page surface ready for capture or print.
  function cloneSurface(el, spec) {
    const c = el.cloneNode(true);
    c.querySelectorAll("[data-html2canvas-ignore], [data-export-ignore], .br-edbar, .bcard-edbar, .tdsc__edit-bar")
      .forEach((n) => n.remove());
    c.querySelectorAll("[contenteditable]").forEach((n) => n.removeAttribute("contenteditable"));
    c.querySelectorAll("[data-ed-placeholder]").forEach((n) => n.removeAttribute("data-ed-placeholder"));
    flattenImageSlots(el, c);
    c.classList.remove("is-hover", "is-editing");
    const live = getComputedStyle(el);
    c.style.width = spec.w + "px";
    c.style.height = spec.h + "px";
    c.style.minHeight = "0";
    c.style.maxWidth = "none";
    c.style.maxHeight = "none";
    c.style.margin = "0";
    c.style.transform = "none";
    c.style.boxShadow = "none";
    c.style.aspectRatio = "auto";
    c.style.flex = "none";
    c.style.borderRadius = "0";
    // Backgrounds that come from an ancestor rule (e.g. the card stack)
    // would be lost outside that ancestor — pin the live value.
    if (live.backgroundColor && live.backgroundColor !== "rgba(0, 0, 0, 0)") c.style.backgroundColor = live.backgroundColor;
    if (spec.lang) c.setAttribute("lang", spec.lang);
    return c;
  }

  // Ancestor class chain, so descendant selectors such as
  // ".bcard-stack .tp--card" or ".tds-doc .tdsc" keep matching.
  function wrapInAncestors(el, clone) {
    let outer = clone;
    let p = el.parentElement;
    let guard = 0;
    while (p && p !== document.body && guard++ < 12) {
      if (p.className && typeof p.className === "string") {
        const w = document.createElement("div");
        w.className = p.className;
        w.setAttribute("style", "display:block;position:static;width:auto;height:auto;min-height:0;max-width:none;margin:0;padding:0;border:0;overflow:visible;transform:none;box-shadow:none;background:none;gap:0");
        w.appendChild(outer);
        outer = w;
      }
      if (p.classList && p.classList.contains("tmpl-canvas")) break;
      p = p.parentElement;
    }
    return outer;
  }

  function waitImage(img, ms) {
    if (img.complete && img.naturalWidth) return Promise.resolve();
    return new Promise((res) => {
      const done = () => res();
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
      setTimeout(done, ms || 8000);
    });
  }
  async function settle(root) {
    const imgs = [...root.querySelectorAll("img")];
    await Promise.all(imgs.map((im) => waitImage(im).then(() => (im.decode ? im.decode().catch(() => {}) : null))));
    const urls = new Set();
    root.querySelectorAll("*").forEach((n) => {
      const bg = getComputedStyle(n).backgroundImage;
      if (bg && bg !== "none") (bg.match(/url\(["']?([^"')]+)["']?\)/g) || []).forEach((u) => urls.add(u.replace(/^url\(["']?|["']?\)$/g, "")));
    });
    await Promise.all([...urls].map((u) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = () => res(); i.src = u; setTimeout(res, 8000); })));
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }

  // Largest canvas every mainstream browser accepts (iOS Safari ≈ 16.7 MP).
  const MAX_PIXELS = 16000000;
  function safeScale(spec, scale) {
    const px = spec.w * spec.h * scale * scale;
    return px > MAX_PIXELS ? Math.sqrt(MAX_PIXELS / (spec.w * spec.h)) : scale;
  }

  async function capture(el, spec) {
    const h2c = await lib("html2canvas");
    const st = stage();
    const clone = cloneSurface(el, spec);
    const holder = wrapInAncestors(el, clone);
    st.appendChild(holder);
    try {
      await settle(clone);
      const scale = safeScale(spec, spec.outW ? spec.outW / spec.w : (spec.scale || 2));
      const canvas = await h2c(clone, {
        scale,
        backgroundColor: spec.bg === undefined ? "#ffffff" : spec.bg,
        useCORS: true,
        logging: false,
        width: spec.w,
        height: spec.h,
        windowWidth: 1440,
        windowHeight: 1000,
        scrollX: 0,
        scrollY: 0,
        imageTimeout: 15000,
        ignoreElements: (n) => n.parentElement === document.body && n !== st && !/^(HEAD|STYLE|LINK)$/.test(n.tagName),
      });
      return canvas;
    } finally {
      holder.remove();
    }
  }

  function canvasBytes(canvas, type, q) {
    return new Promise((resolve, reject) => {
      const fallback = () => {
        try {
          const d = canvas.toDataURL(type, q);
          const b = atob(d.split(",")[1]);
          const u = new Uint8Array(b.length);
          for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
          resolve(u);
        } catch (e) { reject(e); }
      };
      if (!canvas.toBlob) return fallback();
      canvas.toBlob((blob) => {
        if (!blob) return fallback();
        blob.arrayBuffer().then((ab) => resolve(new Uint8Array(ab)), fallback);
      }, type, q);
    });
  }
  const canvasBlob = (canvas, type, q) => new Promise((res, rej) => {
    if (canvas.toBlob) canvas.toBlob((b) => (b ? res(b) : rej(new Error("Image encoding failed"))), type, q);
    else canvasBytes(canvas, type, q).then((u) => res(new Blob([u], { type })), rej);
  });

  /* ── Page specs per surface kind ─────────────────────────────────────
     w/h    design size in CSS px (the size the layout is drawn at)
     mmW/H  physical page size of the PDF
     dpi    capture resolution for print surfaces                       */
  const lowMemory = () => (navigator.deviceMemory && navigator.deviceMemory <= 2);
  function specFor(kind, el, opts) {
    opts = opts || {};
    const dpi = opts.dpi || (lowMemory() ? 200 : 300);
    const mm2px = (mm, d) => Math.round(mm / 25.4 * d);
    let spec;
    switch (kind) {
      case "a4": spec = { w: 794, h: 1123, mmW: 210, mmH: 297 }; break;
      case "card": spec = { w: 540, h: 330, mmW: 90, mmH: 55 }; break;
      case "label": spec = { w: 720, h: 450, mmW: 160, mmH: 100 }; break;
      default: {
        // Studio / invitation: design size = the surface as laid out;
        // native size and physical size come from data attributes.
        const w = el.offsetWidth || 540, h = el.offsetHeight || 540;
        const nw = +el.dataset.nativeW || w * 2, nh = +el.dataset.nativeH || h * 2;
        const pw = +el.dataset.mmW || 0, ph = +el.dataset.mmH || 0;
        if (pw && ph) spec = { w, h, mmW: pw, mmH: ph };
        else { const long = 210, r = nw / nh; spec = r >= 1 ? { w, h, mmW: long, mmH: +(long / r).toFixed(2) } : { w, h, mmW: +(long * r).toFixed(2), mmH: long }; }
        spec.nativeW = nw; spec.nativeH = nh;
      }
    }
    const d = kind === "card" ? Math.max(dpi, 600) : dpi;
    spec.outW = spec.nativeW && !(+el.dataset.mmW) ? Math.max(spec.nativeW, mm2px(spec.mmW, 150)) : mm2px(spec.mmW, d);
    spec.lang = opts.lang || el.getAttribute("lang") || el.dataset.contentLang || langBcp(uiLang());
    if (opts.bg !== undefined) spec.bg = opts.bg;
    return spec;
  }

  /* ── Print-ready bleed ────────────────────────────────────────────────
     The captured page is extended by the bleed on every side by repeating
     its edge pixels (backgrounds and bands that touch the trim continue into
     the bleed). The PDF page gets room for crop marks, and each page carries
     TrimBox / BleedBox so prepress software sees the finished size.        */
  const SLUG_MM = 10;            // trim → media edge: bleed + mark offset + 5 mm marks
  const MARK_MM = 5;
  function extendCanvas(src, px) {
    const W = src.width, H = src.height;
    const c = document.createElement("canvas");
    c.width = W + 2 * px; c.height = H + 2 * px;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    g.drawImage(src, px, px);
    g.drawImage(src, 0, 0, W, 1, px, 0, W, px);                 // top
    g.drawImage(src, 0, H - 1, W, 1, px, H + px, W, px);        // bottom
    g.drawImage(src, 0, 0, 1, H, 0, px, px, H);                 // left
    g.drawImage(src, W - 1, 0, 1, H, W + px, px, px, H);        // right
    g.drawImage(src, 0, 0, 1, 1, 0, 0, px, px);                 // corners
    g.drawImage(src, W - 1, 0, 1, 1, W + px, 0, px, px);
    g.drawImage(src, 0, H - 1, 1, 1, 0, H + px, px, px);
    g.drawImage(src, W - 1, H - 1, 1, 1, W + px, H + px, px, px);
    return c;
  }
  function cropMarks(doc, x, y, w, h, bleed, info) {
    // Registration colour (all process inks), 0.25 pt hairlines.
    doc.setDrawColor(1, 1, 1, 1);
    doc.setLineWidth(0.25 * 25.4 / 72);
    const o = bleed, L = MARK_MM;
    [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([cx, cy]) => {
      const sx = cx === x ? -1 : 1, sy = cy === y ? -1 : 1;
      doc.line(cx + sx * o, cy, cx + sx * (o + L), cy);
      doc.line(cx, cy + sy * o, cx, cy + sy * (o + L));
    });
    if (info) {
      // Slug line between the bottom crop marks, shrunk to fit the trim width.
      doc.setTextColor(0, 0, 0, 1);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(5);
      const room = w - 4;
      const tw = doc.getTextWidth(info);
      if (tw > room) doc.setFontSize(Math.max(3, 5 * room / tw));
      doc.text(info, x + 2, y + h + o + 2.2, { baseline: "top" });
    }
  }
  const PT = 72 / 25.4;
  const box = (x0, y0, x1, y1, H) => ({ bottomLeftX: x0 * PT, bottomLeftY: (H - y1) * PT, topRightX: x1 * PT, topRightY: (H - y0) * PT });

  /* ── PDF (downloaded file, every device) ─────────────────────────── */
  async function pdf({ pages, filename, title, subject, keywords, lang, onProgress, quality, bleed }) {
    if (!pages || !pages.length) throw new Error("Nothing to export");
    const jsPDF = await lib("jspdf");
    await lib("html2canvas");
    const bl = bleed && bleed.mm > 0 ? +bleed.mm : 0;
    let doc = null;
    for (let i = 0; i < pages.length; i++) {
      const { el, spec } = pages[i];
      if (onProgress) onProgress(i + 1, pages.length);
      let canvas = await capture(el, spec);
      if (bl) {
        const px = Math.round(canvas.width / spec.mmW * bl);
        const ext = extendCanvas(canvas, px);
        canvas.width = canvas.height = 0;
        canvas = ext;
      }
      const bytes = await canvasBytes(canvas, "image/jpeg", quality || 0.92);
      canvas.width = canvas.height = 0;
      const M = bl ? SLUG_MM : 0;
      const pw = spec.mmW + 2 * M, ph = spec.mmH + 2 * M;
      const orient = pw > ph ? "l" : "p";
      if (!doc) doc = new jsPDF({ unit: "mm", format: [pw, ph], orientation: orient, compress: true });
      else doc.addPage([pw, ph], orient);
      if (bl) {
        doc.addImage(bytes, "JPEG", M - bl, M - bl, spec.mmW + 2 * bl, spec.mmH + 2 * bl, "p" + i, "NONE");
        cropMarks(doc, M, M, spec.mmW, spec.mmH, bl,
          `${filename.replace(/\.pdf$/i, "")}  ·  ${i + 1}/${pages.length}  ·  Trim ${spec.mmW} x ${spec.mmH} mm  ·  Bleed ${bl} mm`);
        const pc = doc.getCurrentPageInfo().pageContext;
        pc.trimBox = box(M, M, M + spec.mmW, M + spec.mmH, ph);
        pc.bleedBox = box(M - bl, M - bl, M + spec.mmW + bl, M + spec.mmH + bl, ph);
      } else {
        doc.addImage(bytes, "JPEG", 0, 0, spec.mmW, spec.mmH, "p" + i, "NONE");
      }
    }
    doc.setProperties({
      title: title || filename.replace(/\.pdf$/i, ""),
      subject: subject || "",
      author: "Touchstone Paint Group Ltd.",
      keywords: keywords || "",
      creator: "Touchstone Design Guide",
    });
    if (typeof doc.setLanguage === "function") { try { doc.setLanguage(langBcp(lang)); } catch (e) {} }
    await save(doc.output("blob"), filename);
  }

  /* ── PNG at native resolution ────────────────────────────────────── */
  async function png({ el, spec, filename }) {
    const s = Object.assign({}, spec, { outW: spec.nativeW || spec.outW, bg: spec.bg === undefined ? null : spec.bg });
    const canvas = await capture(el, s);
    const blob = await canvasBlob(canvas, "image/png");
    canvas.width = canvas.height = 0;
    await save(blob, filename);
  }

  /* ── Shared print/HTML document builder ──────────────────────────── */
  function stylesheetLinks() {
    return [...document.querySelectorAll('link[rel="stylesheet"]')]
      .map((l) => `<link rel="stylesheet" href="${l.href}">`).join("\n");
  }
  function pageCss(spec) {
    const W = spec.mmW, H = spec.mmH;
    const scale = (W / 25.4 * 96) / spec.w;
    return `@page { size: ${W}mm ${H}mm; margin: 0; }
html, body { margin: 0; padding: 0; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.pp-page { width: ${W}mm; height: ${H}mm; overflow: hidden; position: relative; break-after: page; page-break-after: always; }
.pp-page:last-child { break-after: auto; page-break-after: auto; }
.pp-page > .pp-scale { width: ${spec.w}px; height: ${spec.h}px; transform: scale(${scale.toFixed(6)}); transform-origin: 0 0; }
.pp-page .tp { margin: 0 !important; box-shadow: none !important; }
@media screen {
  body { background: #e9e6dc; padding: 72px 0 32px; }
  .pp-page { margin: 0 auto 16px; background: #fff; box-shadow: 0 2px 12px rgba(0,0,0,.18); }
  .pp-bar { position: fixed; top: 0; left: 0; right: 0; z-index: 9; display: flex; gap: 12px; align-items: center; justify-content: space-between;
    padding: 12px max(16px, env(safe-area-inset-right)) 12px max(16px, env(safe-area-inset-left)); background: #000; color: #FAF8F2; font: 14px/1.4 -apple-system, "Segoe UI", Roboto, sans-serif; }
  .pp-bar span { font-size: 13px; }
  .pp-bar button { font: 700 15px/1.2 -apple-system, "Segoe UI", Roboto, sans-serif; padding: 10px 16px; min-height: 44px; border: 0; background: #ECB000; color: #000; border-radius: 2px; white-space: nowrap; cursor: pointer; }
}
@media print { .pp-bar { display: none !important; } body { padding: 0; background: #fff; } .pp-page { margin: 0; box-shadow: none; } }`;
  }
  function printDoc({ pages, title, lang, spec, withBar }) {
    const body = pages.map((c) => `<section class="pp-page"><div class="pp-scale">${c.outerHTML}</div></section>`).join("\n");
    const bar = withBar ? `<div class="pp-bar"><span>${escapeHtml(S("printHint"))}</span><button type="button" onclick="window.print()">${escapeHtml(S("printBtn"))}</button></div>` +
      "<script>addEventListener('load',function(){var imgs=[].slice.call(document.images);Promise.all(imgs.map(function(i){return i.complete?0:new Promise(function(r){i.onload=i.onerror=r;});})).then(function(){return document.fonts&&document.fonts.ready;}).then(function(){setTimeout(function(){try{window.print();}catch(e){}},400);});});<\/script>" : "";
    return `<!doctype html>
<html lang="${langBcp(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<base href="${location.href.split("#")[0]}">
${stylesheetLinks()}
<style>${pageCss(spec)}</style>
${FIT_SCRIPT}
</head>
<body>${bar}${body}</body>
</html>`;
  }
  // On a phone the printable pages are wider than the screen: zoom them to
  // fit while viewing (print output keeps the physical size).
  const FIT_SCRIPT = "<script>(function(){function fit(){var vw=document.documentElement.clientWidth;document.querySelectorAll('.pp-page').forEach(function(p){p.style.zoom='';var w=p.offsetWidth||1;var s=Math.min(1,(vw-24)/w);if(s<1)p.style.zoom=s;});}addEventListener('resize',fit);addEventListener('load',fit);addEventListener('beforeprint',function(){document.querySelectorAll('.pp-page').forEach(function(p){p.style.zoom='';});});addEventListener('afterprint',fit);})();<\/script>";
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ── Vector PDF through the system print dialog ──────────────────── */
  const isTouch = () => (window.matchMedia && matchMedia("(pointer: coarse)").matches) || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  function printVector({ pages, title, lang }) {
    if (!pages || !pages.length) return;
    const spec = pages[0].spec;
    const clones = pages.map(({ el, spec: sp }) => cloneSurface(el, sp));
    if (isTouch()) {
      // Phones/tablets ignore print() on a hidden frame (they print the
      // whole page instead), so open a dedicated print tab.
      // A real navigation (blob URL) loads styles and images reliably;
      // the document prints itself once everything has loaded.
      const url = URL.createObjectURL(new Blob([printDoc({ pages: clones, title, lang, spec, withBar: true })], { type: "text/html;charset=utf-8" }));
      const w = window.open(url, "_blank");
      setTimeout(() => URL.revokeObjectURL(url), 5 * 60 * 1000);
      if (!w) { toast(S("popup"), { kind: "error" }); return; }
      toast(S("printTab"), { kind: "info" });
      return;
    }
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;";
    document.body.appendChild(frame);
    const doc = frame.contentWindow.document;
    doc.open();
    doc.write(printDoc({ pages: clones, title, lang, spec, withBar: false }));
    doc.close();
    const prevTitle = document.title;
    const cleanup = () => { document.title = prevTitle; setTimeout(() => frame.remove(), 1000); };
    let fired = false;
    const fire = async () => {
      if (fired) return;
      fired = true;
      const win = frame.contentWindow;
      try {
        await Promise.all([...win.document.images].map((im) => waitImage(im)));
        if (win.document.fonts && win.document.fonts.ready) await win.document.fonts.ready;
      } catch (e) {}
      // Chrome/Edge name "Save as PDF" after the top-level title.
      document.title = title;
      win.addEventListener("afterprint", cleanup, { once: true });
      try { win.focus(); win.print(); } catch (e) { cleanup(); toast(S("fail", { msg: e.message }), { kind: "error" }); return; }
      setTimeout(() => { document.title = prevTitle; }, 1500);
    };
    frame.addEventListener("load", fire, { once: true });
    if (frame.contentWindow.document.readyState === "complete") setTimeout(fire, 50);
    setTimeout(fire, 4000);   // safety net if load never reports
  }

  /* ── Self-contained HTML ─────────────────────────────────────────── */
  const dataUrlCache = new Map();
  async function toDataUrl(url) {
    if (!url || /^data:/i.test(url)) return url;
    if (dataUrlCache.has(url)) return dataUrlCache.get(url);
    const p = fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then((b) => new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => res(url); fr.readAsDataURL(b); }))
      .catch(() => url);
    dataUrlCache.set(url, p);
    return p;
  }
  async function cssText() {
    const hrefs = [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href).filter((h) => !/fonts\.googleapis/.test(h));
    const fonts = [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href).filter((h) => /fonts\.googleapis/.test(h));
    const parts = await Promise.all(hrefs.map((h) => fetch(h).then((r) => r.text()).catch(() => "")));
    // Background images are inlined per element; drop the remaining relative refs.
    const css = parts.join("\n").replace(/url\((["']?)(?!data:)[^)"']+\1\)/g, "none");
    return { css, fonts };
  }
  async function html({ pages, filename, title, lang }) {
    const spec = pages[0].spec;
    const clones = [];
    for (const { el, spec: sp } of pages) {
      const c = cloneSurface(el, sp);
      const liveAll = [el, ...el.querySelectorAll("*")];
      const cloneAll = [c, ...c.querySelectorAll("*")];
      // Same structure except flattened slots — align by matching tag paths.
      const n = Math.min(liveAll.length, cloneAll.length);
      for (let i = 0; i < n; i++) {
        const bg = getComputedStyle(liveAll[i]).backgroundImage;
        if (bg && /url\(/.test(bg) && cloneAll[i].tagName === liveAll[i].tagName) {
          const urls = bg.match(/url\(["']?([^"')]+)["']?\)/g) || [];
          let out = bg;
          for (const u of urls) {
            const raw = u.replace(/^url\(["']?|["']?\)$/g, "");
            out = out.replace(u, `url("${await toDataUrl(raw)}")`);
          }
          cloneAll[i].style.backgroundImage = out;
        }
      }
      for (const im of c.querySelectorAll("img")) im.setAttribute("src", await toDataUrl(im.src));
      clones.push(c);
    }
    const { css, fonts } = await cssText();
    const body = clones.map((c) => `<section class="pp-page"><div class="pp-scale">${c.outerHTML}</div></section>`).join("\n");
    const doc = `<!doctype html>
<html lang="${langBcp(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
${fonts.map((h) => `<link rel="stylesheet" href="${h}">`).join("\n")}
<style>${css}</style>
<style>${pageCss(spec)}</style>
${FIT_SCRIPT}
</head>
<body>${body}</body>
</html>`;
    await save(new Blob([doc], { type: "text/html;charset=utf-8" }), filename);
  }

  /* ── Copy to clipboard with fallbacks ────────────────────────────────
     1) Clipboard API  2) legacy execCommand  3) a toast with the text
     selected so it can be copied by hand. Resolves true when copied.   */
  function legacyCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0";
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  async function copy(text, opts) {
    text = String(text == null ? "" : text);
    let ok = false;
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); ok = true; } } catch (e) { ok = false; }
    if (!ok) ok = legacyCopy(text);
    if (ok) { if (!(opts && opts.silent)) toast(S("copied", { text: text.length > 60 ? text.slice(0, 57) + "…" : text }), { ms: 2500 }); return true; }
    const tt = toast(S("copyManual"), { kind: "info", ms: 15000 });
    const inp = document.createElement("input");
    inp.className = "tsx-toast__copy"; inp.value = text; inp.readOnly = true;
    inp.addEventListener("focus", () => inp.select());
    tt.el.insertBefore(inp, tt.el.lastChild);
    setTimeout(() => { try { inp.focus(); inp.select(); } catch (e) {} }, 30);
    return false;
  }

  window.TsExport = {
    lib, run, toast, save, stem, ymd, specFor, capture, pdf, png, printVector, html, copy,
    LANG, MARKET_LANG, langCode, langBcp, uiLang, isTouch, S,
  };
})();
