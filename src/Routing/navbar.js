import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Home, About, Services, Contact } from "./home";

function Navbar1() {
  return (
    <div style={{ display: "block" }}>
      <nav
        style={{
          backgroundColor: " #333",
          padding: "1rem",
          display: "flex",
          gap: "20px",
          justifContent: "center",
        }}
      >
        <Link
          to="/"
          style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
        >
          Home
        </Link>
        <Link to="/about" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>
          About
        </Link>
        <Link to="/services" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>
          Services
        </Link>
        <Link to="/contact" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>
          Contact
        </Link>
      </nav>

      <div style={{ marginTop: '50px'}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </div>
  );
}

export default Navbar1;
