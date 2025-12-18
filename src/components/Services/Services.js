import React from "react";
import "./Services.css";
import service1 from "../../assets/service1.jpg";
import service2 from "../../assets/service2.jpg";
import service3 from "../../assets/service3.jpg";

function Services() {
  return (
    <section className="services" id="services">
      <h2>Our Services</h2>
      <p className="services-intro">
        We offer a variety of healthcare services to help you stay healthy and happy.
      </p>

      <div className="services-container">
        <div className="service-card">
          <img src={service1} alt="General Consultation" />
          <h3>General Consultation</h3>
          <p>Book appointments with top specialists for all your medical needs.</p>
        </div>

        <div className="service-card">
          <img src={service2} alt="Diagnostics" />
          <h3>Diagnostics</h3>
          <p>Access advanced diagnostic labs and get accurate reports quickly.</p>
        </div>

        <div className="service-card">
          <img src={service3} alt="Telemedicine" />
          <h3>Telemedicine</h3>
          <p>Consult doctors from the comfort of your home through video calls.</p>
        </div>
      </div>
    </section>
  );
}

export default Services;
