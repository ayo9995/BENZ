import React, { useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import PageBanner from "../components/PageBanner";

const styles = `
.amg-page { background:#0a0a0a; color:#eceef0; }
.amg-section { padding:44px 0 8px; }
.amg-label { color:#9a9fa4; font-size:.85rem; margin-bottom:14px; }
.amg-muted { color:#9a9fa4; }
.amg-soft { color:#b4b9be; }
.amg-icon { color:#c8ccd0; font-size:1.4rem; }
.amg-intro { background:#121416; border-bottom:1px solid #26292c; padding:44px 0 36px; }
.amg-title { font-size:2rem; font-weight:500; }
.btn-silver { background:#c8ccd0; color:#0a0a0a; border:1px solid #c8ccd0; font-weight:500; }
.btn-silver:hover { background:#dfe2e5; color:#0a0a0a; }
.btn-outline-silver { background:transparent; color:#eceef0; border:1px solid #5a5f64; }
.btn-outline-silver:hover { background:#c8ccd0; color:#0a0a0a; }
.amg-strip { border-bottom:1px solid #26292c; }
.amg-strip-item { padding:18px 22px; height:100%; }
.amg-strip-item + .amg-strip-item { border-left:1px solid #26292c; }
@media (max-width:767px) { .amg-strip-item + .amg-strip-item { border-left:0; border-top:1px solid #26292c; } }
.amg-strip-title { font-size:1.15rem; font-weight:500; color:#c8ccd0; }
.amg-chip { background:transparent; color:#b4b9be; border:1px solid #3a3e42; border-radius:20px; padding:5px 16px; font-size:.85rem; }
.amg-chip:hover { border-color:#c8ccd0; color:#eceef0; }
.amg-chip.active { background:#c8ccd0; color:#0a0a0a; border-color:#c8ccd0; }
.amg-card { background:#121416; border:1px solid #26292c; border-radius:10px; overflow:hidden; height:100%; color:#eceef0; }
.amg-card-img { height:180px; background:#1b1e21; display:flex; align-items:center; justify-content:center; overflow:hidden; }
.amg-card-img i { font-size:3rem; color:#5a5f64; }
.amg-card-img img { width:100%; height:100%; object-fit:cover; display:block; }
.amg-link { color:#c8ccd0; text-decoration:none; font-size:.9rem; }
.amg-link:hover { color:#fff; text-decoration:underline; }
.amg-panel { background:#121416; border:1px solid #26292c; border-radius:10px; padding:22px; height:100%; }
.amg-cta { background:#121416; border:1px solid #26292c; border-radius:12px; padding:24px; }
`;

const strip = [
  { title: "One man, one engine", text: "hand-built power units" },
  { title: "Racing heritage", text: "motorsport engineering" },
  { title: "Driver modes", text: "comfort to race" },
];

const filters = ["All", "Sedans", "SUVs", "Coupes", "Electric"];

/*
  HOW TO ADD IMAGES
  1. Put your image files in:  public/images/amg/
  2. Set each model's `image` to a path starting with a slash, e.g. "/images/amg/a-35.jpg"
     (a full web address https://... also works, but your own files are more reliable)
  3. Leave `image` out, or the file missing, and the card shows a car icon instead.
*/
const models = [
  { name: "AMG A 35", image: "/images/amg1.jpg", tag: "Entry to AMG performance", detail: "Sedan / 5 seats", groups: ["Sedans"] },
  { name: "AMG C 63", image: "/images/amg2.jpg", tag: "Everyday sport sedan", detail: "Sedan / 5 seats", groups: ["Sedans"] },
  { name: "AMG GLC 43", image: "/images/amg3.jpg", tag: "Sport SUV, daily ready", detail: "SUV / 5 seats", groups: ["SUVs"] },
  { name: "AMG G 63", image: "/images/amg4.jpg", tag: "Icon with a V8 voice", detail: "SUV / 5 seats", groups: ["SUVs"] },
  { name: "AMG GT coupe", image: "/images/amg5.jpg", tag: "Track-bred power", detail: "Coupe / 2 seats", groups: ["Coupes"] },
  { name: "AMG EQE", image: "/images/amg6.jpg", tag: "Electric performance", detail: "Sedan / 5 seats", groups: ["Sedans", "Electric"] },
];

const apart = [
  { icon: "bi-gear-wide-connected", title: "Hand-built engines", text: "Each engine is assembled by a single engineer." },
  { icon: "bi-sliders", title: "Adaptive suspension", text: "Firm for the track, composed for the commute." },
  { icon: "bi-record-circle", title: "Performance brakes", text: "Strong, consistent stopping power." },
  { icon: "bi-volume-up", title: "Signature sound", text: "Exhaust tuned to be heard and felt." },
];

const beyond = [
  {
    icon: "bi-flag",
    title: "AMG driving experience",
    text: "Learn your car's limits on a track with professional instructors.",
    link: "Explore experiences",
    href: "/amg/experiences",
  },
  {
    icon: "bi-sliders2",
    title: "Performance packages",
    text: "Add track-ready brakes, aero, wheels, and carbon trim to your build.",
    link: "View packages",
    href: "/amg/packages",
  },
];

// Shows the model's image, or a car icon if there is no image or it fails to load.
function ModelImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="amg-card-img">
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <i className="bi bi-car-front"></i>
      )}
    </div>
  );
}

function AmgHero() {
  return (
    <>
      <PageBanner
        title="Mercedes-AMG"
        subtitle="Where Luxury Meets Unmatched Power.."
        backgroundImage="/images/banners/amg.jpg"
      />
      <section className="amg-intro">
        <Container>
          <p className="amg-muted small mb-2">Home / Vehicles / Mercedes-AMG</p>
          <h1 className="amg-title mb-2">Mercedes-AMG</h1>
          <p className="amg-soft mb-4" style={{ maxWidth: 480 }}>
            Born on the racetrack, built for the road. Driving performance with the craftsmanship of Affalterbach.
          </p>
          <div className="d-flex gap-2 flex-wrap">
            <Button className="btn-silver" href="/build-your-own">
              Build your AMG
            </Button>
            <Button className="btn-outline-silver" href="/find-a-dealer">
              Book a test drive
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

function AmgStrip() {
  return (
    <section className="amg-strip">
      <Container fluid="lg" className="px-0">
        <Row className="g-0">
          {strip.map((s) => (
            <Col key={s.title} xs={12} md={4} className="amg-strip-item">
              <div className="amg-strip-title">{s.title}</div>
              <small className="amg-muted">{s.text}</small>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function ModelFilters({ active, onChange }) {
  return (
    <section className="pt-4">
      <Container>
        <div className="d-flex gap-2 flex-wrap align-items-center">
          <span className="amg-muted small me-1">Filter</span>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`amg-chip ${active === f ? "active" : ""}`}
              onClick={() => onChange(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ModelGrid({ active }) {
  const visible = active === "All" ? models : models.filter((m) => m.groups.includes(active));

  return (
    <section className="pt-3">
      <Container>
        <Row className="g-3">
          {visible.map((m) => (
            <Col key={m.name} xs={12} sm={6} lg={4}>
              <Card className="amg-card">
                <ModelImage src={m.image} alt={m.name} />
                <Card.Body>
                  <Card.Title className="fs-5 fw-medium mb-1">{m.name}</Card.Title>
                  <Card.Text className="amg-muted small mb-2">{m.tag}</Card.Text>
                  <Card.Text className="amg-soft small">{m.detail}</Card.Text>
                  <a className="amg-link" href={`/vehicles/${m.name.toLowerCase().replace(/\s+/g, "-")}`}>
                    View details
                  </a>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function WhatSetsAmgApart() {
  return (
    <section className="amg-section">
      <Container>
        <p className="amg-label">What sets AMG apart</p>
        <Row className="g-4">
          {apart.map((a) => (
            <Col key={a.title} xs={12} md={6} lg={3}>
              <div className="d-flex gap-3">
                <i className={`bi ${a.icon} amg-icon`}></i>
                <div>
                  <div className="fw-medium">{a.title}</div>
                  <small className="amg-muted">{a.text}</small>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function BeyondTheShowroom() {
  return (
    <section className="amg-section">
      <Container>
        <p className="amg-label">Beyond the showroom</p>
        <Row className="g-3">
          {beyond.map((b) => (
            <Col key={b.title} xs={12} md={6}>
              <div className="amg-panel">
                <i className={`bi ${b.icon} amg-icon`}></i>
                <div className="fw-medium mt-2 mb-1">{b.title}</div>
                <p className="amg-muted small mb-2">{b.text}</p>
                <a className="amg-link" href={b.href}>
                  {b.link}
                </a>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function FeelTheDifferenceCta() {
  return (
    <section className="amg-section pb-5">
      <Container>
        <div className="amg-cta d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <h2 className="fs-5 fw-medium mb-1">Ready to feel the difference?</h2>
            <div className="amg-muted small">Build your AMG or drive one at a dealer near you.</div>
          </div>
          <div className="d-flex gap-2">
            <Button className="btn-silver" href="/build-your-own">
              Build your AMG
            </Button>
            <Button className="btn-outline-silver" href="/find-a-dealer">
              Find a dealer
            </Button>
          </div>
        </div>
        <p className="text-center amg-muted small mt-4 mb-0">
          Images, specifications, and availability vary by model and region
        </p>
      </Container>
    </section>
  );
}

const MercedesAmg = () => {
  const [filter, setFilter] = useState("All");

  return (
    <div className="amg-page">
      <style>{styles}</style>
      <AmgHero />
      <AmgStrip />
      <ModelFilters active={filter} onChange={setFilter} />
      <ModelGrid active={filter} />
      <WhatSetsAmgApart />
      <BeyondTheShowroom />
      <FeelTheDifferenceCta />
    </div>
  );
};

export default MercedesAmg;
