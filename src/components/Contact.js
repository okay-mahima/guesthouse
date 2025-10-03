import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("✅ Thanks! We will contact you soon.");
  };

  return (
    <section id="contact" className="py-5 bg-light">
      <Container>
        <Row className="justify-content-center mb-5">
          <Col md={8} className="text-center">
            <h6 className="text-uppercase text-danger">Contact</h6>
            <h2 className="fw-bold">Get In Touch</h2>
            <p className="text-muted">
              Have questions or want to book your stay? Reach out and we’ll be happy to assist.
            </p>
          </Col>
        </Row>

        <Row className="g-4">
          {/* Left side info */}
          <Col md={5}>
            <div className="box rounded p-4 h-100">
              <h5 className="fw-bold mb-4">Contact Information</h5>
              <p className="mb-3 d-flex align-items-center">
                <MapPin className="me-2 text-danger" size={20} />
                Beside Barshal Water Tank, Manpur, Barhanti, WB 723156
              </p>
              <p className="mb-3 d-flex align-items-center">
                <Phone className="me-2 text-danger" size={20} />
                +91 9007062180
              </p>
              <p className="mb-3 d-flex align-items-center">
                <Mail className="me-2 text-danger" size={20} />
                info@kingsukhguesthouse.com
              </p>
              <a
                href="https://wa.me/919007062180"
                target="_blank"
                rel="noreferrer"
                className="btn btn-danger mt-3 w-100"
              >
                Chat on WhatsApp
              </a>
            </div>
          </Col>

          {/* Right side form */}
          <Col md={7}>
            <div className="form-box shadow rounded p-4">
              <h5 className="fw-bold mb-4">Send Us a Message</h5>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Your Name"
                    required
                    className="rounded-pill"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="email"
                    placeholder="Your Email"
                    required
                    className="rounded-pill"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Your Message"
                    required
                    className="rounded"
                  />
                </Form.Group>
                <Button type="submit" variant="danger" className="px-4 rounded-pill">
                  Send Message
                </Button>
              </Form>
              {msg && <Alert variant="success" className="mt-3">{msg}</Alert>}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
