import React from 'react'
import { Button, Card, Col, Container, Row } from 'react-bootstrap'

const values = [
  { title: 'Luxury', text: "Crafting the world's most desirable vehicles, down to the last detail." },
  { title: 'Performance', text: 'Engineering that delivers power, precision and confidence on every road.' },
  { title: 'Innovation', text: 'Pushing technology forward, from design to the driving experience.' },
  { title: 'Customer Experience', text: 'Exceptional service for every owner, from first visit to every mile.' },
]

const stats = [
  { value: '[YEAR]', label: 'Year founded' },
  { value: '[NUMBER]', label: 'Models in our range' },
  { value: '[NUMBER]', label: 'Countries served' },
  { value: '[NUMBER]', label: 'Dealers worldwide' },
]

const categories = [
  { title: 'Sedans', href: '/sedans', image: '/Crop_Mercedes-Benz_S-Class_sedan…_90de0100.jpg' },
  { title: 'SUVs & Wagons', href: '/suvswagons', image: '/Isolate_Mercedes-Benz_SUV_photo_5f91f817.jpg' },
  { title: 'Coupes & Convertibles', href: '/coupesconvertibles', image: '/Isolate_Mercedes-Benz_coupe_image_0f908ef1.jpg' },
  { title: 'Electric Vehicles', href: '/electricvehicles', image: '/Extracting_Mercedes-AMG_A-Class_…_655c1bd3.jpg' },
  { title: 'Mercedes-AMG', href: '/mercedesamg', image: '/Extracting_Mercedes-AMG_GT_image_8e4f6a7b.jpg' },
  { title: 'Mercedes-Maybach', href: '/mercedesmaybach', image: '/Isolate_car_image_from_grid_5b0d18bf.jpg' },
]

const imgStyle = { objectFit: 'cover', background: '#14151a' }

const AboutUspage = () => {
  return (
    <div className="bg-black text-white">
      {/* Our Story */}
      <Container className="py-5">
        <Row className="align-items-center g-5">
          <Col md={6}>
            <img
              src="/Isolate_Mercedes-Benz_coupe_image_0f908ef1.jpg"
              alt="Mercedes-Benz showroom"
              className="w-100"
              style={{ ...imgStyle, aspectRatio: '4 / 3' }}
            />
          </Col>
          <Col md={6}>
            <p className="text-secondary fw-semibold" style={{ letterSpacing: '0.3em' }}>
              OUR STORY
            </p>
            <h2 className="fw-light mb-3">
              Dedicated to the World's Most Desirable Luxury Vehicles
            </h2>
            <p className="text-light">
              Mercedes-Benz is dedicated to building the world's most desirable luxury vehicles
              and exceptional customer experiences.
            </p>
            <p className="text-light">
              [ADD YOUR COMPANY HISTORY HERE: when you started, what you stand for and what makes
              you different.]
            </p>
            <Button href="/" variant="outline-light" className="rounded-0 text-uppercase">
              Explore Vehicles
            </Button>
          </Col>
        </Row>
      </Container>

      {/* Values */}
      <Container className="pb-5">
        <p className="text-center text-secondary fw-semibold" style={{ letterSpacing: '0.3em' }}>
          WHAT WE STAND FOR
        </p>
        <h2 className="text-center fw-light mb-4">Our Values</h2>
        <Row className="g-3">
          {values.map((v) => (
            <Col md={6} lg={3} key={v.title}>
              <Card bg="dark" text="white" className="h-100 rounded-0 border-secondary">
                <Card.Body className="p-4">
                  <hr className="border-secondary opacity-100 w-25 mt-0" />
                  <Card.Title className="text-uppercase">{v.title}</Card.Title>
                  <Card.Text className="text-light">{v.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Stats */}
      <Container fluid className="py-5 bg-dark border-top border-bottom border-secondary">
        <Row className="text-center g-4">
          {stats.map((s) => (
            <Col xs={6} md={3} key={s.label}>
              <div className="display-5 fw-light">{s.value}</div>
              <div className="text-secondary text-uppercase small" style={{ letterSpacing: '0.2em' }}>
                {s.label}
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Vehicle categories */}
      <Container className="py-5">
        <p className="text-secondary fw-semibold" style={{ letterSpacing: '0.3em' }}>
          THE COLLECTION
        </p>
        <h2 className="fw-light mb-4">Explore Our Vehicles</h2>
        <Row className="g-4">
          {categories.map((c) => (
            <Col md={6} lg={4} key={c.title}>
              <a href={c.href} className="text-white text-decoration-none d-block">
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-100"
                  style={{ ...imgStyle, aspectRatio: '16 / 10' }}
                />
                <div className="d-flex justify-content-between py-3 text-uppercase fw-semibold">
                  <span>{c.title}</span>
                  <span className="text-secondary">→</span>
                </div>
              </a>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Call to action */}
      <Container className="pb-5">
        <div className="border border-secondary p-5">
          <Row className="align-items-center g-3">
            <Col md={8}>
              <h2 className="fw-light">Find Your Mercedes-Benz</h2>
              <p className="text-light mb-0">Build your own or speak to a dealer near you.</p>
            </Col>
            <Col md={4} className="text-md-end">
              <Button href="/buildyourown" variant="light" className="rounded-0 fw-semibold me-2">
                Build Your Own
              </Button>
              <Button href="/findadealer" variant="outline-light" className="rounded-0">
                Find a Dealer
              </Button>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  )
}

export default AboutUspage