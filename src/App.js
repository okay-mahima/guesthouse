import React from "react";
import NavigationBar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Rooms from "./components/Rooms";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Map from "./components/Map";
import Footer from "./components/Footer";


import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <>
      <NavigationBar />
      <Hero />
      <About />
      <Services />
      <Rooms />
      <Gallery />
      <Contact />
      <Map />
      <Footer />
      
    </>
  );
}

export default App;
