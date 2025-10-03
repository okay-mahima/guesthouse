import React from "react";
import room1 from "../images/room1.jpg";
import room2 from "../images/large.jpg";
import { Heart, Star, RefreshCcw } from "react-feather"; // For icons

export default function Rooms() {
  return (
    <section id="rooms" className="py-5" style={{ backgroundColor: "#FFDDE6" }}>
      <div className="container">
        <p className="text-uppercase mb-1" style={{ letterSpacing: "2px" }}>Our Living Room</p>
        <h2 className="mb-5" style={{ fontWeight: "700" }}>
          The Most Memorable Rest <br /> Time Starts Here.
        </h2>

        <div className="row g-4">
          {/* Room 1 */}
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-sm rounded">
              <img src={room1} className="card-img-top" alt="Cozy Haven Room"/>
              <div className="card-body">
                <div className="d-flex mb-2">
                  <Heart className="me-2" />
                  <RefreshCcw className="me-2" />
                  <Star />
                </div>
                <h5>Cozy Haven Room</h5>
                <p className="small text-muted">
                  Escape to comfort in our Cozy Haven Room, a snug retreat designed for intimate relaxation.
                </p>
                <strong>Starting from Rs. 1000/night</strong>
                <a href="https://wa.me/919007062180" className="btn btn-pink w-100 mt-3">
                  BOOK NOW
                </a>
              </div>
            </div>
          </div>

          {/* Room 2 */}
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-sm rounded">
              <img src={room2} className="card-img-top" alt="Spacious Serenity Suite"/>
              <div className="card-body">
                <div className="d-flex mb-2">
                  <Heart className="me-2" />
                  <RefreshCcw className="me-2" />
                  <Star />
                </div>
                <h5>Spacious Serenity Suite</h5>
                <p className="small text-muted">
                  Indulge in luxury and ample space in our Spacious Serenity Suite, where tranquility meets roomy elegance.
                </p>
                <strong>Starting from Rs. 1500/night</strong>
                <a href="https://wa.me/919007062180" className="btn btn-pink w-100 mt-3">
                  BOOK NOW
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        .btn-pink {
          background-color: #ff2d77;
          color: white;
        }
        .btn-pink:hover {
          background-color: #e02566;
          color: white;
        }
      `}</style>
    </section>
  );
}
