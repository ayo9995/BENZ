import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

const models = [
  { id: "sedan", name: "Sedans", image: "/images/sedan" },
  { id: "suv", name: "SUVs & Wagons", image: "/images/build/suv.jpg" },
  { id: "coupe", name: "Coupes & Convertibles", image: "/images/build/coupe.jpg" },
  { id: "ev", name: "Electric Vehicles", image: "/images/build/ev.jpg" },
  { id: "amg", name: "Mercedes-AMG", image: "/images/build/amg.jpg" },
  { id: "maybach", name: "Mercedes-Maybach", image: "/images/build/maybach.jpg" },
];

const colors = [
  { id: "black", name: "Obsidian Black", hex: "#0b0b0d" },
  { id: "silver", name: "High-Tech Silver", hex: "#b9bcc1" },
  { id: "white", name: "Polar White", hex: "#f4f4f2" },
  { id: "blue", name: "Cavansite Blue", hex: "#1c3d6e" },
  { id: "red", name: "Patagonia Red", hex: "#a4161a" },
];

const interiors = ["Black Leather", "Macchiato Beige", "Espresso Brown", "Bright White"];
const wheels = ['18" Multi-Spoke', '19" AMG Twin-Spoke', '20" Aero Alloy'];

const steps = ["Model", "Color", "Interior", "Wheels", "Summary"];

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
.cc-pick { display:block; width:100%; padding:0; text-align:left; cursor:pointer; font:inherit; transition:border-color .2s, transform .2s; }
.cc-pick:hover { border-color:#8a8f94; transform:translateY(-3px); }
.cc-pick.selected { border-color:#c8ccd0; box-shadow:0 0 0 1px #c8ccd0; }
.cc-card-img img { width:100%; height:100%; object-fit:cover; display:block; }
.cc-pick-name { display:block; padding:12px 14px; font-weight:500; }
.cc-pick-text { padding:18px 16px; }
.cc-swatch { background:none; border:none; color:#b4b9be; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:8px; font-size:.85rem; }
.cc-swatch:hover { color:#eceef0; }
.cc-swatch.selected { color:#eceef0; }
.cc-dot { width:56px; height:56px; border-radius:50%; border:2px solid #3a3e42; }
.cc-swatch.selected .cc-dot { border-color:#c8ccd0; box-shadow:0 0 0 2px #0a0a0a, 0 0 0 4px #c8ccd0; }
.cc-preview { height:140px; border-radius:8px; border:1px solid #26292c; margin-bottom:16px; display:flex; align-items:flex-end; padding:10px; color:#fff; font-size:.8rem; background-size:cover; background-position:center; }
.cc-preview span { background:rgba(10,10,10,.65); padding:2px 10px; border-radius:12px; }
.cc-summary dt { font-size:.75rem; text-transform:uppercase; letter-spacing:.06em; color:#9a9fa4; margin-top:12px; }
.cc-summary dd { margin:2px 0 0; font-weight:500; }
.cc-sticky { position:sticky; top:20px; }
.btn:disabled { opacity:.4; cursor:not-allowed; }
@media (max-width: 991px) { .cc-sticky { position:static; } }
`;

const BuildYourOwn = () => {
  const [step, setStep] = useState(0);
  const [model, setModel] = useState(null);
  const [color, setColor] = useState(colors[0]);
  const [interior, setInterior] = useState(interiors[0]);
  const [wheel, setWheel] = useState(wheels[0]);

  const canContinue = step === 0 ? Boolean(model) : true;
  const isLast = step === steps.length - 1;

  const reset = () => {
    setStep(0);
    setModel(null);
    setColor(colors[0]);
    setInterior(interiors[0]);
    setWheel(wheels[0]);
  };

  return (
    <>
      <PageBanner
        title="Build Your Own"
        subtitle="Create Your Perfect Experience, Your Way."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR28XvOKCLhLpDv9WQ2CENa_Ub982BYZANm8RH_AiYpfg&s=10"
      />

      <div className="cc-page">
        <style>{styles}</style>

        {/* Intro */}
        <div className="cc-intro">
          <div className="container">
            <h2 className="cc-title mb-2">Configure Your Vehicle</h2>
            <p className="cc-soft mb-4">
              Choose each option step by step. You can go back and change anything.
            </p>
            <div className="d-flex flex-wrap gap-2" role="tablist">
              {steps.map((s, i) => (
                <button
                  key={s}
                  role="tab"
                  aria-selected={i === step}
                  className={`cc-chip ${i === step ? "active" : ""}`}
                  onClick={() => (i === 0 || model) && setStep(i)}
                >
                  {i + 1}. {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="container cc-section pb-5">
          <div className="row g-4">
            {/* Options */}
            <div className="col-12 col-lg-8">
              {step === 0 && (
                <>
                  <div className="cc-label">Choose your model</div>
                  <div className="row g-3">
                    {models.map((m) => (
                      <div className="col-6 col-md-4" key={m.id}>
                        <button
                          className={`cc-card cc-pick ${model?.id === m.id ? "selected" : ""}`}
                          onClick={() => setModel(m)}
                        >
                          <div className="cc-card-img">
                            <img src={m.image} alt={m.name} loading="lazy" />
                          </div>
                          <span className="cc-pick-name">{m.name}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <div className="cc-label">Choose your exterior color</div>
                  <div className="d-flex flex-wrap gap-4">
                    {colors.map((c) => (
                      <button
                        key={c.id}
                        className={`cc-swatch ${color.id === c.id ? "selected" : ""}`}
                        onClick={() => setColor(c)}
                      >
                        <span className="cc-dot" style={{ background: c.hex }} />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="cc-label">Choose your interior</div>
                  <div className="row g-3">
                    {interiors.map((i) => (
                      <div className="col-6 col-md-4" key={i}>
                        <button
                          className={`cc-card cc-pick ${interior === i ? "selected" : ""}`}
                          onClick={() => setInterior(i)}
                        >
                          <span className="cc-pick-text d-block">{i}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="cc-label">Choose your wheels</div>
                  <div className="row g-3">
                    {wheels.map((w) => (
                      <div className="col-6 col-md-4" key={w}>
                        <button
                          className={`cc-card cc-pick ${wheel === w ? "selected" : ""}`}
                          onClick={() => setWheel(w)}
                        >
                          <span className="cc-pick-text d-block">{w}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {step === 4 && (
                <div className="cc-cta">
                  <h3 className="h5 mb-2">Your configuration is ready</h3>
                  <p className="cc-muted mb-4">
                    Take it to a dealer for pricing and availability, or explore financing options.
                  </p>
                  <div className="d-flex flex-wrap gap-2">
                    <Link to="/find-a-dealer" className="btn btn-silver">Find a Dealer</Link>
                    <Link to="/finance-lease" className="btn btn-outline-silver">Finance &amp; Lease</Link>
                    <button className="btn btn-outline-silver" onClick={reset}>Start Over</button>
                  </div>
                </div>
              )}

              {!isLast && (
                <div className="d-flex justify-content-between gap-2 mt-4">
                  <button
                    className="btn btn-outline-silver"
                    disabled={step === 0}
                    onClick={() => setStep(step - 1)}
                  >
                    Back
                  </button>
                  <button
                    className="btn btn-silver"
                    disabled={!canContinue}
                    onClick={() => setStep(step + 1)}
                  >
                    {step === steps.length - 2 ? "View Summary" : "Continue"}
                  </button>
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="col-12 col-lg-4">
              <aside className="cc-panel cc-sticky cc-summary">
                <h3 className="h6 mb-3">Your Build</h3>
                <div
                  className="cc-preview"
                  style={{
                    backgroundColor: color.hex,
                    backgroundImage: model ? `url(${model.image})` : "none",
                  }}
                >
                  <span>{model ? model.name : "Select a model"}</span>
                </div>
                <dl className="mb-3">
                  <dt>Model</dt>
                  <dd>{model ? model.name : "Not selected"}</dd>
                  <dt>Color</dt>
                  <dd>{color.name}</dd>
                  <dt>Interior</dt>
                  <dd>{interior}</dd>
                  <dt>Wheels</dt>
                  <dd>{wheel}</dd>
                </dl>
                <Link to="/current-offers" className="btn btn-outline-silver w-100">
                  See Current Offers
                </Link>
                <p className="cc-muted mt-3 mb-0" style={{ fontSize: ".8rem" }}>
                  Options shown are examples. Final availability and pricing are confirmed by your dealer.
                </p>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BuildYourOwn;
