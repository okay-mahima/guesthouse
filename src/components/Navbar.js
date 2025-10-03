import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

export default function NavigationBar() {
  return (
    <Navbar expand="lg" className="  py-3 fixed-top bg-black shadow-sm"style={{ backgroundColor: "#000" }}>
      <Container>
        <Navbar.Brand href="#home" className="fw-bold">Kingsukh Guest House</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav" className="justify-content-center">
          <Nav>
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#services">Services</Nav.Link>
            <Nav.Link href="#rooms">Rooms</Nav.Link>
            <Nav.Link href="#gallery">Gallery</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <Button variant="danger" href="https://wa.me/919007062180">BOOK NOW</Button>
      </Container>
    </Navbar>
  );
}
