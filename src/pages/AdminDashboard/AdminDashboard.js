import React, { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard({ doctors, setDoctors, appointments, setAppointments }) {
  const [newDoctor, setNewDoctor] = useState({ 
    name: "", 
    specialty: "", 
    image: "",
    experience: "5+ years",
    consultationFee: 50,
    rating: 4.5
  });
  const [showAddForm, setShowAddForm] = useState(false);

  // Handle image file upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (JPEG, PNG, GIF, etc.)');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        // Convert image to data URL and set it in state
        setNewDoctor({...newDoctor, image: reader.result});
      };
      reader.readAsDataURL(file);
    }
  };

  // Add new doctor with complete data structure
  const handleAddDoctor = () => {
    if (newDoctor.name && newDoctor.specialty && newDoctor.experience && newDoctor.consultationFee) {
      const doctor = {
        id: Date.now(),
        name: newDoctor.name,
        specialty: newDoctor.specialty,
        image: newDoctor.image || "https://via.placeholder.com/150",
        experience: newDoctor.experience,
        consultationFee: parseInt(newDoctor.consultationFee) || 50,
        rating: parseFloat(newDoctor.rating) || 4.5,
        availability: {
          days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          timeSlots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"]
        }
      };
      setDoctors([...doctors, doctor]);
      setNewDoctor({ 
        name: "", 
        specialty: "", 
        image: "",
        experience: "5+ years",
        consultationFee: 50,
        rating: 4.5
      });
      setShowAddForm(false);
      alert("Doctor added successfully!");
    } else {
      alert("Please fill in all required fields (Name, Specialty, Experience, Consultation Fee)");
    }
  };

  // Delete doctor
  const handleDeleteDoctor = (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      setDoctors(doctors.filter(doctor => doctor.id !== id));
      alert("Doctor deleted successfully!");
    }
  };

  // Update appointment status - FIXED
  const updateAppointmentStatus = (appointmentId, newStatus) => {
    if (typeof setAppointments === 'function') {
      setAppointments(prevAppointments => 
        prevAppointments.map(appointment => 
          appointment.id === appointmentId 
            ? { ...appointment, status: newStatus }
            : appointment
        )
      );
      alert(`Appointment ${newStatus} successfully!`);
    } else {
      console.error('setAppointments is not a function');
      alert('Error updating appointment status');
    }
  };

  // Cancel appointment - FIXED
  const cancelAppointment = (appointmentId) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      updateAppointmentStatus(appointmentId, "cancelled");
    }
  };

  // Confirm appointment
  const confirmAppointment = (appointmentId) => {
    if (window.confirm("Are you sure you want to confirm this appointment?")) {
      updateAppointmentStatus(appointmentId, "confirmed");
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "confirmed":
        return "status confirmed";
      case "pending":
        return "status pending";
      case "cancelled":
        return "status cancelled";
      default:
        return "status pending";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "confirmed":
        return "Confirmed";
      case "pending":
        return "Pending";
      case "cancelled":
        return "Cancelled";
      default:
        return "Pending";
    }
  };

  // Experience options
  const experienceOptions = [
    "1-2 years",
    "3-5 years", 
    "5-8 years",
    "8-10 years",
    "10+ years",
    "15+ years",
    "20+ years"
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button 
          className="add-doctor-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "Cancel" : "Add New Doctor"}
        </button>
      </div>

      {/* Add Doctor Form */}
      {showAddForm && (
        <div className="add-doctor-form">
          <h3>Add New Doctor</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="doctorName">Doctor Name *</label>
              <input
                id="doctorName"
                type="text"
                placeholder="Enter doctor's full name"
                value={newDoctor.name}
                onChange={(e) => setNewDoctor({...newDoctor, name: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="specialty">Specialty *</label>
              <input
                id="specialty"
                type="text"
                placeholder="e.g., Cardiologist, Dermatologist"
                value={newDoctor.specialty}
                onChange={(e) => setNewDoctor({...newDoctor, specialty: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="experience">Experience *</label>
              <select
                id="experience"
                value={newDoctor.experience}
                onChange={(e) => setNewDoctor({...newDoctor, experience: e.target.value})}
                required
              >
                {experienceOptions.map(exp => (
                  <option key={exp} value={exp}>{exp}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="consultationFee">Consultation Fee ($) *</label>
              <input
                id="consultationFee"
                type="number"
                placeholder="e.g., 50"
                value={newDoctor.consultationFee}
                onChange={(e) => setNewDoctor({...newDoctor, consultationFee: e.target.value})}
                min="1"
                max="1000"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="rating">Rating (1-5)</label>
              <select
                id="rating"
                value={newDoctor.rating}
                onChange={(e) => setNewDoctor({...newDoctor, rating: e.target.value})}
              >
                <option value="4.9">4.9 ⭐</option>
                <option value="4.8">4.8 ⭐</option>
                <option value="4.7">4.7 ⭐</option>
                <option value="4.6">4.6 ⭐</option>
                <option value="4.5">4.5 ⭐</option>
                <option value="4.4">4.4 ⭐</option>
                <option value="4.3">4.3 ⭐</option>
                <option value="4.2">4.2 ⭐</option>
                <option value="4.1">4.1 ⭐</option>
                <option value="4.0">4.0 ⭐</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="doctorImage">Doctor Photo (Optional)</label>
              <input
                id="doctorImage"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
              />
              {newDoctor.image && (
                <div className="image-preview">
                  <p>Image Preview:</p>
                  <img src={newDoctor.image} alt="Preview" style={{width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', marginTop: '0.5rem'}} />
                </div>
              )}
            </div>
          </div>

          <div className="form-preview">
            <h4>Doctor Preview:</h4>
            <div className="preview-card">
              <div className="preview-info">
                <strong>Name:</strong> {newDoctor.name || "Not set"}<br/>
                <strong>Specialty:</strong> {newDoctor.specialty || "Not set"}<br/>
                <strong>Experience:</strong> {newDoctor.experience}<br/>
                <strong>Fee:</strong> ${newDoctor.consultationFee}<br/>
                <strong>Rating:</strong> {newDoctor.rating} ⭐
              </div>
              {newDoctor.image && (
                <div className="preview-image">
                  <img src={newDoctor.image} alt="Doctor preview" style={{width: '80px', height: '80px', objectFit: 'cover', borderRadius: '50%', border: '2px solid #28a745'}} />
                </div>
              )}
            </div>
          </div>

          <button 
            className="submit-doctor-btn"
            onClick={handleAddDoctor}
            disabled={!newDoctor.name || !newDoctor.specialty || !newDoctor.consultationFee}
          >
            Add Doctor to System
          </button>
        </div>
      )}

      <div className="admin-content">
        {/* Doctors Management Section */}
        <div className="doctors-section">
          <h2>Doctors Management ({doctors.length} doctors)</h2>
          <div className="doctors-list">
            {doctors.map(doctor => (
              <div key={doctor.id} className="admin-doctor-card">
                <img src={doctor.image} alt={doctor.name} className="doctor-avatar" />
                <div className="doctor-info">
                  <h3>{doctor.name}</h3>
                  <p className="specialty">{doctor.specialty}</p>
                  <div className="doctor-details">
                    <p className="doctor-detail">
                      <span className="detail-label">Experience:</span>
                      <span className="detail-value">{doctor.experience}</span>
                    </p>
                    <p className="doctor-detail">
                      <span className="detail-label">Consultation Fee:</span>
                      <span className="doctor-fee">${doctor.consultationFee}</span>
                    </p>
                    <p className="doctor-detail">
                      <span className="detail-label">Rating:</span>
                      <span className="doctor-rating">⭐ {doctor.rating}/5</span>
                    </p>
                    <p className="doctor-detail">
                      <span className="detail-label">Available Days:</span>
                      <span className="detail-value">{doctor.availability?.days?.join(', ') || "Mon-Fri"}</span>
                    </p>
                  </div>
                </div>
                <button 
                  className="delete-btn"
                  onClick={() => handleDeleteDoctor(doctor.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Appointments Section */}
        <div className="appointments-section">
          <h2>Appointments ({appointments.length} appointments)</h2>
          {appointments.length > 0 ? (
            <table className="appointments-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.patient}</td>
                    <td>{appointment.doctor}</td>
                    <td>{appointment.date}</td>
                    <td>{appointment.time}</td>
                    <td>${appointment.amount || "N/A"}</td>
                    <td>
                      <span className={getStatusClass(appointment.status)}>
                        {getStatusText(appointment.status)}
                      </span>
                    </td>
                    <td className="action-buttons">
                      {appointment.status === "pending" && (
                        <>
                          <button 
                            className="confirm-btn"
                            onClick={() => confirmAppointment(appointment.id)}
                          >
                            Confirm
                          </button>
                          <button 
                            className="cancel-btn"
                            onClick={() => cancelAppointment(appointment.id)}
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {appointment.status === "confirmed" && (
                        <button 
                          className="cancel-btn"
                          onClick={() => cancelAppointment(appointment.id)}
                        >
                          Cancel
                        </button>
                      )}
                      {appointment.status === "cancelled" && (
                        <span className="cancelled-text">Cancelled</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="no-appointments">No appointments yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;