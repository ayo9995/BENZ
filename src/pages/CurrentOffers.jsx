import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Put your own image in /public/images/... or change this path.
const BANNER_IMAGE = "/images/banners/offers.jpg";

// SAMPLE DATA: replace the offers, figures and dates with your real ones.
const offers = [
  {
    id: 1,
    category: "Lease",
    icon: "bi-key",
    title: "Sedan Lease Offer",
    highlight: "Low monthly payment",
    details: ["36-month term", "Example: $000 / month", "$0,000 due at signing"],
    models: "Sedans",
    ends: "Ends Dec 31, 2026",
  },
  {
    id: 2,
    category: "Finance",
    icon: "bi-percent",
    title: "Special APR Financing",
    highlight: "Reduced APR for qualified buyers",
    details: ["Up to 60 months", "Example: 0.0% APR", "Subject to credit approval"],
    models: "SUVs & Wagons",
    ends: "Ends Jan 15, 2027",
  },
  {
    id: 3,
    category: "Bonus",
    icon: "bi-gift",
    title: "Loyalty Bonus",
    highlight: "Reward for returning owners",
    details: ["Example: $0,000 bonus", "Existing owners only", "Combine with select offers"],
    models: "Select models",
    ends: "Ends Jan 31, 2027",
  },
  {
    id: 4,
    category: "Electric",
    icon: "bi-lightning-charge",
    title: "Electric Vehicle Offer",
    highlight: "Home charger credit",
    details: ["Example: $0,000 credit", "Select electric models", "Installation support"],
    models: "Electric Vehicles",
    ends: "Ends Mar 31, 2027",
  },
  {
    id: 5,
    category: "Lease",
    icon: "bi-key",
    title: "Coupe & Convertible Lease",
    highlight: "Drive open-top for less",
    details: ["36-month term", "Example: $000 / month", "$0,000 due at signing"],
    models: "Coupes & Convertibles",
    ends: "Ends Jan 31, 2027",
  },
  {
    id: 6,
    category: "Bonus",
    icon: "bi-patch-check",
    title: "Certified Pre-Owned Benefit",
    highlight: "Extended warranty included",
    details: ["Certified inspection", "Extended coverage", "Select pre-owned vehicles"],
    models: "Certified Pre-Owned",
    ends: "Ongoing",
  },
];

const filters = ["All", "Lease", "Finance", "Bonus", "Electric"];

const steps = [
  { icon: "bi-search", title: "Choose an offer", text: "Browse offers and pick the one that fits your plans." },
  { icon: "bi-car-front", title: "Pick your vehicle", text: "Build your ideal car or explore what is in stock." },
  { icon: "bi-geo-alt", title: "Visit your dealer", text: "Confirm eligibility, pricing and availability in person." },
];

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
.cc-card { display:flex; flex-direction:column; transition:border-color .2s, transform .2s; }
.cc-card:hover { border-color:#5a5f64; transform:translateY(-3px); }
.cc-card-body { padding:18px; display:flex; flex-direction:column; flex:1; }
.cc-card-body h3 { font-size:1.1rem; font-weight:500; margin:0 0 4px; }
.cc-badge { position:absolute; top:12px; left:12px; border:1px solid #3a3e42; background:rgba(10,10,10,.7); color:#c8ccd0; border-radius:20px; padding:2px 10px; font-size:.75rem; }
.cc-card-img { position:relative; }
.cc-card-img i.cc-big { font-size:3rem; color:#8a8f94; }
.cc-ends { color:#9a9fa4; font-size:.8rem; }
.cc-step-num { display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; border:1px solid #5a5f64; color:#c8ccd0; font-size:.8rem; margin-bottom:10px; }
`;

const CurrentOffers = () => {
  const [filter, setFilter] = useState("All");
  const results = offers.filter((o) => filter === "All" || o.category === filter);

  return (
    <>
        <PageBanner
        title="Current Offers" 
        subtitle="Discover exclusive deals and special promotions available for a limited time."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsvtOr_4fMocneRvZZpRcJFUl0z_shocalSolI-UQCGA&s=10"
        />

      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Offers Made for You</h2>
            <p className="cc-soft mb-0">
              Explore lease, finance and bonus offers. Filter by type to find what fits you.
            </p>
          </div>
        </div>

        {/* Offers */}
        <div className="container cc-section">
          <div className="cc-label">Offer type</div>
          <div className="d-flex flex-wrap gap-2 mb-4">
            {filters.map((f) => (
              <button
                key={f}
                className={`cc-chip ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="cc-label">
            {results.length} {results.length === 1 ? "offer" : "offers"} available
          </div>

          <div className="row g-4">
            {results.map((o) => (
              <div className="col-12 col-md-6 col-lg-4" key={o.id}>
                <div className="cc-card">
                  <div className="cc-card-img">
                    <span className="cc-badge">{o.category}</span>
                    <i className={`bi ${o.icon} cc-big`} />
                  </div>
                  <div className="cc-card-body">
                    <h3>{o.title}</h3>
                    <p className="cc-soft mb-3" style={{ fontSize: ".9rem" }}>{o.highlight}</p>
                    <ul className="cc-list mb-3">
                      {o.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <div className="cc-muted mb-1" style={{ fontSize: ".85rem" }}>Applies to: {o.models}</div>
                    <div className="cc-ends mb-3">{o.ends}</div>
                    <div className="d-flex flex-wrap gap-2 align-items-center mt-auto">
                      <Link to="/find-a-dealer" className="btn btn-silver btn-sm">Claim at Dealer</Link>
                      <Link to="/build-your-own" className="cc-link">Build yours</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How it works */}
        <div className="container cc-section">
          <div className="cc-label">How it works</div>
          <div className="row g-4">
            {steps.map((s, i) => (
              <div className="col-12 col-md-4" key={s.title}>
                <div className="cc-panel">
                  <span className="cc-step-num">{i + 1}</span>
                  <div>
                    <i className={`bi ${s.icon} cc-icon`} />
                  </div>
                  <h3 className="h6 mt-2 mb-2">{s.title}</h3>
                  <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer + CTA */}
        <div className="container cc-section pb-5">
          <div className="cc-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h3 className="h5 mb-1">Ready to take advantage?</h3>
              <p className="cc-muted mb-0">
                Offers vary by dealer and region, are subject to credit approval and may change without notice.
                Figures shown are examples.
              </p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/finance-lease" className="btn btn-silver">Finance &amp; Lease</Link>
              <Link to="/find-a-dealer" className="btn btn-outline-silver">Find a Dealer</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CurrentOffers;
