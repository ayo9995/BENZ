import React, { useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import PageBanner from "../components/PageBanner";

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
.cc-chip { background:transparent; color:#b4b9be; border:1px solid #3a3e42; border-radius:20px; padding:5px 16px; font-size:.85rem; }
.cc-chip:hover { border-color:#c8ccd0; color:#eceef0; }
.cc-chip.active { background:#c8ccd0; color:#0a0a0a; border-color:#c8ccd0; }
.cc-card { background:#121416; border:1px solid #26292c; border-radius:10px; overflow:hidden; height:100%; color:#eceef0; }
.cc-card-img { height:180px; background:#1b1e21; display:flex; align-items:center; justify-content:center; overflow:hidden; }
.cc-card-img i { font-size:3rem; color:#5a5f64; }
.cc-card-img img { width:100%; height:100%; object-fit:cover; display:block; }
.cc-link { color:#c8ccd0; text-decoration:none; font-size:.9rem; }
.cc-link:hover { color:#fff; text-decoration:underline; }
.cc-panel { background:#121416; border:1px solid #26292c; border-radius:10px; padding:20px; height:100%; }
.cc-list { list-style:none; padding:0; margin:0; color:#b4b9be; font-size:.9rem; line-height:2; }
.cc-cta { background:#121416; border:1px solid #26292c; border-radius:12px; padding:24px; }
`;

const filters = ["All", "Coupes", "Convertibles", "Roadsters", "Performance"];

/*
  HOW TO ADD IMAGES
  1. Put your image files in:  public/images/coupes/
  2. Set each model's `image` to a path starting with a slash, e.g. "/images/coupes/cla-coupe.jpg"
     (a full web address https://... also works, but your own files are more reliable)
  3. Leave `image` out, or the file missing, and the card shows a car icon instead.
*/
const models = [
  { name: "CLA coupe", image: "/images/coupe1.jpg", tag: "Sleek and compact", detail: "Coupe / 4 seats", groups: ["Coupes"] },
  { name: "C-Class coupe", image: "/images/coupe2.jpg", tag: "Sporty everyday elegance", detail: "Coupe / 4 seats", groups: ["Coupes"] },
  { name: "C-Class cabriolet", image: "/images/coupe3.jpg", tag: "Open-air, year-round", detail: "Convertible / 4 seats", groups: ["Convertibles"] },
  { name: "E-Class cabriolet", image: "/images/coupe4.jpg", tag: "Refined and spacious", detail: "Convertible / 4 seats", groups: ["Convertibles"] },
  { name: "SL roadster", image: "/images/coupe5.jpg", tag: "Pure open-top performance", detail: "Roadster / 2 seats", groups: ["Roadsters", "Convertibles", "Performance"] },
  { name: "AMG GT coupe", image: "/images/coupe6.jpg", tag: "Track-bred power", detail: "Coupe / 2 seats", groups: ["Coupes", "Performance"] },
];

const compare = [
  {
    icon: "bi-car-front",
    title: "Coupe",
    points: ["Quieter cabin on the highway", "Stiffer body for sharper handling", "More practical in all weather"],
  },
  {
    icon: "bi-sun",
    title: "Convertible",
    points: ["Open sky at the touch of a button", "Fabric roof opens in seconds", "Neck-level heating for cool evenings"],
  },
];

const features = [
  { icon: "bi-speedometer2", title: "Responsive power", text: "Engines tuned for quick, smooth acceleration." },
  { icon: "bi-rulers", title: "Sculpted design", text: "Long hood, low stance, and frameless doors." },
  { icon: "bi-star", title: "Handcrafted interior", text: "Premium leather and ambient lighting." },
  { icon: "bi-phone", title: "Smart technology", text: "Voice control, navigation, and app connectivity." },
];

// Shows the model's image, or a car icon if there is no image or it fails to load.
function ModelImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="cc-card-img">
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <i className="bi bi-car-front"></i>
      )}
    </div>
  );
}

function CoupesHero() {
  return (
    <>
      <PageBanner
        title="Coupes&Convertibles"
        subtitle="Experience the thrill of open-air driving and the elegance of extraordinary design."
        backgroundImage="/images/banners/coupes-convertibles.jpg"
      />

      <section className="cc-intro">
        <Container>
          <p className="cc-muted small mb-2">Home / Vehicles / Coupes and convertibles</p>
          <h1 className="cc-title mb-2">Coupes and convertibles</h1>
          <p className="cc-soft mb-4" style={{ maxWidth: 480 }}>
            Sculpted lines, responsive power, and the freedom of an open sky when you want it.
          </p>
          <div className="d-flex gap-2 flex-wrap">
            <Button className="btn-silver" href="/build-your-own">
              Build your own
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

function ModelFilters({ active, onChange }) {
  return (
    <section className="pt-4">
      <Container>
        <div className="d-flex gap-2 flex-wrap align-items-center">
          <span className="cc-muted small me-1">Filter</span>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`cc-chip ${active === f ? "active" : ""}`}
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
              <Card className="cc-card">
                <ModelImage src={m.image} alt={m.name} />
                <Card.Body>
                  <Card.Title className="fs-5 fw-medium mb-1">{m.name}</Card.Title>
                  <Card.Text className="cc-muted small mb-2">{m.tag}</Card.Text>
                  <Card.Text className="cc-soft small">{m.detail}</Card.Text>
                  <a className="cc-link" href={`/vehicles/${m.name.toLowerCase().replace(/\s+/g, "-")}`}>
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

function CoupeOrConvertible() {
  return (
    <section className="cc-section">
      <Container>
        <p className="cc-label">Coupe or convertible</p>
        <Row className="g-3">
          {compare.map((c) => (
            <Col key={c.title} xs={12} md={6}>
              <div className="cc-panel">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <i className={`bi ${c.icon} cc-icon`}></i>
                  <span className="fw-medium">{c.title}</span>
                </div>
                <ul className="cc-list">
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function BuiltForTheDrive() {
  return (
    <section className="cc-section">
      <Container>
        <p className="cc-label">Built for the drive</p>
        <Row className="g-4">
          {features.map((f) => (
            <Col key={f.title} xs={12} md={6} lg={3}>
              <div className="d-flex gap-3">
                <i className={`bi ${f.icon} cc-icon`}></i>
                <div>
                  <div className="fw-medium">{f.title}</div>
                  <small className="cc-muted">{f.text}</small>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function TestDriveCta() {
  return (
    <section className="cc-section pb-5">
      <Container>
        <div className="cc-cta d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <h2 className="fs-5 fw-medium mb-1">Feel it for yourself</h2>
            <div className="cc-muted small">Book a test drive at a dealer near you.</div>
          </div>
          <div className="d-flex gap-2">
            <Button className="btn-silver" href="/find-a-dealer">
              Book a test drive
            </Button>
            <Button className="btn-outline-silver" href="/find-a-dealer">
              Find a dealer
            </Button>
          </div>
        </div>
        <p className="text-center cc-muted small mt-4 mb-0">
          Images, specifications, and availability vary by model and region
        </p>
      </Container>
    </section>
  );
}

const CoupesConvertibles = () => {
  const [filter, setFilter] = useState("All");

  return (
    <div className="cc-page">
      <style>{styles}</style>
      <CoupesHero />
      <ModelFilters active={filter} onChange={setFilter} />
      <ModelGrid active={filter} />
      <CoupeOrConvertible />
      <BuiltForTheDrive />
      <TestDriveCta />
    </div>
  );
};

export default CoupesConvertibles;
