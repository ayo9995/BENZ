import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Put your own image in /public/images/... or change this path.
const BANNER_IMAGE = "/images/banners/cpo.jpg";

const benefits = [
  { icon: "bi-patch-check", title: "Multi-Point Inspection", text: "Every vehicle passes a detailed inspection before it is certified." },
  { icon: "bi-shield-check", title: "Extended Warranty", text: "Added coverage beyond the original warranty for peace of mind." },
  { icon: "bi-clock-history", title: "Vehicle History Report", text: "A clear history report is available for every certified vehicle." },
  { icon: "bi-life-preserver", title: "Roadside Assistance", text: "Help is available if you ever need it on the road." },
];

const checklist = [
  "Engine and transmission",
  "Brakes, tires and suspension",
  "Electronics and infotainment",
  "Interior and exterior condition",
  "Safety systems",
  "Road test with a technician",
];

// SAMPLE DATA: replace with your real inventory (or load from an API).
const inventory = [
  { id: 1, name: "Sample Sedan", type: "Sedans", year: 2022, miles: "18,000 mi", price: 38000, icon: "bi-car-front" },
  { id: 2, name: "Sample SUV", type: "SUVs", year: 2021, miles: "27,500 mi", price: 46000, icon: "bi-truck-front" },
  { id: 3, name: "Sample Coupe", type: "Coupes", year: 2022, miles: "12,300 mi", price: 52000, icon: "bi-car-front-fill" },
  { id: 4, name: "Sample Electric", type: "Electric", year: 2023, miles: "9,800 mi", price: 61000, icon: "bi-lightning-charge" },
  { id: 5, name: "Sample Wagon", type: "SUVs", year: 2020, miles: "34,000 mi", price: 33000, icon: "bi-truck-front" },
  { id: 6, name: "Sample Sedan Plus", type: "Sedans", year: 2023, miles: "7,200 mi", price: 49000, icon: "bi-car-front" },
];

const filters = ["All", "Sedans", "SUVs", "Coupes", "Electric"];

const priceLimits = [
  { label: "Any price", value: 0 },
  { label: "Under $40,000", value: 40000 },
  { label: "Under $50,000", value: 50000 },
  { label: "Under $60,000", value: 60000 },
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
.cc-list li { display:flex; gap:10px; align-items:flex-start; }
.cc-list li i { color:#c8ccd0; margin-top:6px; }
.cc-card { display:flex; flex-direction:column; transition:border-color .2s, transform .2s; }
.cc-card:hover { border-color:#5a5f64; transform:translateY(-3px); }
.cc-card-body { padding:18px; display:flex; flex-direction:column; flex:1; }
.cc-card-body h3 { font-size:1.1rem; font-weight:500; margin:0 0 4px; }
.cc-card-img { position:relative; }
.cc-badge { position:absolute; top:12px; left:12px; border:1px solid #3a3e42; background:rgba(10,10,10,.7); color:#c8ccd0; border-radius:20px; padding:2px 10px; font-size:.75rem; }
.cc-price { font-size:1.3rem; font-weight:500; color:#fff; }
.cc-select { background:#0a0a0a; color:#eceef0; border:1px solid #3a3e42; border-radius:6px; padding:8px 12px; }
.cc-select:focus { outline:none; border-color:#c8ccd0; }
.cc-empty { text-align:center; padding:40px 0; }
`;

const formatPrice = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const CertifiedPreOwned = () => {
  const [filter, setFilter] = useState("All");
  const [maxPrice, setMaxPrice] = useState(0);

  const results = inventory.filter(
    (v) => (filter === "All" || v.type === filter) && (maxPrice === 0 || v.price < maxPrice)
  );

  return (
    <>
        <PageBanner
        title="Certified PreOwned" 
        subtitle="Premium Quality, Trusted Performance, Exceptional Value."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScZOMjMnAhefNkYz8ZW5-r_bdCJpiP5Q7h2yHnUt5lRw&s=10"
        />
        

      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Pre-Owned, Perfected</h2>
            <p className="cc-soft mb-0">
              Each certified vehicle is carefully inspected and backed by added coverage, so you can buy with confidence.
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div className="container cc-section">
          <div className="cc-label">Why certified</div>
          <div className="row g-4">
            {benefits.map((b) => (
              <div className="col-12 col-sm-6 col-lg-3" key={b.title}>
                <div className="cc-panel">
                  <i className={`bi ${b.icon} cc-icon`} />
                  <h3 className="h6 mt-3 mb-2">{b.title}</h3>
                  <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory */}
        <div className="container cc-section">
          <div className="cc-label">Browse certified vehicles</div>
          <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center mb-4">
            <div className="d-flex flex-wrap gap-2">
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
            <select
              className="cc-select"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="Maximum price"
            >
              {priceLimits.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </div>

          <div className="cc-label">
            {results.length} {results.length === 1 ? "vehicle" : "vehicles"} found
          </div>

          {results.length === 0 ? (
            <div className="cc-panel cc-empty">
              <i className="bi bi-search cc-icon" />
              <p className="cc-muted mt-2 mb-0">No vehicles match your filters. Try a different type or price.</p>
            </div>
          ) : (
            <div className="row g-4">
              {results.map((v) => (
                <div className="col-12 col-md-6 col-lg-4" key={v.id}>
                  <div className="cc-card">
                    <div className="cc-card-img">
                      <span className="cc-badge">Certified</span>
                      <i className={`bi ${v.icon}`} />
                    </div>
                    <div className="cc-card-body">
                      <h3>{v.year} {v.name}</h3>
                      <p className="cc-muted mb-3" style={{ fontSize: ".85rem" }}>
                        {v.type} &middot; {v.miles}
                      </p>
                      <div className="cc-price mb-3">{formatPrice(v.price)}</div>
                      <div className="d-flex flex-wrap gap-2 align-items-center mt-auto">
                        <Link to="/find-a-dealer" className="btn btn-silver btn-sm">Inquire at Dealer</Link>
                        <Link to="/finance-lease" className="cc-link">Estimate payment</Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <p className="cc-muted mt-3 mb-0" style={{ fontSize: ".8rem" }}>
            Listings shown are samples. Availability, mileage and pricing are confirmed by your dealer.
          </p>
        </div>

        {/* Inspection */}
        <div className="container cc-section">
          <div className="cc-label">What we inspect</div>
          <div className="cc-panel">
            <div className="row g-3">
              <div className="col-12 col-md-5">
                <h3 className="h5 mb-2">A thorough certification process</h3>
                <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>
                  Vehicles that do not meet our standards are not certified.
                </p>
              </div>
              <div className="col-12 col-md-7">
                <ul className="cc-list">
                  {checklist.map((c) => (
                    <li key={c}>
                      <i className="bi bi-check2" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="container cc-section pb-5">
          <div className="cc-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h3 className="h5 mb-1">Find your certified match</h3>
              <p className="cc-muted mb-0">Visit a dealer to see certified vehicles and take a test drive.</p>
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

export default CertifiedPreOwned;
