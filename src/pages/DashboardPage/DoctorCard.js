import React from "react";
import "./DoctorCard.css";
import { Link } from "react-router-dom";

function DoctorCard({ doctor, onSelect, closeMenu }) {
  return (
    <div className="doctor-card">
      <img src={doctor.image} alt={doctor.name} />
      <div className="doctor-content">
        <h3>{doctor.name}</h3>
        <p className="specialty">{doctor.specialty}</p>
        
        <div className="doctor-details">
          <div className="detail-row">
            <span className="detail-label">Experience:</span>
            <span className="detail-value">{doctor.experience}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Consultation Fee:</span>
            <span className="fee">${doctor.consultationFee}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Rating:</span>
            <span className="rating">⭐ {doctor.rating}/5</span>
          </div>
        </div>

        <div className="availability">
          <span className="availability-label">Available Days:</span>
          <div className="days-list">
            {doctor.availability.days.map(day => (
              <span key={day} className="day-tag">{day.substring(0, 3)}</span>
            ))}
          </div>
        </div>
      </div>
      
      <button onClick={onSelect}>
        <Link 
          to="/appointment" 
          onClick={closeMenu}
          style={{textDecoration: 'none', color: 'white'}}
        >
          Book Appointment (${doctor.consultationFee})
        </Link>
      </button>
    </div>
  );
}

export default DoctorCard;