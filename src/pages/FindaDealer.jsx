import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";


// SAMPLE DATA: replace with your real dealers (or load from an API).
const dealers = [
  {
    id: 1,
    name: "Sample Motors Downtown",
    address: "123 Main Street, Your City",
    phone: "+1 (555) 010-0101",
    hours: "Mon–Sat, 9:00 – 18:00",
    services: ["Sales", "Service", "Certified Pre-Owned"],
  },
  {
    id: 2,
    name: "Sample Motors Northside",
    address: "45 Harbor Road, Your City",
    phone: "+1 (555) 010-0202",
    hours: "Mon–Fri, 8:30 – 17:30",
    services: ["Sales", "Service", "EV Certified"],
  },
  {
    id: 3,
    name: "Sample Motors Airport",
    address: "9 Terminal Avenue, Your City",
    phone: "+1 (555) 010-0303",
    hours: "Mon–Sun, 8:00 – 20:00",
    services: ["Service", "Certified Pre-Owned"],
  },
  {
    id: 4,
    name: "Sample Motors Westgate",
    address: "78 Park Lane, Your City",
    phone: "+1 (555) 010-0404",
    hours: "Mon–Sat, 9:00 – 17:00",
    services: ["Sales", "EV Certified"],
  },
];

const filters = ["All", "Sales", "Service", "Certified Pre-Owned", "EV Certified"];

const reasons = [
  { icon: "bi-car-front", title: "Test Drive", text: "Experience a model in person with a product specialist." },
  { icon: "bi-tools", title: "Service & Parts", text: "Book maintenance and genuine parts at an authorized dealer." },
  { icon: "bi-patch-check", title: "Certified Pre-Owned", text: "Inspected vehicles backed by an extended warranty." },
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
.cc-input { background:#0a0a0a; color:#eceef0; border:1px solid #3a3e42; border-radius:6px; padding:10px 14px; width:100%; }
.cc-input::placeholder { color:#7d8287; }
.cc-input:focus { outline:none; border-color:#c8ccd0; }
.cc-card-body { padding:18px; }
.cc-card-body h3 { font-size:1.1rem; font-weight:500; margin:0 0 10px; }
.cc-meta { display:flex; gap:10px; align-items:flex-start; color:#b4b9be; font-size:.9rem; margin-bottom:6px; }
.cc-meta i { color:#c8ccd0; }
.cc-tags { display:flex; flex-wrap:wrap; gap:6px; margin:12px 0 16px; }
.cc-tag { border:1px solid #3a3e42; color:#9a9fa4; border-radius:20px; padding:2px 10px; font-size:.75rem; }
.cc-actions { display:flex; flex-wrap:wrap; gap:10px; align-items:center; }
.cc-empty { text-align:center; padding:40px 0; }
`;

const FindADealer = () => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const q = query.trim().toLowerCase();
  const results = dealers.filter((d) => {
    const matchesFilter = filter === "All" || d.services.includes(filter);
    const matchesQuery =
      !q || d.name.toLowerCase().includes(q) || d.address.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  return (

    <>
        <PageBanner
        title="Find a Dealer" 
        subtitle="Connect with an authorized Mercedes-Benz dealer near you and experience exceptional service, quality, and luxury."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwJG-A6hTbSBqBBbG5Fp0chjUSNm4HlJ-283ez2gWkJg&s=10"
        />
        
    <div className="cc-page">
      <style>{styles}</style>

      {/* Search */}
      <div className="cc-intro">
        <div className="container">
          <h2 className="cc-title mb-2">Locate Your Nearest Dealer</h2>
          <p className="cc-soft mb-4">Search by city, street or dealer name, then filter by what you need.</p>
          <div className="row g-2 align-items-center">
            <div className="col-12 col-md-8">
              <input
                className="cc-input"
                type="search"
                placeholder="Enter city, street or dealer name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search dealers"
              />
            </div>
            <div className="col-12 col-md-4">
              <button className="btn btn-silver w-100" onClick={() => setQuery("")}>
                Clear Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container cc-section">
        <div className="cc-label">Filter by service</div>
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
          {results.length} {results.length === 1 ? "dealer" : "dealers"} found
        </div>

        {results.length === 0 ? (
          <div className="cc-panel cc-empty">
            <i className="bi bi-geo-alt cc-icon" />
            <p className="cc-muted mt-2 mb-0">No dealers match your search. Try a different name or filter.</p>
          </div>
        ) : (
          <div className="row g-4">
            {results.map((d) => (
              <div className="col-12 col-md-6" key={d.id}>
                <div className="cc-card">
                  <div className="cc-card-body">
                    <h3>{d.name}</h3>
                    <div className="cc-meta"><i className="bi bi-geo-alt" /><span>{d.address}</span></div>
                    <div className="cc-meta"><i className="bi bi-telephone" /><span>{d.phone}</span></div>
                    <div className="cc-meta"><i className="bi bi-clock" /><span>{d.hours}</span></div>
                    <div className="cc-tags">
                      {d.services.map((s) => (
                        <span className="cc-tag" key={s}>{s}</span>
                      ))}
                    </div>
                    <div className="cc-actions">
                      <a className="btn btn-silver btn-sm" href={`tel:${d.phone.replace(/[^+\d]/g, "")}`}>
                        Call Dealer
                      </a>
                      <a
                        className="btn btn-outline-silver btn-sm"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          d.name + " " + d.address
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Get Directions
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reasons to visit */}
      <div className="container cc-section">
        <div className="cc-label">Why visit a dealer</div>
        <div className="row g-4">
          {reasons.map((r) => (
            <div className="col-12 col-md-4" key={r.title}>
              <div className="cc-panel">
                <i className={`bi ${r.icon} cc-icon`} />
                <h3 className="h6 mt-3 mb-2">{r.title}</h3>
                <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="container cc-section pb-5">
        <div className="cc-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <h3 className="h5 mb-1">Not sure where to start?</h3>
            <p className="cc-muted mb-0">Build your ideal vehicle first, then take it to your dealer.</p>
          </div>
          <div className="d-flex gap-2 flex-wrap">
            <Link to="/build-your-own" className="btn btn-silver">Build Your Own</Link>
            <Link to="/current-offers" className="btn btn-outline-silver">Current Offers</Link>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default FindADealer;
