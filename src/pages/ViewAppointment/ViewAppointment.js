import React from "react";
import { Link } from "react-router-dom";
import "./ViewAppointment.css";

function ViewAppointment({ user, appointments }) {
  // Get status class based on appointment status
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

  // Get status text for display
  const getStatusText = (status) => {
    switch (status) {
      case "confirmed":
        return "Confirmed ";
      case "pending":
        return "Pending ";
      case "cancelled":
        return "Cancelled ";
      default:
        return "Pending ";
    }
  };

  // Get status description for better user understanding
  const getStatusDescription = (status) => {
    switch (status) {
      case "confirmed":
        return "Your appointment has been confirmed by the admin. Please arrive 10 minutes early.";
      case "pending":
        return "Your appointment is waiting for admin confirmation. You'll be notified once it's confirmed.";
      case "cancelled":
        return "This appointment has been cancelled by the admin.";
      default:
        return "Your appointment is waiting for admin confirmation.";
    }
  };

  // Filter appointments for the current user
  const userAppointments = appointments.filter(appointment => appointment.patient === user);

  // Sort appointments by date (most recent first)
  const sortedAppointments = userAppointments.sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="view-appointment">
      <div className="appointment-header">
        <h1>Your Appointments</h1>
        <p>Hello, {user}! Here are your booked appointments</p>
      </div>

      <div className="appointments-container">
        {sortedAppointments.length > 0 ? (
          <div className="appointments-list">
            {sortedAppointments.map((appointment, index) => (
              <div key={appointment.id || index} className="appointment-card">
                <div className="appointment-info">
                  <div className="appointment-header-row">
                    <h3>Appointment with {appointment.doctor}</h3>
                    <div className="appointment-status">
                      <span className={getStatusClass(appointment.status)}>
                        {getStatusText(appointment.status)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="appointment-details">
                    <div className="detail-group">
                      <p><strong>Date:</strong> {appointment.date}</p>
                      <p><strong>Time:</strong> {appointment.time}</p>
                      <p><strong>Patient:</strong> {appointment.patient}</p>
                    </div>
                    
                    {appointment.amount && (
                      <div className="detail-group">
                        <p><strong>Amount Paid:</strong> ${appointment.amount}</p>
                      </div>
                    )}
                  </div>

                  <div className="status-description">
                    <p>{getStatusDescription(appointment.status)}</p>
                  </div>

                  {/* Show different actions based on status */}
                  <div className="appointment-actions">
                    {appointment.status === "pending" && (
                      <div className="action-info pending">
                        <p>Waiting for admin confirmation. You'll be notified once confirmed.</p>
                      </div>
                    )}
                    
                    {appointment.status === "confirmed" && (
                      <div className="action-info confirmed">
                        <p>Your appointment is confirmed! Please arrive 10 minutes early.</p>
                      </div>
                    )}
                    
                    {appointment.status === "cancelled" && (
                      <div className="action-info cancelled">
                        <p> This appointment has been cancelled. Please book a new appointment if needed.</p>
                        <Link to="/dashboard" className="book-new-btn">
                          Book New Appointment
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-appointments">
            <h2>No Appointments Booked Yet</h2>
            <p>You haven't booked any appointments yet.</p>
            <Link to="/dashboard" className="book-now-btn">
              Book Your First Appointment
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewAppointment;