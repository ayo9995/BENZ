import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Put your own image in /public/images/... or change this path.
const BANNER_IMAGE = "/images/banners/warranty.jpg";

// SAMPLE TERMS: warranty terms are legally binding. Replace every term, duration and
// exclusion below with your real warranty wording before publishing.
const coverage = [
  {
    id: "new",
    label: "New Vehicle",
    icon: "bi-car-front",
    term: "X years / XX,000 miles",
    summary: "Coverage for defects in materials and workmanship on a new vehicle.",
    covered: ["Engine and transmission components", "Electrical and electronic systems", "Steering and suspension parts", "Safety systems"],
    notCovered: ["Routine maintenance and wear items", "Damage from accidents or misuse", "Cosmetic wear over time"],
  },
  {
    id: "cpo",
    label: "Certified Pre-Owned",
    icon: "bi-patch-check",
    term: "X years / XX,000 miles",
    summary: "Added coverage on certified pre-owned vehicles after the original warranty.",
    covered: ["Major mechanical components", "Electrical and electronic systems", "Roadside assistance", "Certified inspection items"],
    notCovered: ["Routine maintenance and wear items", "Damage from accidents or misuse", "Modifications not approved by the dealer"],
  },
  {
    id: "extended",
    label: "Extended",
    icon: "bi-shield-plus",
    term: "Flexible terms",
    summary: "Optional protection that continues coverage after the standard warranty ends.",
    covered: ["Selected mechanical components", "Selected electrical systems", "Rental car assistance", "Transferable to a new owner"],
    notCovered: ["Routine maintenance and wear items", "Pre-existing conditions", "Damage from accidents or misuse"],
  },
];

const claimSteps = [
  { icon: "bi-telephone", title: "Contact your dealer", text: "Tell them about the issue and share your vehicle details." },
  { icon: "bi-search", title: "Inspection", text: "A technician inspects the vehicle and confirms the cause." },
  { icon: "bi-check2-circle", title: "Coverage review", text: "The dealer confirms whether the repair is covered." },
  { icon: "bi-wrench-adjustable", title: "Repair", text: "Covered repairs are completed by trained technicians." },
];

const faqs = [
  { q: "Does the warranty transfer if I sell my vehicle?", a: "Many warranties transfer to the next owner. Check your warranty booklet or ask your dealer about transfer terms for your coverage." },
  { q: "Will using an independent garage void my warranty?", a: "Routine maintenance can often be done elsewhere, but keep records. Work that causes damage may not be covered. Ask your dealer for the terms that apply to you." },
  { q: "What should I keep to support a claim?", a: "Keep your service records, purchase documents and warranty booklet. These help confirm your coverage and maintenance history." },
  { q: "Are tires and brake pads covered?", a: "Wear items such as tires and brake pads are typically not covered, though defects may be. Your warranty booklet lists the exact exclusions." },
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
.cc-list li i { margin-top:6px; }
.cc-list.yes li i { color:#c8ccd0; }
.cc-list.no li i { color:#7d8287; }
.cc-term { display:inline-block; border:1px solid #3a3e42; border-radius:20px; padding:4px 14px; color:#eceef0; font-size:.85rem; margin-bottom:14px; }
.cc-step-num { display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; border:1px solid #5a5f64; color:#c8ccd0; font-size:.8rem; margin-bottom:10px; }
.cc-faq { border-bottom:1px solid #26292c; }
.cc-faq:last-child { border-bottom:none; }
.cc-faq button { background:none; border:none; color:#eceef0; width:100%; text-align:left; padding:16px 0; display:flex; justify-content:space-between; align-items:center; gap:12px; cursor:pointer; font-size:1rem; }
.cc-faq button i { color:#c8ccd0; }
.cc-faq p { color:#b4b9be; font-size:.9rem; margin:0 0 16px; line-height:1.7; }
`;

const Warranty = () => {
  const [active, setActive] = useState("new");
  const [openFaq, setOpenFaq] = useState(0);
  const plan = coverage.find((c) => c.id === active);

  return (
    <>
         <PageBanner
        title="Warranty" 
        subtitle="Our Promise of Quality, Reliability, and Peace of Mind."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtdpDl-WrHv6MBfHZFTXQ9jhJvoNhQUFMLb_YyGxFXTQ&s=10"
        />

      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Drive with Peace of Mind</h2>
            <p className="cc-soft mb-0">
              See what each type of warranty covers, how to make a claim and answers to common questions.
            </p>
          </div>
        </div>

        {/* Coverage */}
        <div className="container cc-section">
          <div className="cc-label">Coverage types</div>
          <div className="d-flex flex-wrap gap-2 mb-4" role="tablist">
            {coverage.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === c.id}
                className={`cc-chip ${active === c.id ? "active" : ""}`}
                onClick={() => setActive(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="cc-panel">
            <div className="d-flex align-items-center gap-3 mb-2">
              <i className={`bi ${plan.icon} cc-icon`} />
              <h3 className="h5 mb-0">{plan.label} Warranty</h3>
            </div>
            <span className="cc-term">{plan.term}</span>
            <p className="cc-soft mb-4">{plan.summary}</p>

            <div className="row g-4">
              <div className="col-12 col-md-6">
                <div className="cc-label">Typically covered</div>
                <ul className="cc-list yes">
                  {plan.covered.map((i) => (
                    <li key={i}><i className="bi bi-check2" /><span>{i}</span></li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <div className="cc-label">Typically not covered</div>
                <ul className="cc-list no">
                  {plan.notCovered.map((i) => (
                    <li key={i}><i className="bi bi-x" /><span>{i}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p className="cc-muted mt-3 mb-0" style={{ fontSize: ".8rem" }}>
            Summary only. Full terms, conditions and exclusions are set out in your warranty booklet and confirmed by your dealer.
          </p>
        </div>

        {/* Claim steps */}
        <div className="container cc-section">
          <div className="cc-label">How to make a claim</div>
          <div className="row g-4">
            {claimSteps.map((s, i) => (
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

        {/* FAQ */}
        <div className="container cc-section">
          <div className="cc-label">Warranty questions</div>
          <div className="cc-panel">
            {faqs.map((f, i) => (
              <div className="cc-faq" key={f.q}>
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
              <h3 className="h5 mb-1">Questions about your coverage?</h3>
              <p className="cc-muted mb-0">Your dealer or our support team can explain what applies to your vehicle.</p>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/find-a-dealer" className="btn btn-silver">Find a Dealer</Link>
              <Link to="/owner-support" className="btn btn-outline-silver">Owner Support</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Warranty;
