import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Put your own image in /public/images/... or change this path.
const BANNER_IMAGE = "/images/banners/maintenance.jpg";

// GENERAL GUIDANCE ONLY: intervals vary by model, engine and driving conditions.
// Replace these with your brand's official service schedule before publishing.
const schedule = [
  {
    id: "6m",
    label: "Every 6 months",
    items: ["Engine oil and filter check", "Tire pressure and tread inspection", "Fluid level checks", "Lights and wipers check"],
  },
  {
    id: "12m",
    label: "Every year",
    items: ["Full multi-point inspection", "Brake system inspection", "Cabin air filter replacement", "Battery health test"],
  },
  {
    id: "24m",
    label: "Every 2 years",
    items: ["Brake fluid replacement", "Air filter replacement", "Wheel alignment check", "Suspension inspection"],
  },
  {
    id: "48m",
    label: "Every 4+ years",
    items: ["Coolant replacement", "Spark plug replacement (if applicable)", "Transmission service (if applicable)", "Belt and hose inspection"],
  },
];

const quickChecks = [
  { icon: "bi-record-circle", title: "Tire pressure", text: "Check monthly when tires are cold. Correct pressure improves safety, comfort and economy." },
  { icon: "bi-droplet", title: "Fluid levels", text: "Look at oil, coolant, brake and washer fluid. Top up or book a service if levels are low." },
  { icon: "bi-lightbulb", title: "Lights", text: "Walk around the vehicle and check headlights, indicators and brake lights." },
  { icon: "bi-wind", title: "Wipers", text: "Replace wiper blades that streak or squeak, so visibility stays clear in rain." },
];

const warnings = [
  { icon: "bi-exclamation-triangle", title: "Warning lights", text: "Any red warning light means you should stop safely and get advice." },
  { icon: "bi-volume-up", title: "Unusual noises", text: "Squealing, grinding or knocking can point to brake or engine issues." },
  { icon: "bi-activity", title: "Vibration or pulling", text: "Shaking or drifting to one side can mean tire, alignment or suspension problems." },
  { icon: "bi-thermometer-high", title: "Overheating or leaks", text: "Rising temperature or fluid under the car needs prompt attention." },
];

const seasons = [
  { id: "hot", label: "Hot weather", tips: ["Check coolant level and condition", "Test the air conditioning", "Inspect tires for heat wear", "Test the battery before long trips"] },
  { id: "cold", label: "Cold weather", tips: ["Check battery strength", "Use the correct washer fluid", "Check tire tread and pressure", "Inspect heater and defroster"] },
  { id: "wet", label: "Rainy season", tips: ["Replace worn wipers", "Check tire tread depth", "Test lights and brakes", "Check for water leaks in the cabin"] },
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
.cc-panel.hover { transition:border-color .2s, transform .2s; }
.cc-panel.hover:hover { border-color:#5a5f64; transform:translateY(-3px); }
.cc-timeline { border-left:1px solid #3a3e42; margin-left:6px; padding-left:22px; }
.cc-timeline li { position:relative; padding:6px 0; }
.cc-timeline li::before { content:""; position:absolute; left:-28px; top:16px; width:11px; height:11px; border-radius:50%; background:#0a0a0a; border:2px solid #c8ccd0; }
.cc-warn .cc-icon { color:#e0b36a; }
`;

const Maintenance = () => {
  const [interval, setIntervalId] = useState("6m");
  const [season, setSeason] = useState("hot");
  const current = schedule.find((s) => s.id === interval);
  const currentSeason = seasons.find((s) => s.id === season);

  return (
    <>
          <PageBanner
        title="Maintenance" 
        subtitle="Your Comfort, Our Priority.."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAsr9Y0IwDSgdcQ10C72sMQysiz8Cpl7mh9mEoHW95Ng&s=10"
        />
        

      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Keep Your Vehicle in Top Shape</h2>
            <p className="cc-soft mb-0">
              Regular care protects your safety, your comfort and your vehicle's value.
            </p>
          </div>
        </div>

        {/* Schedule */}
        <div className="container cc-section">
          <div className="cc-label">General service schedule</div>
          <div className="d-flex flex-wrap gap-2 mb-4" role="tablist">
            {schedule.map((s) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={interval === s.id}
                className={`cc-chip ${interval === s.id ? "active" : ""}`}
                onClick={() => setIntervalId(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="cc-panel">
            <h3 className="h5 mb-3">{current.label}</h3>
            <ul className="cc-list cc-timeline">
              {current.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <p className="cc-muted mt-3 mb-0" style={{ fontSize: ".8rem" }}>
            General guidance only. Service intervals vary by model, engine and how you drive. Follow your owner's manual or service indicator, and confirm with your dealer.
          </p>
        </div>

        {/* Quick checks */}
        <div className="container cc-section">
          <div className="cc-label">Quick checks you can do yourself</div>
          <div className="row g-4">
            {quickChecks.map((c) => (
              <div className="col-12 col-sm-6 col-lg-3" key={c.title}>
                <div className="cc-panel hover">
                  <i className={`bi ${c.icon} cc-icon`} />
                  <h3 className="h6 mt-3 mb-2">{c.title}</h3>
                  <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Seasonal */}
        <div className="container cc-section">
          <div className="cc-label">Seasonal care</div>
          <div className="d-flex flex-wrap gap-2 mb-4" role="tablist">
            {seasons.map((s) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={season === s.id}
                className={`cc-chip ${season === s.id ? "active" : ""}`}
                onClick={() => setSeason(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="cc-panel">
            <ul className="cc-list">
              {currentSeason.tips.map((t) => (
                <li key={t}>
                  <i className="bi bi-check2" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Warning signs */}
        <div className="container cc-section">
          <div className="cc-label">Signs your vehicle needs attention</div>
          <div className="row g-4">
            {warnings.map((w) => (
              <div className="col-12 col-sm-6 col-lg-3" key={w.title}>
                <div className="cc-panel cc-warn">
                  <i className={`bi ${w.icon} cc-icon`} />
                  <h3 className="h6 mt-3 mb-2">{w.title}</h3>
                  <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="container cc-section pb-5">
          <div className="cc-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h3 className="h5 mb-1">Time for a service?</h3>
              <p className="cc-muted mb-0">Book with a trained technician at an authorized dealer.</p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/services" className="btn btn-silver">Book a Service</Link>
              <Link to="/service-parts" className="btn btn-outline-silver">Service &amp; Parts</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Maintenance;
