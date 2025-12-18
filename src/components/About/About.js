import React from "react";
import "./About.css";
import aboutImg from "../../assets/about.jpg"; // make sure the image exists in assets folder

function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <h2>About Us</h2>
        <p>
          At <strong>DoctorCare</strong>, we aim to connect patients with top healthcare professionals quickly and conveniently. 
          Our platform allows users to search, compare, and book appointments with trusted doctors nearby — 
          saving time and providing better healthcare experiences.
        </p>
        <p>
          With an easy-to-use interface and verified doctors, we ensure that every user can get quality medical 
          consultation at their fingertips. Your health is our priority.
        </p>
        
        {/* Stats Section */}
        <div className="stats-container">
          <div className="stat-item">
            <h3>1000+</h3>
            <p>Happy Patients</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Expert Doctors</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Support Available</p>
          </div>
        </div>
      </div>

      <div className="about-image">
        <img src={aboutImg} alt="About DoctorCare" />
      </div>
    </section>
  );
}

export default About;