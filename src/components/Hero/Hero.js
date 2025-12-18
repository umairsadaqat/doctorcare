import React from "react";
import "./Hero.css";

function Hero({ onRegisterClick, isModalOpen }) {
  return (
    <div className={`hero ${isModalOpen ? 'blurred' : ''}`} id="hero">
      <div className="hero-content">
        <h1>Welcome to DoctorCare</h1>
        <p>Your trusted platform for finding and booking appointments with top doctors near you.</p>
        <button className="hero-btn" onClick={onRegisterClick}>Get Started</button>
      </div>
    </div>
  );
}

export default Hero;