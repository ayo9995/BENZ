import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form, InputGroup } from "react-bootstrap";
import PageBanner from "../components/PageBanner";

const styles = `
.sw-page { background:#0a0a0a; color:#eceef0; }
.sw-section { padding:44px 0 8px; }
.sw-label { color:#9a9fa4; font-size:.85rem; margin-bottom:14px; }
.sw-muted { color:#9a9fa4; }
.sw-soft { color:#b4b9be; }
.sw-icon { color:#c8ccd0; font-size:1.4rem; }
.sw-intro { background:#121416; border-bottom:1px solid #26292c; padding:44px 0 36px; }
.sw-title { font-size:2rem; font-weight:500; }
.btn-silver { background:#c8ccd0; color:#0a0a0a; border:1px solid #c8ccd0; font-weight:500; }
.btn-silver:hover { background:#dfe2e5; color:#0a0a0a; }
.btn-outline-silver { background:transparent; color:#eceef0; border:1px solid #5a5f64; }
.btn-outline-silver:hover { background:#c8ccd0; color:#0a0a0a; }
.sw-chip { background:transparent; color:#b4b9be; border:1px solid #3a3e42; border-radius:20px; padding:5px 16px; font-size:.85rem; }
.sw-chip:hover { border-color:#c8ccd0; color:#eceef0; }
.sw-chip.active { background:#c8ccd0; color:#0a0a0a; border-color:#c8ccd0; }
.sw-card { background:#121416; border:1px solid #26292c; border-radius:10px; overflow:hidden; height:100%; color:#eceef0; }
.sw-card-img { height:180px; background:#1b1e21; display:flex; align-items:center; justify-content:center; overflow:hidden; }
.sw-card-img i { font-size:3rem; color:#5a5f64; }
.sw-card-img img { width:100%; height:100%; object-fit:cover; display:block; }
.sw-link { color:#c8ccd0; text-decoration:none; font-size:.9rem; }
.sw-link:hover { color:#fff; text-decoration:underline; }
.sw-panel { background:#121416; border:1px solid #26292c; border-radius:12px; padding:24px; }
.sw-input { background:#0a0a0a; border:1px solid #3a3e42; color:#eceef0; }
.sw-input:focus { background:#0a0a0a; color:#eceef0; border-color:#c8ccd0; box-shadow:none; }
.sw-input::placeholder { color:#6f7479; }
`;

const filters = ["All", "Compact", "Mid-size", "Full-size", "Wagons", "Electric"];

/*
  HOW TO ADD IMAGES
  1. Put your image files in:  public/images/suvs/
  2. Set each model's `image` to a path starting with a slash, e.g. "/images/suvs/gla.jpg"
     (a full web address https://... also works)
  3. Leave `image` out, or the file missing, and the card shows a car icon instead.
*/
const models = [
  { name: "GLA", image: "/images/gla1.jpg", tag: "Compact, city-ready", seats: "5 seats", fuel: "Gas or hybrid", group: "Compact" },
  { name: "GLC", image: "/images/glc2.jpg", tag: "Balanced everyday luxury", seats: "5 seats", fuel: "Gas or hybrid", group: "Mid-size" },
  { name: "GLE", image: "/images/gle3.jpg", tag: "Space and presence", seats: "5 to 7 seats", fuel: "Gas or hybrid", group: "Mid-size" },
  { name: "GLS", image: "/images/gla4.jpg", tag: "The flagship family SUV", seats: "7 seats", fuel: "Gas or hybrid", group: "Full-size" },
  { name: "G-Class", image: "/images/gla5.jpg", tag: "Icon built for any terrain", seats: "5 seats", fuel: "Gas", group: "Full-size" },
  { name: "E-Class wagon", image: "/images/gla6.jpg", tag: "Sedan comfort, more room", seats: "5 seats", fuel: "Gas or hybrid", group: "Wagons" },
];

const benefits = [
  { icon: "bi-shield-check", title: "Advanced safety", text: "Driver assistance that watches the road with you." },
  { icon: "bi-grid-1x2", title: "Flexible space", text: "Folding seats and generous cargo room." },
  { icon: "bi-phone", title: "Smart technology", text: "Voice control, navigation, and app connectivity." },
  { icon: "bi-lightning-charge", title: "Hybrid and electric", text: "Choose the powertrain that fits your week." },
];

// Shows the model's image, or a car icon if there is no image or it fails to load.
function ModelImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="sw-card-img">
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <i className="bi bi-car-front"></i>
      )}
    </div>
  );
}

function SuvsHero() {
  return (
    <>
      <PageBanner
        title="SUVs&Wagons"
        subtitle="Versatility, Comfort, and Power for Every Journey"
        backgroundImage="/images/banners/suvs-wagons.jpg"
      />

      <section className="sw-intro">
        <Container>
          <p className="sw-muted small mb-2">Home / Vehicles / SUVs and wagons</p>
          <h1 className="sw-title mb-2">SUVs and wagons</h1>
          <p className="sw-soft mb-4" style={{ maxWidth: 480 }}>
            Room for the whole family, capability for any road, and the comfort Mercedes-Benz is known for.
          </p>
          <div className="d-flex gap-2 flex-wrap">
            <Button className="btn-silver" href="/build-your-own">
              Build your own
            </Button>
            <Button className="btn-outline-silver" href="#models">
              Compare models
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
          <span className="sw-muted small me-1">Filter</span>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`sw-chip ${active === f ? "active" : ""}`}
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
  const visible =
    active === "All"
      ? models
      : active === "Electric"
      ? []
      : models.filter((m) => m.group === active);

  return (
    <section className="pt-3" id="models">
      <Container>
        {visible.length === 0 ? (
          <p className="sw-muted py-4 mb-0">
            No models match this filter yet. Explore our electric lineup on the Electric Vehicles page.
          </p>
        ) : (
          <Row className="g-3">
            {visible.map((m) => (
              <Col key={m.name} xs={12} sm={6} lg={4}>
                <Card className="sw-card">
                  <ModelImage src={m.image} alt={m.name} />
                  <Card.Body>
                    <Card.Title className="fs-5 fw-medium mb-1">{m.name}</Card.Title>
                    <Card.Text className="sw-muted small mb-2">{m.tag}</Card.Text>
                    <Card.Text className="sw-soft small">
                      {m.seats} / {m.fuel}
                    </Card.Text>
                    <a className="sw-link" href={`/vehicles/${m.name.toLowerCase().replace(/\s+/g, "-")}`}>
                      View details
                    </a>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="sw-section">
      <Container>
        <p className="sw-label">Why choose a Mercedes-Benz SUV</p>
        <Row className="g-4">
          {benefits.map((b) => (
            <Col key={b.title} xs={12} md={6} lg={3}>
              <div className="d-flex gap-3">
                <i className={`bi ${b.icon} sw-icon`}></i>
                <div>
                  <div className="fw-medium">{b.title}</div>
                  <small className="sw-muted">{b.text}</small>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function FindYourMatch() {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (!city.trim()) return;
    window.location.href = `/find-a-dealer?city=${encodeURIComponent(city.trim())}`;
  };

  return (
    <section className="sw-section pb-5">
      <Container>
        <div className="sw-panel">
          <Row className="g-4">
            <Col xs={12} md={6}>
              <h2 className="fs-5 fw-medium">Not sure which one fits?</h2>
              <p className="sw-muted small">
                Pick your seats, budget, and powertrain and we'll narrow it down.
              </p>
              <Button className="btn-silver" href="/build-your-own">
                Find my match
              </Button>
            </Col>
            <Col xs={12} md={6}>
              <h2 className="fs-5 fw-medium">Ready to see one in person?</h2>
              <p className="sw-muted small">Book a test drive at a dealer near you.</p>
              <InputGroup>
                <Form.Control
                  className="sw-input"
                  placeholder="Enter your city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
                <Button className="btn-outline-silver" onClick={handleSearch}>
                  Search
                </Button>
              </InputGroup>
            </Col>
          </Row>
        </div>
        <p className="text-center sw-muted small mt-4 mb-0">
          Images, specifications, and availability vary by model and region
        </p>
      </Container>
    </section>
  );
}

const SuvsWagons = () => {
  const [filter, setFilter] = useState("All");

  return (
    <div className="sw-page">
      <style>{styles}</style>
      <SuvsHero />
      <ModelFilters active={filter} onChange={setFilter} />
      <ModelGrid active={filter} />
      <WhyChoose />
      <FindYourMatch />
    </div>
  );
};

export default SuvsWagons;
