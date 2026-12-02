import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import PageBanner from "../components/PageBanner";

const styles = `
.ev-page { background:#0a0a0a; color:#eceef0; }
.ev-section { padding:44px 0 8px; }
.ev-label { color:#9a9fa4; font-size:.85rem; margin-bottom:14px; }
.ev-muted { color:#9a9fa4; }
.ev-soft { color:#b4b9be; }
.ev-icon { color:#c8ccd0; font-size:1.4rem; }
.ev-intro { background:#121416; border-bottom:1px solid #26292c; padding:44px 0 36px; }
.ev-title { font-size:2rem; font-weight:500; }
.btn-silver { background:#c8ccd0; color:#0a0a0a; border:1px solid #c8ccd0; font-weight:500; }
.btn-silver:hover { background:#dfe2e5; color:#0a0a0a; }
.btn-outline-silver { background:transparent; color:#eceef0; border:1px solid #5a5f64; }
.btn-outline-silver:hover { background:#c8ccd0; color:#0a0a0a; }
.ev-chip { background:transparent; color:#b4b9be; border:1px solid #3a3e42; border-radius:20px; padding:5px 16px; font-size:.85rem; }
.ev-chip:hover { border-color:#c8ccd0; color:#eceef0; }
.ev-chip.active { background:#c8ccd0; color:#0a0a0a; border-color:#c8ccd0; }
.ev-card { background:#121416; border:1px solid #26292c; border-radius:10px; overflow:hidden; height:100%; color:#eceef0; }
.ev-card-img { height:180px; background:#1b1e21; display:flex; align-items:center; justify-content:center; overflow:hidden; }
.ev-card-img i { font-size:3rem; color:#5a5f64; }
.ev-card-img img { width:100%; height:100%; object-fit:cover; display:block; }
.ev-link { color:#c8ccd0; text-decoration:none; font-size:.9rem; }
.ev-link:hover { color:#fff; text-decoration:underline; }
.ev-panel { background:#121416; border:1px solid #26292c; border-radius:12px; padding:22px; }
.ev-stat { background:#1b1e21; border-radius:8px; padding:12px 16px; height:100%; }
.ev-stat.highlight { background:#c8ccd0; }
.ev-stat.highlight .ev-muted { color:#26292c; }
.ev-stat.highlight .ev-value { color:#0a0a0a; }
.ev-value { font-size:1.5rem; font-weight:500; }
.ev-range { accent-color:#c8ccd0; }
.ev-cta { background:#121416; border:1px solid #26292c; border-radius:12px; padding:24px; }
`;

const filters = ["All", "Sedans", "SUVs", "Compact", "Luxury"];

/*
  HOW TO ADD IMAGES
  1. Put your image files in:  public/images/ev/
  2. Set each model's `image` to a path starting with a slash, e.g. "/images/ev/eqa.jpg"
     (a full web address https://... also works, but your own files are more reliable)
  3. Leave `image` out, or the file missing, and the card shows a car icon instead.
*/
const models = [
  { name: "EQA", image: "/images/electric1.jpg", tag: "Compact and city-ready", detail: "SUV / 5 seats", groups: ["SUVs", "Compact"] },
  { name: "EQB", image: "/images/electric2.jpg", tag: "Room for the family", detail: "SUV / 5 to 7 seats", groups: ["SUVs", "Compact"] },
  { name: "EQE sedan", image: "/images/electric3.jpg", tag: "Executive comfort", detail: "Sedan / 5 seats", groups: ["Sedans", "Luxury"] },
  { name: "EQE SUV", image: "/images/electric4.jpg", tag: "Mid-size presence", detail: "SUV / 5 seats", groups: ["SUVs", "Luxury"] },
  { name: "EQS sedan", image: "/images/electric5.jpg", tag: "The electric flagship", detail: "Sedan / 5 seats", groups: ["Sedans", "Luxury"] },
  { name: "EQS SUV", image: "/images/electric6.jpg", tag: "Full-size luxury", detail: "SUV / 5 to 7 seats", groups: ["SUVs", "Luxury"] },
];

const charging = [
  { icon: "bi-house-door", title: "At home", text: "Plug in overnight and wake up to a full battery." },
  { icon: "bi-geo-alt", title: "On the road", text: "Find public chargers from the car's navigation." },
  { icon: "bi-lightning-charge", title: "Fast charging", text: "Add serious range in the time it takes for a coffee." },
  { icon: "bi-battery-charging", title: "Battery care", text: "A long battery warranty for peace of mind." },
];

// Illustrative assumptions, change these to match your market.
const GAS_MPG = 25;
const GAS_PRICE = 3.5;
const EV_MILES_PER_KWH = 3.5;
const KWH_PRICE = 0.15;
const WEEKS_PER_MONTH = 4.33;

// Shows the model's image, or a car icon if there is no image or it fails to load.
function ModelImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="ev-card-img">
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <i className="bi bi-car-front"></i>
      )}
    </div>
  );
}

function EvHero() {
  return (
    <>
      <PageBanner
        title="Electric Vehicles"
        subtitle="Driving the Future with Innovation, Power, and Sustainability."
        backgroundImage="/images/banners/electric.jpg"
      />
      <section className="ev-intro">
        <Container>
          <p className="ev-muted small mb-2">Home / Vehicles / Electric vehicles</p>
          <h1 className="ev-title mb-2">Electric vehicles</h1>
          <p className="ev-soft mb-4" style={{ maxWidth: 480 }}>
            Silent power, long range, and the craftsmanship you expect, all electric.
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
          <span className="ev-muted small me-1">Filter</span>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`ev-chip ${active === f ? "active" : ""}`}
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
              <Card className="ev-card">
                <ModelImage src={m.image} alt={m.name} />
                <Card.Body>
                  <Card.Title className="fs-5 fw-medium mb-1">{m.name}</Card.Title>
                  <Card.Text className="ev-muted small mb-2">{m.tag}</Card.Text>
                  <Card.Text className="ev-soft small">{m.detail}</Card.Text>
                  <a className="ev-link" href={`/vehicles/${m.name.toLowerCase().replace(/\s+/g, "-")}`}>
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

function ChargingGuide() {
  return (
    <section className="ev-section">
      <Container>
        <p className="ev-label">Charging made simple</p>
        <Row className="g-4">
          {charging.map((c) => (
            <Col key={c.title} xs={12} md={6} lg={3}>
              <div className="d-flex gap-3">
                <i className={`bi ${c.icon} ev-icon`}></i>
                <div>
                  <div className="fw-medium">{c.title}</div>
                  <small className="ev-muted">{c.text}</small>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function SavingsEstimator() {
  const [weeklyMiles, setWeeklyMiles] = useState(200);

  const monthlyMiles = weeklyMiles * WEEKS_PER_MONTH;
  const gasCost = (monthlyMiles / GAS_MPG) * GAS_PRICE;
  const electricCost = (monthlyMiles / EV_MILES_PER_KWH) * KWH_PRICE;
  const savings = gasCost - electricCost;
  const money = (n) => `$${Math.round(n).toLocaleString()}`;

  return (
    <section className="ev-section">
      <Container>
        <p className="ev-label">Estimate your monthly savings</p>
        <div className="ev-panel">
          <Form.Group className="d-flex align-items-center gap-3 mb-4">
            <Form.Label htmlFor="ev-miles" className="ev-muted small mb-0 text-nowrap">
              Miles per week
            </Form.Label>
            <Form.Range
              id="ev-miles"
              className="ev-range flex-grow-1"
              min={50}
              max={500}
              step={10}
              value={weeklyMiles}
              onChange={(e) => setWeeklyMiles(Number(e.target.value))}
            />
            <span className="fw-medium text-nowrap" style={{ minWidth: 64, textAlign: "right" }}>
              {weeklyMiles} mi
            </span>
          </Form.Group>
          <Row className="g-3">
            <Col xs={12} md={4}>
              <div className="ev-stat">
                <div className="ev-muted small">Gas, per month</div>
                <div className="ev-value">{money(gasCost)}</div>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="ev-stat">
                <div className="ev-muted small">Electric, per month</div>
                <div className="ev-value">{money(electricCost)}</div>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="ev-stat highlight">
                <div className="ev-muted small">You could save</div>
                <div className="ev-value">{money(savings)}</div>
              </div>
            </Col>
          </Row>
          <p className="ev-muted small mt-3 mb-0">
            Illustrative estimate only. Assumes {GAS_MPG} mpg, ${GAS_PRICE.toFixed(2)} per gallon,{" "}
            {EV_MILES_PER_KWH} miles per kWh, and ${KWH_PRICE.toFixed(2)} per kWh.
          </p>
        </div>
      </Container>
    </section>
  );
}

function GoElectricCta() {
  return (
    <section className="ev-section pb-5">
      <Container>
        <div className="ev-cta d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <h2 className="fs-5 fw-medium mb-1">Ready to go electric?</h2>
            <div className="ev-muted small">Drive one and see the difference.</div>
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
        <p className="text-center ev-muted small mt-4 mb-0">
          Range and charging times vary by model, conditions, and charger
        </p>
      </Container>
    </section>
  );
}

const ElectricVehicles = () => {
  const [filter, setFilter] = useState("All");

  return (
    <div className="ev-page">
      <style>{styles}</style>
      <EvHero />
      <ModelFilters active={filter} onChange={setFilter} />
      <ModelGrid active={filter} />
      <ChargingGuide />
      <SavingsEstimator />
      <GoElectricCta />
    </div>
  );
};

export default ElectricVehicles;
