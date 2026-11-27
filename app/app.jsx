/* global React */
const { useState, useEffect, useContext, createContext } = React;

// ── Sheet UI language (same choice as the Design Guide) ────────────────
const UI_LANGS = ["en", "zh", "ja", "vi", "ms"];
const UI_LANG = (() => {
  let l = null;
  try { l = localStorage.getItem("ts.lang"); } catch (e) {}
  if (UI_LANGS.indexOf(l) < 0) l = String((navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase();
  return UI_LANGS.indexOf(l) >= 0 ? l : "en";
})();
const BCP = { en: "en", zh: "zh-Hant-TW", ja: "ja", vi: "vi", ms: "ms" };
const TXT = {
  eyebrow: { en: "Touchstone · Packaging", zh: "Touchstone · 包裝", ja: "Touchstone · パッケージ", vi: "Touchstone · Bao bì", ms: "Touchstone · Pembungkusan" },
  title: { en: "20 L Bucket Labels — Vietnam Distribution", zh: "20 L 桶裝標籤 — 越南經銷", ja: "20 L ペール缶ラベル — ベトナム販売", vi: "Nhãn thùng 20 L — Phân phối tại Việt Nam", ms: "Label Baldi 20 L — Pengedaran Vietnam" },
  sub: {
    en: "Recreated from the source artwork (PU + Epoxy, 16 × 10 cm). Tap any text on a label to change it; edits are saved in this browser. Print or save as PDF: each label prints on its own 16 × 10 cm page, colours included.",
    zh: "依原始圖稿重製（PU＋環氧樹脂，16 × 10 cm）。點選標籤上的任何文字即可修改，修改內容會儲存在這個瀏覽器。列印或另存為 PDF 時，每張標籤以 16 × 10 cm 實際尺寸單獨成頁，並保留色彩。",
    ja: "元のアートワークから再現（PU＋エポキシ、16 × 10 cm）。ラベル上の文字をタップすると編集でき、編集内容はこのブラウザに保存されます。印刷または PDF 保存では、各ラベルが 16 × 10 cm の実寸で 1 ページずつ、色付きで出力されます。",
    vi: "Dựng lại từ bản thiết kế gốc (PU + Epoxy, 16 × 10 cm). Nhấn vào chữ bất kỳ trên nhãn để sửa; nội dung sửa được lưu trong trình duyệt này. Khi in hoặc lưu PDF, mỗi nhãn được in trên một trang 16 × 10 cm, giữ nguyên màu.",
    ms: "Dihasilkan semula daripada karya seni asal (PU + Epoksi, 16 × 10 cm). Ketik mana-mana teks pada label untuk mengubahnya; suntingan disimpan dalam pelayar ini. Apabila dicetak atau disimpan sebagai PDF, setiap label dicetak pada halaman 16 × 10 cm tersendiri, termasuk warna." },
  meta: { en: "17 labels · 7 PU · 10 EPOXY", zh: "共 17 張 · PU 7 張 · 環氧樹脂 10 張", ja: "全 17 枚 · PU 7 枚 · エポキシ 10 枚", vi: "17 nhãn · 7 PU · 10 EPOXY", ms: "17 label · 7 PU · 10 EPOKSI" },
  back: { en: "← Design Guide", zh: "← 返回設計指南", ja: "← デザインガイドへ戻る", vi: "← Về Design Guide", ms: "← Kembali ke Panduan Reka Bentuk" },
  print: { en: "Print / Save as PDF", zh: "列印／另存為 PDF", ja: "印刷 / PDF 保存", vi: "In / Lưu PDF", ms: "Cetak / Simpan PDF" },
  reset: { en: "Reset edits", zh: "還原修改", ja: "編集を元に戻す", vi: "Khôi phục nội dung", ms: "Set semula suntingan" },
  confirm: { en: "Tap again to confirm", zh: "再按一次確認", ja: "もう一度押して確定", vi: "Nhấn lần nữa để xác nhận", ms: "Tekan sekali lagi untuk sahkan" },
  edited: { en: "{n} edited", zh: "已修改 {n} 項", ja: "{n} 項目を編集済み", vi: "Đã sửa {n} mục", ms: "{n} disunting" },
  pu: { en: "Polyurethane line", zh: "聚氨酯系列", ja: "ポリウレタン系", vi: "Dòng Polyurethane", ms: "Rangkaian Poliuretana" },
  ep: { en: "Epoxy line", zh: "環氧樹脂系列", ja: "エポキシ系", vi: "Dòng Epoxy", ms: "Rangkaian Epoksi" },
  n7: { en: "7 labels", zh: "7 張", ja: "7 枚", vi: "7 nhãn", ms: "7 label" },
  n10: { en: "10 labels", zh: "10 張", ja: "10 枚", vi: "10 nhãn", ms: "10 label" },
  cell: { en: "16 × 10 cm · 20 L pail", zh: "16 × 10 cm · 20 L 桶", ja: "16 × 10 cm · 20 L ペール缶", vi: "16 × 10 cm · thùng 20 L", ms: "16 × 10 cm · baldi 20 L" },
};
const tx = (k) => (TXT[k] && (TXT[k][UI_LANG] || TXT[k].en)) || "";

// ── Edits, saved in this browser ─────────────────────────────────────────
const STORE_KEY = "ts.vnlabels.v1";
const store = (() => {
  let d = {};
  try { d = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {}; } catch (e) { d = {}; }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (e) {} };
  return {
    get: (id, k) => (d[id] ? d[id][k] : undefined),
    set: (id, k, v) => { (d[id] = d[id] || {})[k] = v; save(); },
    del: (id, k) => { if (d[id]) { delete d[id][k]; if (!Object.keys(d[id]).length) delete d[id]; save(); } },
    clear: () => { d = {}; save(); },
    count: () => Object.keys(d).reduce((n, id) => n + Object.keys(d[id]).length, 0),
  };
})();
const EDIT_MODE = (() => {
  try { const x = document.createElement("div"); x.contentEditable = "plaintext-only"; return x.contentEditable === "plaintext-only" ? "plaintext-only" : "true"; }
  catch (e) { return "true"; }
})();
const LabelId = createContext("");
const Changed = createContext(() => {});
const todayVN = (() => { const d = new Date(); const p = (n) => String(n).padStart(2, "0"); return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear(); })();

const PU_PRODUCTS = [
  {
    code: "DT-004",
    desc: "LỚP LÓT CHỐNG THẤM POLYURETHANE",
    weight: "16",
    ratio: null,
    part: null,
    color: null,
    qty: "20 cái",
  },
  {
    code: "UT-501",
    desc: "SƠN CHỐNG THẤM POLYURETHANE",
    weight: "20",
    ratio: "2:1",
    part: "A",
    color: "Màu Xám",
    qty: "30 cái",
  },
  {
    code: "UT-501",
    desc: "SƠN CHỐNG THẤM POLYURETHANE",
    weight: "10",
    ratio: "2:1",
    part: "B",
    color: null,
    qty: "30 cái",
  },
  {
    code: "DT-003A",
    desc: "SƠN PHỦ CHỐNG THẤM POLYURETHANE",
    weight: "16",
    ratio: "1:1",
    part: "A",
    color: "Màu Xám",
    qty: "20 cái",
  },
  {
    code: "DT-003A",
    desc: "SƠN PHỦ CHỐNG THẤM POLYURETHANE",
    weight: "16",
    ratio: "1:1",
    part: "B",
    color: null,
    qty: "20 cái",
  },
  {
    code: "UT-1022M",
    desc: "KEO PU TRƯƠNG NỞ CHỐNG THẤM",
    weight: "10",
    ratio: null,
    part: null,
    color: null,
    qty: "106 cái",
  },
  {
    code: "UT-1022M",
    desc: "KEO PU TRƯƠNG NỞ CHỐNG THẤM",
    weight: "18",
    ratio: null,
    part: null,
    color: null,
    qty: "58 cái",
  },
];

const EPOXY_PRODUCTS = [
  {
    code: "EP-703-8",
    desc: "LỚP LÓT EPOXY",
    weight: "20",
    ratio: "2:1",
    part: "A",
    color: null,
    qty: "130 cái",
  },
  {
    code: "EP-703-8",
    desc: "LỚP LÓT EPOXY",
    weight: "10",
    ratio: "2:1",
    part: "B",
    color: null,
    qty: "130 cái",
  },
  {
    code: "EP-6100",
    desc: "SƠN PHỦ EPOXY HỆ LĂN",
    weight: "18",
    ratio: "6:1",
    part: "A",
    color: "Màu Xám Bạc",
    qty: "40 cái",
  },
  {
    code: "EP-6100",
    desc: "SƠN PHỦ EPOXY HỆ LĂN",
    weight: "3",
    ratio: "6:1",
    part: "B",
    color: null,
    qty: "40 cái",
  },
  {
    code: "EP-6100",
    desc: "SƠN PHỦ EPOXY HỆ LĂN",
    weight: "18",
    ratio: "6:1",
    part: "A",
    color: "Màu Xanh Lá",
    qty: "40 cái",
  },
  {
    code: "EP-6100",
    desc: "SƠN PHỦ EPOXY HỆ LĂN",
    weight: "3",
    ratio: "6:1",
    part: "B",
    color: null,
    qty: "40 cái",
  },
  {
    code: "EP-708",
    desc: "KEO TRÁM KHE EPOXY",
    weight: "2.5",
    ratio: "1:1",
    part: "A",
    color: null,
    qty: "50 cái",
  },
  {
    code: "EP-708",
    desc: "KEO TRÁM KHE EPOXY",
    weight: "2.5",
    ratio: "1:1",
    part: "B",
    color: null,
    qty: "50 cái",
  },
  {
    code: "EP-708",
    desc: "KEO TRÁM KHE EPOXY",
    weight: "4",
    ratio: "1:1",
    part: "A",
    color: null,
    qty: "110 cái",
  },
  {
    code: "EP-708",
    desc: "KEO TRÁM KHE EPOXY",
    weight: "4",
    ratio: "1:1",
    part: "B",
    color: null,
    qty: "110 cái",
  },
];

// A tiny GHS pictogram (exclamation hazard) drawn as SVG
function GHSWarn() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" fill="#fff" stroke="none"/>
      <text x="12" y="18" textAnchor="middle" fontSize="18" fontWeight="800" fill="#000">!</text>
    </svg>
  );
}
function GHSFlame() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3 C 9 8, 15 9, 12 14 C 10 12, 8 14, 9 17 C 5 13, 8 8, 12 3 Z" fill="#000"/>
    </svg>
  );
}
function GHSHealth() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 4 C 7 8, 10 14, 12 14 C 14 14, 17 8, 12 4 Z M9 14 H15 V18 H9 Z" fill="#000"/>
    </svg>
  );
}

function ForkOK() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{display:'block'}}>
      <circle cx="12" cy="12" r="11" fill="#fff" stroke="#1a1300" strokeWidth="1.4"/>
      <path d="M9 5 V11 M11 5 V11 M9 11 H11 V19 H9 Z M13 5 C 16 6, 16 10, 13 11 V19 H15 V11" fill="none" stroke="#1a1300" strokeWidth="1.2"/>
    </svg>
  );
}

function Recycle() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{display:'block'}}>
      <path d="M5 13 L8 8 L11 13 Z M13 8 L19 8 L16 13 Z M8 17 L16 17 L12 22 Z" fill="none" stroke="#1a1300" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M8 8 L12 5 L16 8 M19 13 L16 17 L13 14 M11 13 L8 17 L5 14" fill="none" stroke="#1a1300" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
}

function E({ k, children, className }) {
  // Editable text that remembers what was typed (per label, per field).
  const id = useContext(LabelId);
  const onChange = useContext(Changed);
  const def = Array.isArray(children) ? children.join("") : children == null ? "" : String(children);
  const saved = store.get(id, k);
  const value = saved != null ? saved : def;
  return (
    <span
      key={id + k + value}
      className={className}
      contentEditable={EDIT_MODE}
      suppressContentEditableWarning={true}
      spellCheck={false}
      onBlur={(e) => {
        const t = (e.currentTarget.innerText || "").replace(/\s+/g, " ").trim();
        if (t === value) return;
        if (t === def) store.del(id, k); else store.set(id, k, t);
        onChange();
      }}
      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }}
    >
      {value}
    </span>
  );
}

function Label({ family, product, date = todayVN }) {
  const isEpoxy = family === "EPOXY";
  return (
    <div className={`label ${isEpoxy ? "epoxy" : ""}`} lang="vi">
      <div className="top-bar no-edit" />

      <div className="logo-row">
        <div className="logo-mark no-edit" />
        <div className="logo-text">
          <span className="wm"><E k="wm">TOUCHSTONE</E></span>
          <span className="tag"><E k="tag">Professional Building Material Manufacturer</E></span>
        </div>
      </div>

      <div className="family-row">
        <div className="family">
          TOUCHSTONE&nbsp;&nbsp;<E k="family">{isEpoxy ? "EPOXY" : "PU"}</E>
        </div>
        <div className="madein"><E k="madein">MADE IN TAIWAN</E></div>
      </div>

      <div className="panel">
        <div className="desc"><E k="desc">{product.desc}</E></div>
        <div className="code"><E k="code">{product.code}</E></div>
        {product.ratio && (
          <div className="ratio"><E k="ratio">{product.ratio}</E></div>
        )}
      </div>

      <div className="right">
        {product.color && (
          <div className="color">
            {product.color.split(" ").map((w, i) => (
              <div key={i}><E k={"color" + i}>{w}</E></div>
            ))}
          </div>
        )}
        {product.part && (
          <div className="part">
            PART <span className="big"><E k="part">{product.part}</E></span>
          </div>
        )}
        <div className="weight">
          <E k="weight">{product.weight}</E><span className="unit"> Kg</span>
        </div>
      </div>

      <div className="footer">
        <div className="warning no-edit">
          <div className="w-label">Warning</div>
          <div className="w-pics">
            <span className="ghs"><GHSFlame/></span>
            <span className="ghs"><GHSWarn/></span>
            <span className="ghs"><GHSHealth/></span>
          </div>
        </div>
        <div className="made-stamp">
          <div className="top">Xuất xứ</div>
          <div className="box">
            <E k="stamp1">MADE IN</E><br/><E k="stamp2">TAIWAN</E>
          </div>
        </div>
        <div className="addrs">
          <div className="l1">
            Nhà sản xuất: <E k="mfg">YU TAI PAINT CO., LTD.</E>
          </div>
          <div>ĐC: <E k="mfgaddr">No. 18, Ln. 949, Datong Rd., Guishan Dist., Taoyuan City 33348, Taiwan (R.O.C.)</E></div>
          <div>Nhập khẩu và phân phối bởi: <E k="dist">CÔNG TY TNHH SƠN TOUCHSTONE</E></div>
          <div>ĐC: <E k="distaddr1">Tầng 14, Tháp 1, Tòa Nhà Saigon Centre, 65 Lê Lợi,</E></div>
          <div><E k="distaddr2">P. Bến Nghé, Q. 1, TP. Hồ Chí Minh, Việt Nam</E></div>
        </div>
        <div className="right-fine">
          <div className="ok-food">
            <span><E k="food">Cấm sử dụng trong thực phẩm</E></span>
            <span className="pic no-edit"><ForkOK/></span>
          </div>
          <div>Thời hạn sử dụng: <E k="shelf">2 năm</E></div>
          <div>Ngày sản xuất: <E k="date">{date}</E></div>
          <div style={{display:'flex', justifyContent:'flex-end', marginTop:2}}>
            <span className="recycle no-edit"><Recycle/></span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LabelCell({ id, family, product }) {
  return (
    <LabelId.Provider value={id}>
      <div className="label-cell">
        <div className="label-scale"><Label family={family} product={product} /></div>
        <div className="label-meta">
          <span>{tx("cell")}</span>
          <span className="qty"><E k="qty">{product.qty}</E></span>
        </div>
      </div>
    </LabelId.Provider>
  );
}

function App() {
  const [rev, setRev] = useState(0);
  const [armed, setArmed] = useState(false);
  // Fit the 16 × 10 cm labels to narrow screens (print is always 1:1).
  useEffect(() => {
    const fit = () => {
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const pad = vw <= 720 ? 32 : 64;
      const s = Math.min(1, (vw - pad) / 640);
      document.documentElement.style.setProperty("--s", String(Math.max(0.3, s)));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  useEffect(() => {
    if (!armed) return undefined;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);
  const n = store.count();
  return (
    <Changed.Provider value={() => setRev((x) => x + 1)}>
      <header className="page-head" lang={BCP[UI_LANG]}>
        <nav className="page-nav">
          <a className="btn btn--ghost" href="index.html#templates">{tx("back")}</a>
          <span className="page-nav__r">
            {n > 0 && <span className="edited">{tx("edited").replace("{n}", n)}</span>}
            {n > 0 && (
              <button type="button" className={"btn btn--ghost" + (armed ? " is-armed" : "")}
                onClick={() => { if (armed) { store.clear(); setArmed(false); setRev((x) => x + 1); } else setArmed(true); }}
                onBlur={() => setArmed(false)}>
                {armed ? tx("confirm") : tx("reset")}
              </button>
            )}
            <button type="button" className="btn" onClick={() => window.print()}>{tx("print")}</button>
          </span>
        </nav>
        <div className="eyebrow">{tx("eyebrow")}</div>
        <h1>{tx("title")}</h1>
        <p className="sub">{tx("sub")}</p>
        <p className="meta">{tx("meta")}</p>
      </header>

      <div className="section-bar" lang={BCP[UI_LANG]}>
        <span className="tag">PU</span>
        <span className="title">{tx("pu")}</span>
        <span className="count">{tx("n7")}</span>
      </div>
      <div className="label-grid" key={"pu" + rev}>
        {PU_PRODUCTS.map((p, i) => (
          <LabelCell key={"pu-" + i} id={"pu-" + i} family="PU" product={p} />
        ))}
      </div>

      <div className="section-bar" lang={BCP[UI_LANG]}>
        <span className="tag epoxy">EPOXY</span>
        <span className="title">{tx("ep")}</span>
        <span className="count">{tx("n10")}</span>
      </div>
      <div className="label-grid" key={"ep" + rev}>
        {EPOXY_PRODUCTS.map((p, i) => (
          <LabelCell key={"ep-" + i} id={"ep-" + i} family="EPOXY" product={p} />
        ))}
      </div>
    </Changed.Provider>
  );
}

document.documentElement.lang = BCP[UI_LANG];
document.title = tx("title");
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
