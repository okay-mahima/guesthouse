import React from "react";
import aboutImg from "../images/out (1).jpg";
import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div className="row g-5 align-items-center">
          
          {/* Left image */}
          <div className="col-lg-6 text-center">
            <img
              src={aboutImg}
              alt="about King Sukh Guest House"
              className="img-fluid rounded shadow-lg about-img"
            />
          </div>

          {/* Right text */}
          <div className="col-lg-6 about-text">
            <h1 className="text-uppercase text-danger mb-2">About Us</h1>
            <h2 className="fw-bold mb-3 hover-text">
              The <span className="text-danger">Best Holidays</span> Start Here!
            </h2>
            <p className="text-muted mb-4 hover-text">
              Embark on a tranquil journey at <b>King Sukh Guest House</b>, 
              surrounded by the scenic allure of Purulia’s hills and dams. 
              Enjoy unmatched hospitality, relish delightful meals, and 
              unwind in comfort while exploring hidden gems that create 
              memories lasting a lifetime.
            </p>
            <ul className="list-unstyled">
              <li className="d-flex align-items-center mb-2 hover-text">
                <CheckCircle className="text-danger me-2" size={20} />
                24/7 Room Service
              </li>
              <li className="d-flex align-items-center mb-2 hover-text">
                <CheckCircle className="text-danger me-2" size={20} />
                Secure Property
              </li>
              <li className="d-flex align-items-center hover-text">
                <CheckCircle className="text-danger me-2" size={20} />
                On-site Restaurant
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
