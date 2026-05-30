/* global React */
const { useState } = React;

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

function E({ children, className }) {
  // contentEditable wrapper that preserves the styling
  return (
    <span
      className={className}
      contentEditable="true"
      suppressContentEditableWarning={true}
      spellCheck={false}
    >
      {children}
    </span>
  );
}

function Label({ family, product, date = "10/12/2024" }) {
  const isEpoxy = family === "EPOXY";
  return (
    <div className={`label ${isEpoxy ? "epoxy" : ""}`}>
      <div className="top-bar no-edit" />

      <div className="logo-row">
        <div className="logo-mark no-edit" />
        <div className="logo-text">
          <span className="wm"><E>TOUCHSTONE</E></span>
          <span className="tag"><E>Professional Building Material Manufacturer</E></span>
        </div>
      </div>

      <div className="family-row">
        <div className="family">
          TOUCHSTONE&nbsp;&nbsp;<E>{isEpoxy ? "EPOXY" : "PU"}</E>
        </div>
        <div className="madein"><E>MADE IN TAIWAN</E></div>
      </div>

      <div className="panel">
        <div className="desc"><E>{product.desc}</E></div>
        <div className="code"><E>{product.code}</E></div>
        {product.ratio && (
          <div className="ratio"><E>{product.ratio}</E></div>
        )}
      </div>

      <div className="right">
        {product.color && (
          <div className="color">
            {product.color.split(" ").map((w, i) => (
              <div key={i}><E>{w}</E></div>
            ))}
          </div>
        )}
        {product.part && (
          <div className="part">
            PART <span className="big"><E>{product.part}</E></span>
          </div>
        )}
        <div className="weight">
          <E>{product.weight}</E><span className="unit"> Kg</span>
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
            <E>MADE IN</E><br/><E>TAIWAN</E>
          </div>
        </div>
        <div className="addrs">
          <div className="l1">
            Nhà sản xuất: <E>YU TAI PAINT CO.,LTD</E>
          </div>
          <div>ĐC: <E>No.18, Ln. 949, Datong Rd., Guishan Township, Taoyuan County 333, Taiwan (R.O.C.)</E></div>
          <div>Nhập khẩu và phân phối bởi: <E>CÔNG TY TNHH SƠN TOUCHSTONE</E></div>
          <div>ĐC: <E>Tầng 14, Tháp 1, Tòa Nhà Saigon Centre, 65 Lê Lợi,</E></div>
          <div><E>P. Bến Nghé, Q. 1, TP. Hồ Chí Minh, Việt Nam</E></div>
        </div>
        <div className="right-fine">
          <div className="ok-food">
            <span><E>Cẩm sử dụng trong thực phẩm</E></span>
            <span className="pic no-edit"><ForkOK/></span>
          </div>
          <div>Thời hạn sử dụng: <E>2 năm</E></div>
          <div>Ngày sản xuất: <E>{date}</E></div>
          <div style={{display:'flex', justifyContent:'flex-end', marginTop:2}}>
            <span className="recycle no-edit"><Recycle/></span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LabelCell({ family, product }) {
  return (
    <div className="label-cell">
      <Label family={family} product={product} />
      <div className="label-meta">
        <span>16 × 10 cm · 20 L bucket</span>
        <span className="qty"><E>{product.qty}</E></span>
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <header className="page-head">
        <div className="eyebrow">Touchstone · Packaging</div>
        <h1>20&nbsp;L Bucket Labels — Vietnam Distribution</h1>
        <p className="sub">
          Recreated faithfully from the source artwork
          (Epoxy + PU, 10 × 16 cm). Every text element is editable —
          click any field to retype it. Use the print dialog to export a
          PDF; each label prints at full physical size (16 × 10 cm).
        </p>
        <p className="meta">17 labels · 7 PU (olive) · 10 EPOXY (orange)</p>
      </header>

      <div className="section-bar">
        <span className="tag">PU</span>
        <span className="title">Polyurethane line</span>
        <span className="count">7 labels · brown system</span>
      </div>
      <div className="label-grid">
        {PU_PRODUCTS.map((p, i) => (
          <LabelCell key={"pu-"+i} family="PU" product={p} />
        ))}
      </div>

      <div className="section-bar">
        <span className="tag epoxy">EPOXY</span>
        <span className="title">Epoxy line</span>
        <span className="count">10 labels · orange system</span>
      </div>
      <div className="label-grid">
        {EPOXY_PRODUCTS.map((p, i) => (
          <LabelCell key={"ep-"+i} family="EPOXY" product={p} />
        ))}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
