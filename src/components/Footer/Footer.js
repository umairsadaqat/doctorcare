import React from "react";
import { Link } from "react-scroll";
import "./Footer.css";
// Import your icons from assets folder
import location_Icon from "../../assets/location-icon.png";
import phoneIcon from "../../assets/phone-icon.png";
import mailIcon from "../../assets/mail-icon.png";


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <h2>DoctorCare</h2>
          <p>Your trusted healthcare partner. Book appointments anytime, anywhere.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="home" smooth={true} duration={500} offset={-70}>Home</Link></li>
            <li><Link to="about" smooth={true} duration={500} offset={-70}>About</Link></li>
            <li><Link to="services" smooth={true} duration={500} offset={-70}>Services</Link></li>
            <li><Link to="contact" smooth={true} duration={500} offset={-70}>Contact</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <div className="contact-item">
            <img src={location_Icon} alt="Location" className="contact-icon" />
            <span>Lahore, Pakistan</span>
          </div>
          <div className="contact-item">
            <img src={phoneIcon} alt="Phone" className="contact-icon" />
            <span>+92 312 3456789</span>
          </div>
          <div className="contact-item">
            <img src={mailIcon} alt="Email" className="contact-icon" />
            <span>support@doctorcare.com</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} DoctorCare Umair. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;