import React from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Put your own image in /public/images/... or change this path.
const BANNER_IMAGE = "/images/banners/our-story.jpg";

// SAMPLE CONTENT: this page is about YOUR business. Replace every figure, date, milestone
// and value below with your real story. Nothing here is a statement of fact.
const stats = [
  { value: "00+", label: "Years of experience" },
  { value: "0,000+", label: "Happy customers" },
  { value: "00", label: "Team members" },
  { value: "00", label: "Locations" },
];

const values = [
  { icon: "bi-gem", title: "Excellence", text: "We hold every detail of the experience to the highest standard." },
  { icon: "bi-people", title: "Customer First", text: "We listen, advise honestly and put your needs at the center." },
  { icon: "bi-shield-check", title: "Integrity", text: "We are transparent about pricing, process and promises." },
  { icon: "bi-lightbulb", title: "Innovation", text: "We keep improving how we serve and what we offer." },
];

const timeline = [
  { year: "Year", title: "Our beginning", text: "Describe how and why your business started." },
  { year: "Year", title: "Growing the team", text: "Describe an early milestone, a new location or a major partnership." },
  { year: "Year", title: "A new chapter", text: "Describe a turning point, such as expanding services or opening a showroom." },
  { year: "Today", title: "Looking ahead", text: "Describe where you are now and where you are heading." },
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
.cc-story-img { min-height:280px; border-radius:10px; border:1px solid #26292c; background:#1b1e21; display:flex; align-items:center; justify-content:center; overflow:hidden; }
.cc-story-img img { width:100%; height:100%; object-fit:cover; display:block; }
.cc-story-img i { font-size:3.5rem; color:#5a5f64; }
.cc-stat { text-align:center; }
.cc-stat .cc-num { font-size:2.2rem; font-weight:500; color:#fff; line-height:1.1; }
.cc-panel.hover { transition:border-color .2s, transform .2s; }
.cc-panel.hover:hover { border-color:#5a5f64; transform:translateY(-3px); }
.cc-tl { position:relative; margin-left:8px; padding-left:28px; border-left:1px solid #3a3e42; }
.cc-tl-item { position:relative; padding-bottom:28px; }
.cc-tl-item:last-child { padding-bottom:0; }
.cc-tl-item::before { content:""; position:absolute; left:-35px; top:6px; width:13px; height:13px; border-radius:50%; background:#0a0a0a; border:2px solid #c8ccd0; }
.cc-tl-year { color:#c8ccd0; font-size:.85rem; letter-spacing:.06em; text-transform:uppercase; }
`;

const OurStory = () => {
  return (
    <>
     <PageBanner
        title="Our story" 
        subtitle="Discover the Journey That Brings Us Together."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbLQ7rUoEbx7Qk2TJqnUEy2jo9SuUzM_vH4KeNaL-BIg&s=10"
        />
        

      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-12 col-lg-6">
                <h2 className="cc-title mb-3">Who We Are</h2>
                <p className="cc-soft mb-3">
                  Write a short introduction to your business here: who you are, what you do and what makes
                  your approach different.
                </p>
                <p className="cc-soft mb-0">
                  Add a second paragraph about your mission and the experience you want every customer to have.
                </p>
              </div>
              <div className="col-12 col-lg-6">
                <div className="cc-story-img">
                  {/* Replace with a real photo of your team, showroom or building. */}
                  <i className="bi bi-image" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="container cc-section">
          <div className="cc-panel">
            <div className="row g-4">
              {stats.map((s) => (
                <div className="col-6 col-lg-3" key={s.label}>
                  <div className="cc-stat">
                    <div className="cc-num">{s.value}</div>
                    <div className="cc-muted" style={{ fontSize: ".85rem" }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="container cc-section">
          <div className="cc-label">What we stand for</div>
          <div className="row g-4">
            {values.map((v) => (
              <div className="col-12 col-sm-6 col-lg-3" key={v.title}>
                <div className="cc-panel hover">
                  <i className={`bi ${v.icon} cc-icon`} />
                  <h3 className="h6 mt-3 mb-2">{v.title}</h3>
                  <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="container cc-section">
          <div className="cc-label">Our journey</div>
          <div className="cc-panel">
            <div className="cc-tl">
              {timeline.map((t, i) => (
                <div className="cc-tl-item" key={i}>
                  <div className="cc-tl-year">{t.year}</div>
                  <h3 className="h6 mt-1 mb-1">{t.title}</h3>
                  <p className="cc-muted mb-0" style={{ fontSize: ".9rem" }}>{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="container cc-section pb-5">
          <div className="cc-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h3 className="h5 mb-1">Be part of what comes next</h3>
              <p className="cc-muted mb-0">Meet us at a dealer, or explore opportunities to join the team.</p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/careers" className="btn btn-silver">View Careers</Link>
              <Link to="/contact-us" className="btn btn-outline-silver">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OurStory;
