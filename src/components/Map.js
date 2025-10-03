import React from "react";

const Map = () => {
  return (
    <div style={{ width: "100%", height: "400px" }}>
      {/* This iframe uses the standard Google Maps embed URL with the specific 
        coordinates or search query for Kingsukh Guest House. 
        It does NOT require an API key. 
      */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3653.640166662446!2d86.99346617511394!3d23.687445793086915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f69741e974e2d3%3A0xc6e4c278929e083c!2sKingsukh%20Guest%20House!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Kingsukh Guest House Location"
      ></iframe>
    </div>
  );
};

export default Map;