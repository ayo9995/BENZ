import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import PageBanner from "../components/PageBanner";

const styles = `
.mb-page { background:#0a0a0a; color:#eceef0; }
.mb-section { padding:44px 0 8px; }
.mb-label { color:#9a9fa4; font-size:.85rem; margin-bottom:14px; }
.mb-muted { color:#9a9fa4; }
.mb-soft { color:#b4b9be; }
.mb-icon { color:#c8ccd0; font-size:1.4rem; }
.mb-intro { background:#121416; border-bottom:1px solid #26292c; padding:44px 0 36px; }
.mb-title { font-size:2rem; font-weight:500; }
.btn-silver { background:#c8ccd0; color:#0a0a0a; border:1px solid #c8ccd0; font-weight:500; }
.btn-silver:hover { background:#dfe2e5; color:#0a0a0a; }
.btn-outline-silver { background:transparent; color:#eceef0; border:1px solid #5a5f64; }
.btn-outline-silver:hover { background:#c8ccd0; color:#0a0a0a; }
.mb-card { background:#121416; border:1px solid #26292c; border-radius:10px; overflow:hidden; height:100%; color:#eceef0; transition:border-color .2s, transform .2s; }
.mb-card:hover { border-color:#5a5f64; transform:translateY(-3px); }
.mb-card-img { height:220px; background:#1b1e21; display:flex; align-items:center; justify-content:center; overflow:hidden; }
.mb-card-img i { font-size:3.5rem; color:#5a5f64; }
.mb-card-img img { width:100%; height:100%; object-fit:cover; display:block; }
.mb-list { list-style:none; padding:0; margin:0; color:#b4b9be; font-size:.9rem; line-height:2; }
.mb-list li { display:flex; gap:10px; align-items:flex-start; }
.mb-list li i { color:#c8ccd0; margin-top:6px; }
.mb-panel { background:#121416; border:1px solid #26292c; border-radius:10px; padding:20px; height:100%; transition:border-color .2s, transform .2s; }
.mb-panel:hover { border-color:#5a5f64; transform:translateY(-3px); }
.mb-cta { background:#121416; border:1px solid #26292c; border-radius:12px; padding:24px; }
`;

/*
  HOW TO ADD IMAGES
  1. Put your image files in:  public/images/maybach/
  2. Set each model's `image` to a path starting with a slash, e.g. "/images/maybach/s-class.jpg"
     (a full web address https://... also works, but your own files are more reliable)
  3. Leave `image` out, or the file missing, and the card shows a car icon instead.
*/
const models = [
  {
    name: "Maybach S-Class",
    tagline: "The pinnacle of the chauffeured experience.",
    image: "/images/maybach4.jpg",
    highlights: ["Executive rear seating", "Handcrafted interior", "Two-tone paint options"],
  },
  {
    name: "Maybach GLS",
    tagline: "Commanding presence, first-class comfort.",
    image: "/images/maybach2.jpg",
    highlights: ["Spacious cabin", "Signature grille", "Advanced air suspension"],
  },
  {
    name: "Maybach EQS SUV",
    tagline: "Electric luxury without compromise.",
    image: "/images/maybach6.jpg",
    highlights: ["Fully electric drive", "Whisper-quiet ride", "Ambient lighting"],
  },
];

const features = [
  { icon: "bi-gem", title: "Bespoke Craftsmanship", text: "Premium leathers, fine woods and meticulous detailing in every cabin." },
  { icon: "bi-person-workspace", title: "Rear-Seat Comfort", text: "Reclining seats, climate control and entertainment built for relaxing." },
  { icon: "bi-palette", title: "Personalization", text: "Choose colors, trims and finishes to make your Maybach unmistakably yours." },
  { icon: "bi-headset", title: "Concierge Ownership", text: "Dedicated support and priority service for a seamless experience." },
];

// Shows the model's image, or a car icon if there is no image or it fails to load.
function ModelImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="mb-card-img">
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <i className="bi bi-car-front"></i>
      )}
    </div>
  );
}

const MercedesMaybach = () => {
  return (
    <>
      <PageBanner
        title="Mercedes-Maybach"
        subtitle="The Pinnacle of Luxury, Elegance and Prestige."
        backgroundImage="/images/banners/maybach.jpg"
      />

      <div className="mb-page">
        <style>{styles}</style>

        {/* Intro */}
        <section className="mb-intro">
          <Container>
            <p className="mb-muted small mb-2">Home / Vehicles / Mercedes-Maybach</p>
            <h1 className="mb-title mb-2">Luxury, Perfected</h1>
            <p className="mb-soft mb-0" style={{ maxWidth: 560 }}>
              Every Maybach is created to deliver exceptional comfort, refined elegance and
              effortless performance. Explore the models below and find the one that fits your life.
            </p>
          </Container>
        </section>

        {/* Models */}
        <section className="mb-section">
          <Container>
            <p className="mb-label">Our models</p>
            <Row className="g-3">
              {models.map((m) => (
                <Col key={m.name} xs={12} md={6} lg={4}>
                  <Card className="mb-card">
                    <ModelImage src={m.image} alt={m.name} />
                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="fs-5 fw-medium mb-1">{m.name}</Card.Title>
                      <Card.Text className="mb-muted small mb-3">{m.tagline}</Card.Text>
                      <ul className="mb-list mb-3">
                        {m.highlights.map((h) => (
                          <li key={h}>
                            <i className="bi bi-check2" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="d-flex flex-wrap gap-2 mt-auto">
                        <Link to="/build-your-own" className="btn btn-silver btn-sm">Build Yours</Link>
                        <Link to="/current-offers" className="btn btn-outline-silver btn-sm">View Offers</Link>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        {/* Features */}
        <section className="mb-section">
          <Container>
            <p className="mb-label">The Maybach difference</p>
            <Row className="g-4">
              {features.map((f) => (
                <Col key={f.title} xs={12} sm={6} lg={3}>
                  <div className="mb-panel">
                    <i className={`bi ${f.icon} mb-icon`}></i>
                    <h3 className="h6 mt-3 mb-2">{f.title}</h3>
                    <p className="mb-muted mb-0" style={{ fontSize: ".9rem" }}>{f.text}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        {/* CTA */}
        <section className="mb-section pb-5">
          <Container>
            <div className="mb-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
              <div>
                <h2 className="fs-5 fw-medium mb-1">Ready to Experience It?</h2>
                <div className="mb-muted small">Speak with a specialist or schedule a private viewing.</div>
              </div>
              <div className="d-flex gap-2 flex-wrap">
                <Link to="/find-a-dealer" className="btn btn-silver">Find a Dealer</Link>
                <Link to="/finance-lease" className="btn btn-outline-silver">Finance &amp; Lease</Link>
              </div>
            </div>
            <p className="text-center mb-muted small mt-4 mb-0">
              Images, specifications, and availability vary by model and region
            </p>
          </Container>
        </section>
      </div>
    </>
  );
};

export default MercedesMaybach;
