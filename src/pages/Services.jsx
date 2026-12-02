import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";


const services = [
  { icon: "bi-wrench-adjustable", title: "Scheduled Maintenance", text: "Oil changes, fluid checks and manufacturer-recommended service intervals." },
  { icon: "bi-tools", title: "Repairs & Diagnostics", text: "Expert diagnosis and repair by trained technicians." },
  { icon: "bi-gear-wide-connected", title: "Genuine Parts", text: "Original parts made to fit and perform like new." },
  { icon: "bi-record-circle", title: "Tires & Wheels", text: "Tire replacement, rotation, balancing and alignment." },
  { icon: "bi-car-front", title: "Collision Repair", text: "Body and paint repair to restore your vehicle's finish." },
  { icon: "bi-droplet", title: "Detailing & Care", text: "Interior and exterior care to keep your car looking its best." },
];

const perks = [
  { icon: "bi-person-badge", text: "Factory-trained technicians" },
  { icon: "bi-shield-check", text: "Warranty-backed work" },
  { icon: "bi-calendar-check", text: "Easy online scheduling" },
  { icon: "bi-hourglass-split", text: "Transparent timelines" },
];

const serviceTypes = services.map((s) => s.title);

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
.cc-card-img i.cc-big { font-size:3rem; color:#8a8f94; }
.cc-card-body { padding:18px; display:flex; flex-direction:column; flex:1; }
.cc-card-body h3 { font-size:1.1rem; font-weight:500; margin:0 0 8px; }
.cc-perk { display:flex; align-items:center; gap:12px; color:#b4b9be; }
.cc-field label { display:block; color:#9a9fa4; font-size:.8rem; margin-bottom:6px; }
.cc-input { background:#0a0a0a; color:#eceef0; border:1px solid #3a3e42; border-radius:6px; padding:10px 14px; width:100%; }
.cc-input::placeholder { color:#7d8287; }
.cc-input:focus { outline:none; border-color:#c8ccd0; }
.cc-input.invalid { border-color:#c0504d; }
.cc-error { color:#e08a87; font-size:.78rem; margin-top:4px; }
.cc-success { text-align:center; padding:32px 12px; }
.cc-success i { font-size:2.4rem; color:#c8ccd0; }
`;

const initialForm = { name: "", phone: "", vehicle: "", service: serviceTypes[0], date: "", notes: "" };

const Services = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (form.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number.";
    if (!form.vehicle.trim()) e.vehicle = "Please tell us your vehicle.";
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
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
        title="Services" 
        subtitle="Discover the services we offer to make every experience exceptional."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzd30Pu9J_BXlv_G4YyhnUztEkMzdY_h4LKASRXtJvfw&s=10"
        />
        
      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Service Designed Around You</h2>
            <p className="cc-soft mb-0">
              From routine maintenance to complex repairs, our trained technicians look after your vehicle.
            </p>
          </div>
        </div>

        {/* Services */}
        <div className="container cc-section">
          <div className="cc-label">What we offer</div>
          <div className="row g-4">
            {services.map((s) => (
              <div className="col-12 col-md-6 col-lg-4" key={s.title}>
                <div className="cc-card">
                  <div className="cc-card-img">
                    <i className={`bi ${s.icon} cc-big`} />
                  </div>
                  <div className="cc-card-body">
                    <h3>{s.title}</h3>
                    <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{s.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Perks */}
        <div className="container cc-section">
          <div className="cc-panel">
            <div className="row g-3">
              {perks.map((p) => (
                <div className="col-12 col-sm-6 col-lg-3" key={p.text}>
                  <div className="cc-perk">
                    <i className={`bi ${p.icon} cc-icon`} />
                    <span>{p.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking */}
        <div className="container cc-section" id="book">
          <div className="cc-label">Request a service appointment</div>
          <div className="cc-panel">
            {sent ? (
              <div className="cc-success">
                <i className="bi bi-check-circle" />
                <h3 className="h5 mt-3 mb-2">Request received</h3>
                <p className="cc-muted mb-4">
                  Thank you, {form.name}. A service advisor will contact you to confirm your appointment.
                </p>
                <button className="btn btn-outline-silver" onClick={reset}>Make Another Request</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="row g-3">
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="name">Full name</label>
                    <input id="name" className={`cc-input ${errors.name ? "invalid" : ""}`} value={form.name} onChange={update("name")} placeholder="Your name" />
                    {errors.name && <div className="cc-error">{errors.name}</div>}
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="phone">Phone</label>
                    <input id="phone" type="tel" className={`cc-input ${errors.phone ? "invalid" : ""}`} value={form.phone} onChange={update("phone")} placeholder="Your phone number" />
                    {errors.phone && <div className="cc-error">{errors.phone}</div>}
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="vehicle">Vehicle (model and year)</label>
                    <input id="vehicle" className={`cc-input ${errors.vehicle ? "invalid" : ""}`} value={form.vehicle} onChange={update("vehicle")} placeholder="e.g. 2022 C-Class" />
                    {errors.vehicle && <div className="cc-error">{errors.vehicle}</div>}
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="service">Service needed</label>
                    <select id="service" className="cc-input" value={form.service} onChange={update("service")}>
                      {serviceTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="date">Preferred date</label>
                    <input id="date" type="date" className="cc-input" value={form.date} onChange={update("date")} />
                  </div>
                  <div className="col-12 cc-field">
                    <label htmlFor="notes">Notes (optional)</label>
                    <textarea id="notes" rows="3" className="cc-input" value={form.notes} onChange={update("notes")} placeholder="Tell us anything that will help" />
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-silver">Request Appointment</button>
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
              <h3 className="h5 mb-1">Need parts or warranty help?</h3>
              <p className="cc-muted mb-0">Explore parts, maintenance guidance and owner support.</p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/service-parts" className="btn btn-silver">Service &amp; Parts</Link>
              <Link to="/find-a-dealer" className="btn btn-outline-silver">Find a Dealer</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
