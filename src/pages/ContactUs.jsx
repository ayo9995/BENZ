import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";


// SAMPLE DATA: replace with your real contact details.
const contactMethods = [
  { icon: "bi-telephone", title: "Call Us", lines: ["+1 (555) 010-0100", "Mon–Fri, 8:00 – 18:00"] },
  { icon: "bi-envelope", title: "Email Us", lines: ["hello@yourdomain.com", "We reply within 1 business day"] },
  { icon: "bi-geo-alt", title: "Visit Us", lines: ["123 Main Street", "Your City, Your Country"] },
  { icon: "bi-clock", title: "Opening Hours", lines: ["Mon–Sat: 9:00 – 18:00", "Sunday: Closed"] },
];

const topics = [
  "General enquiry",
  "Sales & test drives",
  "Finance & lease",
  "Service & parts",
  "Warranty",
  "Careers",
  "Other",
];

const helpLinks = [
  { icon: "bi-geo-alt", title: "Find a Dealer", to: "/find-a-dealer" },
  { icon: "bi-tools", title: "Book a Service", to: "/services" },
  { icon: "bi-life-preserver", title: "Owner Support", to: "/owner-support" },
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
.cc-field label { display:block; color:#9a9fa4; font-size:.8rem; margin-bottom:6px; }
.cc-input { background:#0a0a0a; color:#eceef0; border:1px solid #3a3e42; border-radius:6px; padding:10px 14px; width:100%; }
.cc-input::placeholder { color:#7d8287; }
.cc-input:focus { outline:none; border-color:#c8ccd0; }
.cc-input.invalid { border-color:#c0504d; }
.cc-error { color:#e08a87; font-size:.78rem; margin-top:4px; }
.cc-success { text-align:center; padding:32px 12px; }
.cc-success i { font-size:2.4rem; color:#c8ccd0; }
.cc-help { display:flex; align-items:center; gap:12px; padding:14px 0; border-bottom:1px solid #26292c; text-decoration:none; color:#eceef0; }
.cc-help:last-child { border-bottom:none; }
.cc-help:hover { color:#fff; }
.cc-help:hover .bi-arrow-right { transform:translateX(4px); }
.cc-help .bi-arrow-right { margin-left:auto; color:#9a9fa4; transition:transform .2s; }
`;

const initialForm = { name: "", email: "", topic: topics[0], message: "" };
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const ContactUs = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!emailOk(form.email.trim())) e.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) e.message = "Please write a short message (at least 10 characters).";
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
        title="Contact Us" 
        subtitle="Get in touch with us — we're always happy to hear from you and assist with your enquiries."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYwGvSD2pG2MDikC5wk_AMK2232r-TcgEZ4_tT5ti61Q&s=10"
        />

      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Get in Touch</h2>
            <p className="cc-soft mb-0">
              Questions about a vehicle, an appointment or your ownership? Reach out and we will get back to you.
            </p>
          </div>
        </div>

        {/* Contact methods */}
        <div className="container cc-section">
          <div className="cc-label">Ways to reach us</div>
          <div className="row g-4">
            {contactMethods.map((m) => (
              <div className="col-12 col-sm-6 col-lg-3" key={m.title}>
                <div className="cc-panel">
                  <i className={`bi ${m.icon} cc-icon`} />
                  <h3 className="h6 mt-3 mb-2">{m.title}</h3>
                  {m.lines.map((l, i) => (
                    <div key={l} className={i === 0 ? "cc-soft" : "cc-muted"} style={{ fontSize: ".9rem" }}>
                      {l}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form + quick help */}
        <div className="container cc-section">
          <div className="row g-4">
            <div className="col-12 col-lg-8">
              <div className="cc-label">Send us a message</div>
              <div className="cc-panel">
                {sent ? (
                  <div className="cc-success">
                    <i className="bi bi-check-circle" />
                    <h3 className="h5 mt-3 mb-2">Message received</h3>
                    <p className="cc-muted mb-4">
                      Thank you, {form.name}. We will reply to {form.email} as soon as we can.
                    </p>
                    <button className="btn btn-outline-silver" onClick={reset}>Send Another Message</button>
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
                        <label htmlFor="email">Email</label>
                        <input id="email" type="email" className={`cc-input ${errors.email ? "invalid" : ""}`} value={form.email} onChange={update("email")} placeholder="you@example.com" />
                        {errors.email && <div className="cc-error">{errors.email}</div>}
                      </div>
                      <div className="col-12 cc-field">
                        <label htmlFor="topic">Topic</label>
                        <select id="topic" className="cc-input" value={form.topic} onChange={update("topic")}>
                          {topics.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-12 cc-field">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" rows="5" className={`cc-input ${errors.message ? "invalid" : ""}`} value={form.message} onChange={update("message")} placeholder="How can we help?" />
                        {errors.message && <div className="cc-error">{errors.message}</div>}
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-silver">Send Message</button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <div className="cc-label">Quick help</div>
              <div className="cc-panel">
                {helpLinks.map((h) => (
                  <Link to={h.to} className="cc-help" key={h.title}>
                    <i className={`bi ${h.icon} cc-icon`} />
                    <span>{h.title}</span>
                    <i className="bi bi-arrow-right" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="container cc-section pb-5">
          <div className="cc-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h3 className="h5 mb-1">Prefer to talk in person?</h3>
              <p className="cc-muted mb-0">Visit an authorized dealer and meet the team.</p>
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

export default ContactUs;
