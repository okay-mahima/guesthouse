import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero d-flex align-items-center">
      <div className="overlay"></div>
      <div className="container text-center text-white">
        <h5 className="fw-light">Simple – Unique – Friendly</h5>
        <h1 className="display-4 fw-bold">
          Make Yourself At Home <br /> In Our <span className="text-danger">Guest House</span>.
        </h1>
      </div>
    </section>
  );
}
<style jsx>{`
  .animated-hover {
    display: inline-block;
    transition: color 0.3s ease;
    cursor: pointer;
  }

  .animated-hover:hover {
    color: #ff4d4d;
    animation: bounce 0.5s;
  }

  .animated-hover span {
    transition: color 0.3s ease;
  }

  .animated-hover:hover span {
    color: #ff0000;
  }

  @keyframes bounce {
    0%   { transform: translateY(0); }
    30%  { transform: translateY(-10px); }
    50%  { transform: translateY(5px); }
    70%  { transform: translateY(-5px); }
    100% { transform: translateY(0); }
  }
`}</style>