import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import PageBanner from "../components/PageBanner";


const styles = `
.sd-page { background:grey; color:#1a1a1a; }
.sd-section { padding:48px 0 8px; }
.sd-heading { font-size:1.35rem; font-weight:500; margin-bottom:16px; }
.sd-muted { color:#6b6b6b; }
.sd-stat { background:#f3f3f3; border-radius:8px; padding:12px 14px; height:100%; }
.sd-stat-value { font-size:1.4rem; font-weight:500; }
.sd-pill { border:1px solid #c9c9c9; background:transparent; color:#1a1a1a; border-radius:20px; padding:6px 16px; font-size:.9rem; }
.sd-pill.active { background:#1a1a1a; color:#fff; border-color:#1a1a1a; }
.sd-card { border:1px solid #e2e2e2; border-radius:12px; overflow:hidden; height:100%; }
.sd-card.sd-featured { border:2px solid #1a1a1a; }
.sd-card-img { height:150px; background:#f3f3f3; display:flex; align-items:center; justify-content:center; position:relative; }
.sd-card-img img { width:100%; height:100%; object-fit:cover; }
.sd-card-img .sd-placeholder { font-size:2.5rem; color:#9a9a9a; }
.sd-badge { position:absolute; top:10px; left:10px; }
.sd-specs { list-style:none; padding:0; margin:0 0 14px; font-size:.9rem; color:#6b6b6b; line-height:1.8; }
.sd-icon { font-size:1.6rem; }
.sd-fit { background:#f3f3f3; border-radius:10px; padding:14px 16px; height:100%; }
.sd-cta { background:#1a1a1a; color:#fff; border-radius:12px; padding:28px; }
.btn-sd-light { background:#fff; color:#1a1a1a; border:1px solid #fff; }
.btn-sd-light:hover { background:#e9e9e9; color:#1a1a1a; }
.btn-sd-ghost { background:transparent; color:#fff; border:1px solid #888; }
.btn-sd-ghost:hover { background:#fff; color:#1a1a1a; }
.btn-sd-dark { background:#1a1a1a; color:#fff; border:1px solid #1a1a1a; }
.btn-sd-dark:hover { background:#333; color:#fff; }
`;

const stats = [
  { label: "Models", value: "6" },
  { label: "Electric options", value: "2" },
  { label: "Seats", value: "5" },
  { label: "Warranty", value: "Included" },
];

const filters = ["All", "Petrol", "Hybrid", "Electric", "AMG"];

// Add an "image" field to each model once you have real car photos.
const models = [
  { name: "A-Class Sedan", tag: "Compact and sporty", types: ["Petrol", "Hybrid"], specs: ["Petrol and hybrid", "Seats 5", "Smart infotainment"], price: "From $00,000", link: "/sedans/a-class" },
  { name: "C-Class", tag: "Modern everyday luxury", types: ["Petrol", "Hybrid", "AMG"], specs: ["Petrol and hybrid", "Seats 5", "Digital cockpit"], price: "From $00,000", link: "/sedans/c-class" },
  { name: "E-Class", tag: "Business-class comfort", types: ["Petrol", "Hybrid", "AMG"], specs: ["Petrol, hybrid, diesel", "Seats 5", "Driver assistance"], price: "From $00,000", link: "/sedans/e-class", featured: true },
  { name: "S-Class", tag: "The flagship of luxury", types: ["Petrol", "Hybrid", "AMG"], specs: ["Petrol and hybrid", "Seats 5", "Rear lounge comfort"], price: "From $00,000", link: "/sedans/s-class" },
  { name: "EQE Sedan", tag: "Electric business class", types: ["Electric"], specs: ["Fully electric", "Seats 5", "Fast charging"], price: "From $00,000", link: "/sedans/eqe" },
  { name: "EQS Sedan", tag: "Electric flagship", types: ["Electric"], specs: ["Fully electric", "Seats 5", "Long range"], price: "From $00,000", link: "/sedans/eqs" },
];

const benefits = [
  { icon: "bi-person-workspace", title: "Refined comfort", text: "Supportive seats and a quiet cabin." },
  { icon: "bi-fuel-pump", title: "Efficient driving", text: "Lower, sleeker bodies use less fuel." },
  { icon: "bi-shield-check", title: "Advanced safety", text: "Driver assistance comes standard." },
  { icon: "bi-phone", title: "Smart technology", text: "Voice control and phone connection." },
];

const fits = [
  { title: "City driving", text: "A-Class Sedan or C-Class" },
  { title: "Long trips and business", text: "E-Class or S-Class" },
  { title: "Going electric", text: "EQE Sedan or EQS Sedan" },
];

function SedansHero() {
  return (
    <PageBanner
      title="Sedans"
      subtitle="Experience Comfort, Elegance, and Everyday Luxury."
      backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_rKhN7T_crMLxbplypzm4Vf2xTtuzSCJ5EsM7CnG84Q&s=10"
    />
  );
}

function QuickFacts() {
  return (
    <section className="sd-section pb-0">
      <Container>
        <Row className="g-3">
          {stats.map((s) => (
            <Col key={s.label} xs={6} md={3}>
              <div className="sd-stat">
                <div className="sd-muted small">{s.label}</div>
                <div className="sd-stat-value">{s.value}</div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function SedanModels() {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? models : models.filter((m) => m.types.includes(active));

  return (
    <section className="sd-section">
      <Container>
        <h2 className="sd-heading">Find your sedan</h2>
        <div className="d-flex flex-wrap gap-2 mb-4">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`sd-pill ${active === f ? "active" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <Row className="g-3">
          {shown.map((m) => (
            <Col key={m.name} xs={12} md={6} lg={4}>
              <Card className={`sd-card ${m.featured ? "sd-featured" : ""}`}>
                <div className="sd-card-img">
                  {m.image ? (
                    <img src={m.image} alt={m.name} />
                  ) : (
                    <i className="bi bi-car-front sd-placeholder"></i>
                  )}
                  {m.featured && (
                    <Badge bg="dark" className="sd-badge">
                      Most popular
                    </Badge>
                  )}
                </div>
                <Card.Body>
                  <Card.Title className="fs-5 fw-medium mb-0">{m.name}</Card.Title>
                  <Card.Text className="sd-muted small mb-3">{m.tag}</Card.Text>
                  <ul className="sd-specs">
                    {m.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-medium">{m.price}</span>
                    <a href={m.link} className="small">
                      View details
                    </a>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function WhyChooseSedan() {
  return (
    <section className="sd-section">
      <Container>
        <h2 className="sd-heading">Why choose a sedan</h2>
        <Row className="g-4">
          {benefits.map((b) => (
            <Col key={b.title} xs={12} sm={6} lg={3}>
              <i className={`bi ${b.icon} sd-icon`}></i>
              <div className="fw-medium mt-2">{b.title}</div>
              <small className="sd-muted">{b.text}</small>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function FindYourFit() {
  return (
    <section className="sd-section">
      <Container>
        <h2 className="sd-heading">Not sure which one fits?</h2>
        <Row className="g-3">
          {fits.map((f) => (
            <Col key={f.title} xs={12} md={4}>
              <div className="sd-fit">
                <div className="fw-medium">{f.title}</div>
                <small className="sd-muted">{f.text}</small>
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
    <section className="sd-section pb-5">
      <Container>
        <div className="sd-cta d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <h2 className="fs-4 fw-medium mb-1">Ready to feel the drive?</h2>
            <div className="text-white-50">Book a test drive at a dealer near you.</div>
          </div>
          <div className="d-flex gap-2">
            <Button className="btn-sd-light" href="/test-drive">
              Book test drive
            </Button>
            <Button className="btn-sd-ghost" href="/contact-us">
              Request a quote
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

const Sedans = () => {
  return (
    <div className="sd-page">
      <style>{styles}</style>
      <SedansHero />
      <QuickFacts />
      <SedanModels />
      <WhyChooseSedan />
      <FindYourFit />
      <TestDriveCta />
    </div>
  );
};

export default Sedans;
