import React from "react";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-5">
      <div className="container">
        <div className="row text-center text-md-start">
          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p className="d-flex align-items-center">
              <Phone size={22} className="me-2 text-danger" /> +91 9007062180
            </p>
            <p className="d-flex align-items-center">
              <Mail size={22} className="me-2 text-danger" /> info@kingsukhguesthouse.com
            </p>
            <p className="d-flex align-items-center">
              <MapPin size={22} className="me-2 text-danger" /> Beside Barshal Water Tank, <br /> Manpur, Barhanti, WB 723156
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#home" className="text-light text-decoration-none">Home</a></li>
              <li><a href="#about" className="text-light text-decoration-none">About</a></li>
              <li><a href="#rooms" className="text-light text-decoration-none">Rooms</a></li>
              <li><a href="#gallery" className="text-light text-decoration-none">Gallery</a></li>
              <li><a href="#contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Follow Us</h5>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-light me-3">
              <Facebook size={30} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-light">
              <Instagram size={30} />
            </a>
          </div>
        </div>

        <hr className="border-light my-4" />

        <div className="text-center">
          <small>
            © {new Date().getFullYear()} King Sukh Guest House. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
}
