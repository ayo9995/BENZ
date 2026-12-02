import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Put your own image in /public/images/... or change this path.
const BANNER_IMAGE = "/images/banners/service-parts.jpg";

const partCategories = [
  { id: 1, group: "Maintenance", icon: "bi-droplet", title: "Filters & Fluids", text: "Oil, air and cabin filters, coolant and brake fluid." },
  { id: 2, group: "Maintenance", icon: "bi-lightning-charge", title: "Batteries & Electrical", text: "Batteries, bulbs, fuses and charging accessories." },
  { id: 3, group: "Performance", icon: "bi-record-circle", title: "Brakes & Tires", text: "Pads, discs, rotors and tires for every season." },
  { id: 4, group: "Performance", icon: "bi-speedometer2", title: "Suspension & Steering", text: "Shocks, springs and steering components." },
  { id: 5, group: "Accessories", icon: "bi-box-seam", title: "Roof Racks & Carriers", text: "Racks, bike carriers and cargo boxes for your vehicle." },
  { id: 6, group: "Accessories", icon: "bi-stars", title: "Floor Mats & Protection", text: "Custom-fit mats, covers and interior protection." },
];

const groups = ["All", "Maintenance", "Performance", "Accessories"];

const whyGenuine = [
  { icon: "bi-check2-circle", text: "Designed to fit your exact model" },
  { icon: "bi-shield-check", text: "Backed by a parts warranty" },
  { icon: "bi-award", text: "Built to original quality standards" },
  { icon: "bi-tools", text: "Installed by trained technicians" },
];

// SAMPLE PLANS: replace the names, inclusions and any pricing with your real service plans.
const plans = [
  {
    name: "Essential",
    summary: "Routine care to keep things running.",
    items: ["Scheduled oil service", "Fluid top-ups", "Multi-point check"],
  },
  {
    name: "Complete",
    summary: "Broader coverage for peace of mind.",
    items: ["Everything in Essential", "Brake inspection", "Filter replacement", "Priority booking"],
    featured: true,
  },
  {
    name: "Premium",
    summary: "Full-service care year-round.",
    items: ["Everything in Complete", "Wear-item coverage", "Pick-up and delivery", "Courtesy vehicle"],
  },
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
.cc-card-img { position:relative; }
.cc-card-img i.cc-big { font-size:3rem; color:#8a8f94; }
.cc-badge { position:absolute; top:12px; left:12px; border:1px solid #3a3e42; background:rgba(10,10,10,.7); color:#c8ccd0; border-radius:20px; padding:2px 10px; font-size:.75rem; }
.cc-card-body { padding:18px; display:flex; flex-direction:column; flex:1; }
.cc-card-body h3 { font-size:1.1rem; font-weight:500; margin:0 0 8px; }
.cc-perk { display:flex; align-items:center; gap:12px; color:#b4b9be; }
.cc-list li { display:flex; gap:10px; align-items:flex-start; }
.cc-list li i { color:#c8ccd0; margin-top:6px; }
.cc-plan { position:relative; }
.cc-plan.featured { border-color:#c8ccd0; }
.cc-plan .cc-flag { position:absolute; top:-11px; left:20px; background:#c8ccd0; color:#0a0a0a; border-radius:20px; padding:2px 12px; font-size:.72rem; font-weight:500; }
.cc-field label { display:block; color:#9a9fa4; font-size:.8rem; margin-bottom:6px; }
.cc-input { background:#0a0a0a; color:#eceef0; border:1px solid #3a3e42; border-radius:6px; padding:10px 14px; width:100%; }
.cc-input::placeholder { color:#7d8287; }
.cc-input:focus { outline:none; border-color:#c8ccd0; }
.cc-input.invalid { border-color:#c0504d; }
.cc-error { color:#e08a87; font-size:.78rem; margin-top:4px; }
.cc-success { text-align:center; padding:32px 12px; }
.cc-success i { font-size:2.4rem; color:#c8ccd0; }
`;

const initialForm = { name: "", contact: "", vin: "", part: "" };

const ServiceParts = () => {
  const [group, setGroup] = useState("All");
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const categories = partCategories.filter((c) => group === "All" || c.group === group);
  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (form.contact.trim().length < 5) e.contact = "Please enter a phone number or email.";
    if (!form.part.trim()) e.part = "Please describe the part you need.";
    setErrors(e);
    if (Object.keys(e).length === 0) {
      // TODO: send `form` to your backend or email service here.
      setSent(true);
    }
  };

  const reset = () => {
    setForm(initialForm);
    setErrors({});
    setSent(false);
  };

  return (
    <>
  
      <PageBanner
        title="Service Parts" 
        subtitle="Genuine Parts. Guaranteed Performance."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQew7CYu4uBTuk4RuHlwi7Yc4DRjYLgFMdERiKvZKLoQg&s=10"
        />
        
      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Keep Your Vehicle at Its Best</h2>
            <p className="cc-soft mb-0">
              Find genuine parts and accessories, choose a service plan and request what you need.
            </p>
          </div>
        </div>

        {/* Why genuine */}
        <div className="container cc-section">
          <div className="cc-panel">
            <div className="row g-3">
              {whyGenuine.map((w) => (
                <div className="col-12 col-sm-6 col-lg-3" key={w.text}>
                  <div className="cc-perk">
                    <i className={`bi ${w.icon} cc-icon`} />
                    <span>{w.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part categories */}
        <div className="container cc-section">
          <div className="cc-label">Shop by category</div>
          <div className="d-flex flex-wrap gap-2 mb-4">
            {groups.map((g) => (
              <button
                key={g}
                className={`cc-chip ${group === g ? "active" : ""}`}
                onClick={() => setGroup(g)}
              >
                {g}
              </button>
            ))}
          </div>
          <div className="row g-4">
            {categories.map((c) => (
              <div className="col-12 col-md-6 col-lg-4" key={c.id}>
                <div className="cc-card">
                  <div className="cc-card-img">
                    <span className="cc-badge">{c.group}</span>
                    <i className={`bi ${c.icon} cc-big`} />
                  </div>
                  <div className="cc-card-body">
                    <h3>{c.title}</h3>
                    <p className="cc-muted mb-3" style={{ fontSize: ".9rem" }}>{c.text}</p>
                    <a href="#request" className="cc-link mt-auto">
                      Request this part <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service plans */}
        <div className="container cc-section">
          <div className="cc-label">Service plans</div>
          <div className="row g-4">
            {plans.map((p) => (
              <div className="col-12 col-md-4" key={p.name}>
                <div className={`cc-panel cc-plan ${p.featured ? "featured" : ""}`}>
                  {p.featured && <span className="cc-flag">Most popular</span>}
                  <h3 className="h5 mb-1">{p.name}</h3>
                  <p className="cc-muted mb-3" style={{ fontSize: ".9rem" }}>{p.summary}</p>
                  <ul className="cc-list mb-4">
                    {p.items.map((i) => (
                      <li key={i}>
                        <i className="bi bi-check2" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/find-a-dealer" className={`btn btn-sm ${p.featured ? "btn-silver" : "btn-outline-silver"}`}>
                    Ask Your Dealer
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="cc-muted mt-3 mb-0" style={{ fontSize: ".8rem" }}>
            Plan details are examples. Coverage, availability and pricing are confirmed by your dealer.
          </p>
        </div>

        {/* Request a part */}
        <div className="container cc-section" id="request">
          <div className="cc-label">Request a part</div>
          <div className="cc-panel">
            {sent ? (
              <div className="cc-success">
                <i className="bi bi-check-circle" />
                <h3 className="h5 mt-3 mb-2">Request received</h3>
                <p className="cc-muted mb-4">
                  Thank you, {form.name}. Our parts team will check availability and get back to you.
                </p>
                <button className="btn btn-outline-silver" onClick={reset}>Make Another Request</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="row g-3">
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="pname">Full name</label>
                    <input id="pname" className={`cc-input ${errors.name ? "invalid" : ""}`} value={form.name} onChange={update("name")} placeholder="Your name" />
                    {errors.name && <div className="cc-error">{errors.name}</div>}
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="pcontact">Phone or email</label>
                    <input id="pcontact" className={`cc-input ${errors.contact ? "invalid" : ""}`} value={form.contact} onChange={update("contact")} placeholder="How should we reach you?" />
                    {errors.contact && <div className="cc-error">{errors.contact}</div>}
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="pvin">Vehicle model, year or VIN (optional)</label>
                    <input id="pvin" className="cc-input" value={form.vin} onChange={update("vin")} placeholder="Helps us match the right part" />
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="ppart">Part needed</label>
                    <input id="ppart" className={`cc-input ${errors.part ? "invalid" : ""}`} value={form.part} onChange={update("part")} placeholder="e.g. front brake pads" />
                    {errors.part && <div className="cc-error">{errors.part}</div>}
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-silver">Send Request</button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="container cc-section pb-5">
          <div className="cc-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h3 className="h5 mb-1">Ready to book a service?</h3>
              <p className="cc-muted mb-0">Schedule time with a trained technician at an authorized dealer.</p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/services" className="btn btn-silver">Book a Service</Link>
              <Link to="/find-a-dealer" className="btn btn-outline-silver">Find a Dealer</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceParts;
