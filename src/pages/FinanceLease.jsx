import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Put your own image in /public/images/... or change this path.
const BANNER_IMAGE = "/images/banners/finance.jpg";

const comparison = [
  {
    title: "Finance",
    icon: "bi-bank",
    points: [
      "You own the vehicle at the end of the term",
      "No mileage limits",
      "Build equity as you pay",
      "Customize freely",
    ],
  },
  {
    title: "Lease",
    icon: "bi-key",
    points: [
      "Lower monthly payments",
      "Drive a new model every few years",
      "Warranty typically covers the term",
      "Mileage limits and wear charges apply",
    ],
  },
];

const faqs = [
  {
    q: "What is the difference between financing and leasing?",
    a: "Financing is a loan toward owning the vehicle. Leasing is paying to use a vehicle for a set term, then returning it or buying it out.",
  },
  {
    q: "What do I need to apply?",
    a: "Typically a valid ID, proof of income and proof of address. Your dealer will confirm exactly what is required.",
  },
  {
    q: "Can I use a trade-in as my down payment?",
    a: "Yes. Your trade-in value can reduce the amount you finance or lease. Your dealer can appraise it for you.",
  },
  {
    q: "Is the estimator a quote?",
    a: "No. It gives a rough idea only. Actual payments depend on credit approval, taxes, fees and current rates.",
  },
];

const money = (n) =>
  isFinite(n) && n > 0
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
    : "$0";

const toNum = (v) => {
  const n = parseFloat(v);
  return isNaN(n) || n < 0 ? 0 : n;
};

const styles = `
.cc-page { background:#0a0a0a; color:#eceef0; }
.cc-section { padding:44px 0 8px; }
.cc-label { color:#9a9fa4; font-size:.85rem; margin-bottom:14px; }
.cc-muted { color:#9a9fa4; }
.cc-soft { color:#b4b9be; }
.cc-icon { color:#c8ccd0; font-size:1.4rem; }
.cc-intro { background:#121416; border-bottom:1px solid #26292c; padding:44px 0 36px; }
.cc-title { font-size:2rem; font-weight:500; }
.btn-silver { background:#c8ccd0; color:#0a0a0a; border:1px solid #c8ccd0; font-weight:500; }
.btn-silver:hover { background:#dfe2e5; color:#0a0a0a; }
.btn-outline-silver { background:transparent; color:#eceef0; border:1px solid #5a5f64; }
.btn-outline-silver:hover { background:#c8ccd0; color:#0a0a0a; }
.cc-chip { background:transparent; color:#b4b9be; border:1px solid #3a3e42; border-radius:20px; padding:5px 16px; font-size:.85rem; cursor:pointer; }
.cc-chip:hover { border-color:#c8ccd0; color:#eceef0; }
.cc-chip.active { background:#c8ccd0; color:#0a0a0a; border-color:#c8ccd0; }
.cc-card { background:#121416; border:1px solid #26292c; border-radius:10px; overflow:hidden; height:100%; color:#eceef0; }
.cc-card-img { height:120px; background:#1b1e21; display:flex; align-items:center; justify-content:center; }
.cc-card-img i { font-size:3rem; color:#5a5f64; }
.cc-link { color:#c8ccd0; text-decoration:none; font-size:.9rem; }
.cc-link:hover { color:#fff; text-decoration:underline; }
.cc-panel { background:#121416; border:1px solid #26292c; border-radius:10px; padding:20px; height:100%; }
.cc-list { list-style:none; padding:0; margin:0; color:#b4b9be; font-size:.9rem; line-height:2; }
.cc-cta { background:#121416; border:1px solid #26292c; border-radius:12px; padding:24px; }

/* extras for this page */
.cc-field label { display:block; color:#9a9fa4; font-size:.8rem; margin-bottom:6px; }
.cc-input { background:#0a0a0a; color:#eceef0; border:1px solid #3a3e42; border-radius:6px; padding:10px 14px; width:100%; }
.cc-input:focus { outline:none; border-color:#c8ccd0; }
.cc-result { background:#0a0a0a; border:1px solid #26292c; border-radius:10px; padding:24px; text-align:center; }
.cc-amount { font-size:2.6rem; font-weight:500; color:#fff; line-height:1.1; }
.cc-list li { display:flex; gap:10px; align-items:flex-start; line-height:1.6; padding:4px 0; }
.cc-list li i { color:#c8ccd0; margin-top:3px; }
.cc-faq { border-bottom:1px solid #26292c; }
.cc-faq button { background:none; border:none; color:#eceef0; width:100%; text-align:left; padding:16px 0; display:flex; justify-content:space-between; align-items:center; gap:12px; cursor:pointer; font-size:1rem; }
.cc-faq button i { color:#c8ccd0; }
.cc-faq p { color:#b4b9be; font-size:.9rem; margin:0 0 16px; line-height:1.7; }
`;

const FinanceLease = () => {
  const [mode, setMode] = useState("Finance");
  const [price, setPrice] = useState("60000");
  const [down, setDown] = useState("6000");
  const [term, setTerm] = useState("60");
  const [apr, setApr] = useState("5");
  const [residual, setResidual] = useState("60");
  const [openFaq, setOpenFaq] = useState(0);

  const p = toNum(price);
  const d = Math.min(toNum(down), p);
  const n = Math.max(1, Math.round(toNum(term)));
  const rate = toNum(apr);

  let monthly = 0;
  if (mode === "Finance") {
    const principal = p - d;
    const r = rate / 100 / 12;
    monthly = r === 0 ? principal / n : (principal * r) / (1 - Math.pow(1 + r, -n));
  } else {
    const cap = p - d;
    const res = p * (Math.min(toNum(residual), 100) / 100);
    const moneyFactor = rate / 2400;
    monthly = (cap - res) / n + (cap + res) * moneyFactor;
  }

  const termOptions = mode === "Finance" ? ["36", "48", "60", "72"] : ["24", "36", "48"];

  const switchMode = (m) => {
    setMode(m);
    setTerm(m === "Finance" ? "60" : "36");
  };

  return (
    <>
            <PageBanner
        title="Finance Lease" 
        subtitle="Flexible Financing Solutions Designed to Make Your Next Move Easier."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8yqS7BzZkxkNq05QZxpAVJ5EN2wuXto-r-BR0B9RH0A&s=100"
        />

      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Choose How You Drive</h2>
            <p className="cc-soft mb-0">
              Compare financing and leasing, then estimate your monthly payment.
            </p>
          </div>
        </div>

        {/* Compare */}
        <div className="container cc-section">
          <div className="cc-label">Finance vs. Lease</div>
          <div className="row g-4">
            {comparison.map((c) => (
              <div className="col-12 col-md-6" key={c.title}>
                <div className="cc-panel">
                  <i className={`bi ${c.icon} cc-icon`} />
                  <h3 className="h5 mt-2 mb-3">{c.title}</h3>
                  <ul className="cc-list">
                    {c.points.map((pt) => (
                      <li key={pt}>
                        <i className="bi bi-check2" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Estimator */}
        <div className="container cc-section">
          <div className="cc-label">Payment estimator</div>
          <div className="cc-panel">
            <div className="d-flex gap-2 mb-4">
              {["Finance", "Lease"].map((m) => (
                <button
                  key={m}
                  className={`cc-chip ${mode === m ? "active" : ""}`}
                  onClick={() => switchMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="row g-4">
              <div className="col-12 col-lg-7">
                <div className="row g-3">
                  <div className="col-12 col-sm-6 cc-field">
                    <label htmlFor="price">Vehicle price ($)</label>
                    <input id="price" className="cc-input" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} />
                  </div>
                  <div className="col-12 col-sm-6 cc-field">
                    <label htmlFor="down">Down payment ($)</label>
                    <input id="down" className="cc-input" type="number" min="0" value={down} onChange={(e) => setDown(e.target.value)} />
                  </div>
                  <div className="col-12 col-sm-6 cc-field">
                    <label htmlFor="term">Term (months)</label>
                    <select id="term" className="cc-input" value={term} onChange={(e) => setTerm(e.target.value)}>
                      {termOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12 col-sm-6 cc-field">
                    <label htmlFor="apr">{mode === "Finance" ? "Interest rate (APR %)" : "Rate (APR equivalent %)"}</label>
                    <input id="apr" className="cc-input" type="number" min="0" step="0.1" value={apr} onChange={(e) => setApr(e.target.value)} />
                  </div>
                  {mode === "Lease" && (
                    <div className="col-12 col-sm-6 cc-field">
                      <label htmlFor="residual">Residual value (% of price)</label>
                      <input id="residual" className="cc-input" type="number" min="0" max="100" value={residual} onChange={(e) => setResidual(e.target.value)} />
                    </div>
                  )}
                </div>
              </div>

              <div className="col-12 col-lg-5">
                <div className="cc-result">
                  <div className="cc-label mb-2">Estimated monthly payment</div>
                  <div className="cc-amount">{money(monthly)}</div>
                  <div className="cc-muted mt-2" style={{ fontSize: ".85rem" }}>
                    over {n} months &middot; {mode.toLowerCase()}
                  </div>
                </div>
              </div>
            </div>

            <p className="cc-muted mt-4 mb-0" style={{ fontSize: ".8rem" }}>
              Estimate only, not an offer. Actual payments depend on credit approval, taxes, fees and current rates.
              Confirm details with your dealer.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="container cc-section">
          <div className="cc-label">Frequently asked questions</div>
          <div className="cc-panel">
            {faqs.map((f, i) => (
              <div className="cc-faq" key={f.q} style={i === faqs.length - 1 ? { borderBottom: "none" } : undefined}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  <span>{f.q}</span>
                  <i className={`bi ${openFaq === i ? "bi-dash" : "bi-plus"}`} />
                </button>
                {openFaq === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="container cc-section pb-5">
          <div className="cc-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h3 className="h5 mb-1">Talk to a finance specialist</h3>
              <p className="cc-muted mb-0">Your dealer can review your options and get you approved.</p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/find-a-dealer" className="btn btn-silver">Find a Dealer</Link>
              <Link to="/current-offers" className="btn btn-outline-silver">Current Offers</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FinanceLease;
