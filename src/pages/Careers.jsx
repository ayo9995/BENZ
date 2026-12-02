import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Put your own image in /public/images/... or change this path.
const BANNER_IMAGE = "/images/banners/careers.jpg";

const perks = [
  { icon: "bi-graph-up-arrow", title: "Career Growth", text: "Training and clear paths to progress your career." },
  { icon: "bi-heart-pulse", title: "Wellbeing", text: "Support for your health and work-life balance." },
  { icon: "bi-people", title: "Great Team", text: "Work alongside passionate, supportive colleagues." },
  { icon: "bi-car-front", title: "Vehicle Benefits", text: "Employee offers on vehicles, service and parts." },
];

// SAMPLE JOBS: replace with your real vacancies (or load from an API / careers system).
const jobs = [
  {
    id: 1,
    title: "Sales Consultant",
    dept: "Sales",
    location: "Your City",
    type: "Full-time",
    summary: "Guide customers through our range, arrange test drives and help them find the right vehicle.",
    requirements: ["Customer service or sales experience", "Excellent communication skills", "Passion for vehicles"],
  },
  {
    id: 2,
    title: "Service Technician",
    dept: "Service",
    location: "Your City",
    type: "Full-time",
    summary: "Diagnose, maintain and repair vehicles to the highest standard.",
    requirements: ["Automotive technician qualification", "Experience with diagnostics", "Attention to detail"],
  },
  {
    id: 3,
    title: "Service Advisor",
    dept: "Service",
    location: "Your City",
    type: "Full-time",
    summary: "Be the link between customers and technicians, explaining work and keeping customers informed.",
    requirements: ["Customer-facing experience", "Good organization", "Technical curiosity"],
  },
  {
    id: 4,
    title: "Parts Specialist",
    dept: "Parts",
    location: "Your City",
    type: "Full-time",
    summary: "Source, manage and supply genuine parts to customers and the workshop.",
    requirements: ["Inventory experience", "Knowledge of vehicle parts", "Accuracy and organization"],
  },
  {
    id: 5,
    title: "Marketing Coordinator",
    dept: "Corporate",
    location: "Your City",
    type: "Part-time",
    summary: "Support campaigns, content and events that bring our brand to life.",
    requirements: ["Marketing or communications background", "Strong writing skills", "Social media experience"],
  },
];

const depts = ["All", ...Array.from(new Set(jobs.map((j) => j.dept)))];

const process = [
  { icon: "bi-send", title: "Apply", text: "Send your details and tell us about your interests." },
  { icon: "bi-chat-dots", title: "Conversation", text: "We get to know you and your experience." },
  { icon: "bi-person-check", title: "Interview", text: "Meet the team you may be working with." },
  { icon: "bi-hand-thumbs-up", title: "Offer", text: "We confirm details and welcome you aboard." },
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
.cc-job { border-bottom:1px solid #26292c; }
.cc-job:last-child { border-bottom:none; }
.cc-job-head { background:none; border:none; color:#eceef0; width:100%; text-align:left; padding:18px 0; display:flex; justify-content:space-between; align-items:center; gap:12px; cursor:pointer; }
.cc-job-head h3 { font-size:1.05rem; font-weight:500; margin:0 0 4px; }
.cc-job-meta { color:#9a9fa4; font-size:.8rem; display:flex; flex-wrap:wrap; gap:6px 14px; }
.cc-job-head i.cc-toggle { color:#c8ccd0; font-size:1.2rem; }
.cc-job-body { padding:0 0 20px; }
.cc-tag { border:1px solid #3a3e42; color:#9a9fa4; border-radius:20px; padding:2px 10px; font-size:.75rem; }
.cc-step-num { display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; border:1px solid #5a5f64; color:#c8ccd0; font-size:.8rem; margin-bottom:10px; }
.cc-field label { display:block; color:#9a9fa4; font-size:.8rem; margin-bottom:6px; }
.cc-input { background:#0a0a0a; color:#eceef0; border:1px solid #3a3e42; border-radius:6px; padding:10px 14px; width:100%; }
.cc-input::placeholder { color:#7d8287; }
.cc-input:focus { outline:none; border-color:#c8ccd0; }
.cc-input.invalid { border-color:#c0504d; }
.cc-error { color:#e08a87; font-size:.78rem; margin-top:4px; }
.cc-success { text-align:center; padding:32px 12px; }
.cc-success i { font-size:2.4rem; color:#c8ccd0; }
`;

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const initialForm = { name: "", email: "", position: "General application", link: "", message: "" };

const Careers = () => {
  const [dept, setDept] = useState("All");
  const [openJob, setOpenJob] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const visible = jobs.filter((j) => dept === "All" || j.dept === dept);
  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const applyFor = (title) => {
    setForm((f) => ({ ...f, position: title }));
    setSent(false);
    const el = document.getElementById("apply");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!emailOk(form.email.trim())) e.email = "Please enter a valid email address.";
    setErrors(e);
    if (Object.keys(e).length === 0) {
      // TODO: send `form` to your backend, email service or applicant tracking system here.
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
        title=" Careers" 
        subtitle="Be Part of Something Extraordinary."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe0E_z2VFyNOCq3WvmizgppbkEd81R0KpJew-v5htNRA&s=10"
        />
        

      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Join Our Team</h2>
            <p className="cc-soft mb-0">
              We are always looking for talented, motivated people. Explore our roles and find where you fit.
            </p>
          </div>
        </div>

        {/* Perks */}
        <div className="container cc-section">
          <div className="cc-label">Why work with us</div>
          <div className="row g-4">
            {perks.map((p) => (
              <div className="col-12 col-sm-6 col-lg-3" key={p.title}>
                <div className="cc-panel hover">
                  <i className={`bi ${p.icon} cc-icon`} />
                  <h3 className="h6 mt-3 mb-2">{p.title}</h3>
                  <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Jobs */}
        <div className="container cc-section">
          <div className="cc-label">Open positions</div>
          <div className="d-flex flex-wrap gap-2 mb-4">
            {depts.map((d) => (
              <button
                key={d}
                className={`cc-chip ${dept === d ? "active" : ""}`}
                onClick={() => {
                  setDept(d);
                  setOpenJob(null);
                }}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="cc-panel">
            {visible.map((j) => (
              <div className="cc-job" key={j.id}>
                <button
                  className="cc-job-head"
                  onClick={() => setOpenJob(openJob === j.id ? null : j.id)}
                  aria-expanded={openJob === j.id}
                >
                  <div>
                    <h3>{j.title}</h3>
                    <div className="cc-job-meta">
                      <span><i className="bi bi-briefcase" /> {j.dept}</span>
                      <span><i className="bi bi-geo-alt" /> {j.location}</span>
                      <span><i className="bi bi-clock" /> {j.type}</span>
                    </div>
                  </div>
                  <i className={`bi cc-toggle ${openJob === j.id ? "bi-dash" : "bi-plus"}`} />
                </button>
                {openJob === j.id && (
                  <div className="cc-job-body">
                    <p className="cc-soft" style={{ fontSize: ".9rem" }}>{j.summary}</p>
                    <div className="cc-label mb-1">What we look for</div>
                    <ul className="cc-list mb-3">
                      {j.requirements.map((r) => (
                        <li key={r}><i className="bi bi-check2" /><span>{r}</span></li>
                      ))}
                    </ul>
                    <button className="btn btn-silver btn-sm" onClick={() => applyFor(j.title)}>
                      Apply for this role
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="cc-muted mt-3 mb-0" style={{ fontSize: ".8rem" }}>
            Listings shown are examples. Do not see a fit? Send a general application below.
          </p>
        </div>

        {/* Process */}
        <div className="container cc-section">
          <div className="cc-label">Our hiring process</div>
          <div className="row g-4">
            {process.map((s, i) => (
              <div className="col-12 col-sm-6 col-lg-3" key={s.title}>
                <div className="cc-panel">
                  <span className="cc-step-num">{i + 1}</span>
                  <div><i className={`bi ${s.icon} cc-icon`} /></div>
                  <h3 className="h6 mt-2 mb-2">{s.title}</h3>
                  <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Apply */}
        <div className="container cc-section" id="apply">
          <div className="cc-label">Apply now</div>
          <div className="cc-panel">
            {sent ? (
              <div className="cc-success">
                <i className="bi bi-check-circle" />
                <h3 className="h5 mt-3 mb-2">Application received</h3>
                <p className="cc-muted mb-4">
                  Thank you, {form.name}. We will review your details and contact you at {form.email}.
                </p>
                <button className="btn btn-outline-silver" onClick={reset}>Submit Another</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="row g-3">
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="cname">Full name</label>
                    <input id="cname" className={`cc-input ${errors.name ? "invalid" : ""}`} value={form.name} onChange={update("name")} placeholder="Your name" />
                    {errors.name && <div className="cc-error">{errors.name}</div>}
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="cemail">Email</label>
                    <input id="cemail" type="email" className={`cc-input ${errors.email ? "invalid" : ""}`} value={form.email} onChange={update("email")} placeholder="you@example.com" />
                    {errors.email && <div className="cc-error">{errors.email}</div>}
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="cposition">Position</label>
                    <select id="cposition" className="cc-input" value={form.position} onChange={update("position")}>
                      <option>General application</option>
                      {jobs.map((j) => (
                        <option key={j.id}>{j.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12 col-md-6 cc-field">
                    <label htmlFor="clink">Link to CV or profile (optional)</label>
                    <input id="clink" className="cc-input" value={form.link} onChange={update("link")} placeholder="https://..." />
                  </div>
                  <div className="col-12 cc-field">
                    <label htmlFor="cmessage">Tell us about yourself (optional)</label>
                    <textarea id="cmessage" rows="4" className="cc-input" value={form.message} onChange={update("message")} placeholder="Your experience and what interests you" />
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-silver">Submit Application</button>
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
              <h3 className="h5 mb-1">Want to know us better first?</h3>
              <p className="cc-muted mb-0">Read our story or get in touch with any questions.</p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/our-story" className="btn btn-silver">Our Story</Link>
              <Link to="/contact-us" className="btn btn-outline-silver">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Careers;
