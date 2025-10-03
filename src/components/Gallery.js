import React from "react";
import g1 from "../images/service.jpg";
import g2 from "../images/recep.jpg";
import g3 from "../images/palash.webp";
import g4 from "../images/out (1).jpg";
import g5 from "../images/large.jpg";
import g6 from "../images/small.jpg";
import g7 from "../images/flower.jpg";


export default function Gallery() {
  return (
    <section id="gallery" className="py-5">
      <div className="container">
        <h2 className="h4 mb-4">Gallery</h2>
        <div className="row g-3">
          {/* Change col-6 col-md-4 to col-4 col-md-3 to make pictures smaller and fit 3 or 4 per row */}
          
          <div className="col-4 col-md-3">
            <img src={g1} alt="Guest House Service Area" className="img-fluid rounded" />
          </div>
          <div className="col-4 col-md-3">
            <img src={g2} alt="Guest House Reception" className="img-fluid rounded" />
          </div>
          <div className="col-4 col-md-3">
            <img src={g3} alt="Palash Flower Scenery" className="img-fluid rounded" />
          </div>
          
          <div className="col-4 col-md-3">
            <img src={g4} alt="Guest House Exterior View" className="img-fluid rounded" />
          </div>
          <div className="col-4 col-md-3">
            <img src={g5} alt="Large Room Interior" className="img-fluid rounded" />
          </div>
          
          <div className="col-4 col-md-3">
            <img src={g6} alt="Small Room Interior" className="img-fluid rounded" />
          </div>

          <div className="col-4 col-md-3">
            <img src={g7} alt="Decorative Flower" className="img-fluid rounded" />
          </div>
          
        </div>
      </div>
    </section>
  );
}