import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AppointmentForm.css";

function AppointmentForm({ doctor, onBook }) {
  const [details, setDetails] = useState({ 
    date: "", 
    time: "", 
    paymentMethod: "card",
    symptoms: "",
    notes: "",
    cardNumber: "",
    expiry: "",
    cvv: ""
  });
  
  const [availableSlots, setAvailableSlots] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  // Mock booked appointments (in real app, this would come from backend)
  const bookedAppointments = {
    "2024-01-15": ["09:00", "10:30", "14:00"],
    "2024-01-16": ["11:00", "15:30"],
  };

  // Filter available slots when date changes
  useEffect(() => {
    if (details.date) {
      const dayName = new Date(details.date).toLocaleDateString('en-US', { weekday: 'long' });
      const isAvailableDay = doctor.availability.days.includes(dayName);
      
      if (!isAvailableDay) {
        setAvailableSlots([]);
        return;
      }

      const bookedForDate = bookedAppointments[details.date] || [];
      const available = doctor.availability.timeSlots.filter(slot => !bookedForDate.includes(slot));
      setAvailableSlots(available);
      
      // Reset time if previously selected time is not available
      if (details.time && !available.includes(details.time)) {
        setDetails(prev => ({ ...prev, time: "" }));
      }
    } else {
      setAvailableSlots([]);
    }
  }, [details.date, doctor]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!details.date || !details.time) {
      alert("Please select both date and time");
      return;
    }

    if (!details.paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    // Validate card details if card payment selected
    if (details.paymentMethod === "card" && (!details.cardNumber || !details.expiry || !details.cvv)) {
      alert("Please fill in all card details");
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    try {
      await processPayment();
      
      // If payment successful, book appointment
      onBook(details);
      
      // Reset form
      setDetails({ 
        date: "", 
        time: "", 
        paymentMethod: "card",
        symptoms: "",
        notes: "",
        cardNumber: "",
        expiry: "",
        cvv: ""
      });
      
      alert(`Appointment booked successfully!\n\nDoctor: ${doctor.name}\nDate: ${details.date}\nTime: ${details.time}\nAmount: $${doctor.consultationFee}`);
      
      // Navigate back to dashboard
      navigate('/dashboard');
      
    } catch (error) {
      alert("Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const processPayment = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate 90% success rate
        Math.random() > 0.1 ? resolve() : reject();
      }, 2000);
    });
  };

  // Format card number with spaces
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    return parts.length ? parts.join(' ') : value;
  };

  // Format expiry date
  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + (v.length > 2 ? '/' + v.substring(2, 4) : '');
    }
    return v;
  };

  // Disable weekends and past dates
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getDayName = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { weekday: 'long' });
  };

  const isDateAvailable = (dateString) => {
    const dayName = getDayName(dateString);
    return doctor.availability.days.includes(dayName);
  };

  return (
    <div className="appointment-form-container">
      <div className="appointment-header">
        <h1>Book Your Appointment</h1>
        <p>Schedule your consultation with our expert doctor</p>
      </div>

      <div className="appointment-content">
        {/* Doctor Information Card */}
        <div className="doctor-card">
          <div className="doctor-image-container">
            <img src={doctor.image} alt={doctor.name} className="doctor-image" />
          </div>
          <div className="doctor-info">
            <h3>{doctor.name}</h3>
            <p className="specialty">{doctor.specialty}</p>
            <div className="doctor-details">
              <div className="detail-item">
                <span className="detail-label">Experience:</span>
                <span className="detail-value">{doctor.experience}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Consultation Fee:</span>
                <span className="detail-value fee">${doctor.consultationFee}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Rating:</span>
                <span className="detail-value">⭐ {doctor.rating}/5</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Available Days:</span>
                <span className="detail-value">{doctor.availability.days.join(', ')}</span>
              </div>
            </div>
            <p className="doctor-description">
              Expert in {doctor.specialty.toLowerCase()} with years of experience in patient care.
            </p>
          </div>
        </div>

        {/* Appointment Form */}
        <div className="booking-form">
          <h2>Appointment Details</h2>
          <form onSubmit={handleSubmit}>
            {/* Date Selection */}
            <div className="form-group">
              <label htmlFor="date">Appointment Date *</label>
              <input
                id="date"
                type="date"
                value={details.date}
                onChange={(e) => setDetails({ ...details, date: e.target.value, time: "" })}
                required
                min={getMinDate()}
              />
              {details.date && !isDateAvailable(details.date) && (
                <div className="error-text">Doctor is not available on {getDayName(details.date)}</div>
              )}
            </div>

            {/* Time Selection */}
            <div className="form-group">
              <label htmlFor="time">Appointment Time *</label>
              <select
                id="time"
                value={details.time}
                onChange={(e) => setDetails({ ...details, time: e.target.value })}
                required
                disabled={!details.date || !isDateAvailable(details.date)}
              >
                <option value="">Select a time</option>
                {availableSlots.map(slot => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {details.date && availableSlots.length === 0 && isDateAvailable(details.date) && (
                <div className="info-text">No available slots for this date</div>
              )}
            </div>

            {/* Symptoms */}
            <div className="form-group">
              <label htmlFor="symptoms">Symptoms / Reason for Visit</label>
              <textarea
                id="symptoms"
                placeholder="Briefly describe your symptoms or reason for consultation..."
                value={details.symptoms}
                onChange={(e) => setDetails({ ...details, symptoms: e.target.value })}
                rows="3"
              />
            </div>

            {/* Additional Notes */}
            <div className="form-group">
              <label htmlFor="notes">Additional Notes (Optional)</label>
              <textarea
                id="notes"
                placeholder="Any additional information for the doctor..."
                value={details.notes}
                onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                rows="2"
              />
            </div>

            {/* Payment Section */}
            <div className="payment-section">
              <h3>Payment Details</h3>
              
              <div className="fee-summary">
                <div className="fee-item">
                  <span>Consultation Fee:</span>
                  <span>${doctor.consultationFee}</span>
                </div>
                <div className="fee-total">
                  <span>Total Amount:</span>
                  <span>${doctor.consultationFee}</span>
                </div>
              </div>

              <div className="form-group">
                <label>Payment Method *</label>
                <div className="payment-options">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={details.paymentMethod === "card"}
                      onChange={(e) => setDetails({ ...details, paymentMethod: e.target.value })}
                    />
                    <span className="payment-icon">💳</span>
                    Credit/Debit Card
                  </label>
                  
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="insurance"
                      checked={details.paymentMethod === "insurance"}
                      onChange={(e) => setDetails({ ...details, paymentMethod: e.target.value })}
                    />
                    <span className="payment-icon">🏥</span>
                    Insurance
                  </label>
                  
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={details.paymentMethod === "upi"}
                      onChange={(e) => setDetails({ ...details, paymentMethod: e.target.value })}
                    />
                    <span className="payment-icon">📱</span>
                    UPI Payment
                  </label>
                </div>
              </div>

              {/* Card Details (show only if card selected) */}
              {details.paymentMethod === "card" && (
                <div className="card-details">
                  <div className="form-group">
                    <label htmlFor="cardNumber">Card Number *</label>
                    <input
                      id="cardNumber"
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={details.cardNumber}
                      onChange={(e) => setDetails({ ...details, cardNumber: formatCardNumber(e.target.value) })}
                      maxLength="19"
                      required
                    />
                  </div>
                  <div className="card-row">
                    <div className="form-group">
                      <label htmlFor="expiry">Expiry Date *</label>
                      <input
                        id="expiry"
                        type="text"
                        placeholder="MM/YY"
                        value={details.expiry}
                        onChange={(e) => setDetails({ ...details, expiry: formatExpiry(e.target.value) })}
                        maxLength="5"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="cvv">CVV *</label>
                      <input
                        id="cvv"
                        type="text"
                        placeholder="123"
                        value={details.cvv}
                        onChange={(e) => setDetails({ ...details, cvv: e.target.value.replace(/\D/g, '') })}
                        maxLength="3"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button 
              type="submit" 
              className="confirm-btn"
              disabled={isProcessing || !details.date || !details.time || !isDateAvailable(details.date)}
            >
              {isProcessing ? (
                <>
                  <div className="spinner"></div>
                  Processing Payment...
                </>
              ) : (
                `Pay $${doctor.consultationFee} & Confirm Booking`
              )}
            </button>

            <div className="security-note">
               Your payment is secure and encrypted
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AppointmentForm;