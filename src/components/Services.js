import React from "react";
import Palash from "../images/palash.webp";
import { Shield, Clock, Coffee, Map } from "react-feather"; 

export default function Services() {
  return (
    <section id="services" className="py-5">
      <div className="container">
        <div className="row align-items-center g-4">
          {/* Left Image */}
          <div className="col-lg-6">
            <img
              src={Palash}
              alt="Palash"
              className="img-fluid rounded-3 shadow"
            />
          </div>

          {/* Right Content */}
          <div className="col-lg-6">
            <h6 className="text-uppercase text-danger fw-bold mb-2">
              Services
            </h6>
            <h2 className="fw-bold mb-4">Strive Only For The Best.</h2>

            {/* Services list */}
            <div className="d-flex align-items-center mb-3">
              <div className="me-3 p-3 bg-light rounded-circle shadow-sm">
                <Shield size={22} className="text-primary" />
              </div>
              <span className="fw-medium">High Class Security</span>
            </div>

            <div className="d-flex align-items-center mb-3">
              <div className="me-3 p-3 bg-light rounded-circle shadow-sm">
                <Clock size={22} className="text-pink" />
              </div>
              <span className="fw-medium">24 Hours Room Service</span>
            </div>

            <div className="d-flex align-items-center mb-3">
              <div className="me-3 p-3 bg-light rounded-circle shadow-sm">
                <Coffee size={22} className="text-purple" />
              </div>
              <span className="fw-medium">Restaurant</span>
            </div>

            <div className="d-flex align-items-center mb-3">
              <div className="me-3 p-3 bg-light rounded-circle shadow-sm">
                <Map size={22} className="text-danger" />
              </div>
              <span className="fw-medium">Tourist Guide Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
