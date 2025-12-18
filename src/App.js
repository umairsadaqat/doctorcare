import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import doctor1 from "./assets/doctor1.jpg";
import doctor2 from "./assets/doctor2.jpg";
import "./App.css";

// Components
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";

// Pages
import DashboardPage from "./pages/DashboardPage/Dashboard";
import AppointmentForm from "./pages/AppointmentForm/AppointmentForm";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import ViewAppointment from "./pages/ViewAppointment/ViewAppointment";

function App() {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  // Enhanced doctors data with availability and pricing
  const [doctors, setDoctors] = useState([
    { 
      id: 1, 
      name: "Dr. Sarah Khan", 
      specialty: "Cardiologist", 
      image: doctor1,
      experience: "10+ years",
      consultationFee: 80,
      rating: 4.8,
      availability: {
        days: ["Monday", "Tuesday", "Wednesday", "Friday"],
        timeSlots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"]
      }
    },
    { 
      id: 2, 
      name: "Dr. Ahmed Ali", 
      specialty: "Dermatologist", 
      image: doctor2,
      experience: "8+ years",
      consultationFee: 60,
      rating: 4.6,
      availability: {
        days: ["Monday", "Tuesday", "Thursday", "Friday"],
        timeSlots: ["09:30", "10:30", "11:30", "14:30", "15:30"]
      }
    },
    { 
      id: 3, 
      name: "Dr. Ayesha Malik", 
      specialty: "Pediatrician", 
      image: doctor1,
      experience: "12+ years",
      consultationFee: 70,
      rating: 4.9,
      availability: {
        days: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday"],
        timeSlots: ["09:00", "10:00", "11:00", "14:00", "15:00"]
      }
    },
    { 
      id: 4, 
      name: "Dr. Bilal Noor", 
      specialty: "Neurologist", 
      image: doctor2,
      experience: "15+ years",
      consultationFee: 100,
      rating: 4.7,
      availability: {
        days: ["Tuesday", "Wednesday", "Thursday"],
        timeSlots: ["10:00", "11:00", "14:00", "15:00", "16:00"]
      }
    },
    { 
      id: 5, 
      name: "Dr. Alo Noor", 
      specialty: "Neurologist", 
      image: doctor2,
      experience: "7+ years",
      consultationFee: 75,
      rating: 4.5,
      availability: {
        days: ["Monday", "Tuesday", "Thursday", "Friday"],
        timeSlots: ["09:00", "10:30", "14:00", "15:30"]
      }
    }
  ]);

  const [appointments, setAppointments] = useState([]);

  const isModalOpen = showLogin || showRegister;

  const handleLoginClick = () => {
    setShowLogin(true);
  };

  const handleRegisterClick = () => {
    setShowRegister(true);
  };

  const handleCloseModals = () => {
    setShowLogin(false);
    setShowRegister(false);
  };

  const handleBookAppointment = (details) => {
    const newAppointment = {
      id: Date.now(),
      patient: user,
      doctor: selectedDoctor.name,
      doctorId: selectedDoctor.id,
      date: details.date,
      time: details.time,
      paymentMethod: details.paymentMethod,
      amount: selectedDoctor.consultationFee,
      status: "pending", // Changed from "confirmed" to "pending"
      symptoms: details.symptoms,
      notes: details.notes
    };
    setAppointments([...appointments, newAppointment]);
    alert(
      `📅 Appointment requested with ${selectedDoctor.name} on ${details.date} at ${details.time}\nAmount: $${selectedDoctor.consultationFee}\n\nStatus: Pending Admin Approval`
    );
  };

  return (
    <Router>
      <Navbar
        onLoginClick={handleLoginClick}
        onLogout={() => {
          setUser(null);
          setUserRole(null);
        }}
        user={user}
        userRole={userRole}
        showWebsiteNav={!user}
      />

      <Routes>
        {/* Public Route - Website */}
        <Route
          path="/"
          element={
            !user ? (
              <>
                <div id="home">
                  <Hero
                    onRegisterClick={handleRegisterClick}
                    isModalOpen={isModalOpen}
                  />
                </div>
                <div id="about" className={isModalOpen ? 'blurred' : ''}>
                  <About />
                </div>
                <div id="services" className={isModalOpen ? 'blurred' : ''}>
                  <Services />
                </div>
                <div id="contact" className={isModalOpen ? 'blurred' : ''}>
                  <Contact />
                </div>
                <Footer className={isModalOpen ? 'blurred' : ''} />
              </>
            ) : (
              <Navigate to={userRole === 'admin' ? "/admin" : "/dashboard"} replace />
            )
          }
        />

        {/* User Dashboard Route */}
        <Route
          path="/dashboard"
          element={
            user && userRole !== 'admin' ? (
              <DashboardPage
                user={user}
                doctors={doctors}
                onBookClick={(doc) => setSelectedDoctor(doc)}
              />
            ) : !user ? (
              <Navigate to="/" replace />
            ) : (
              <Navigate to="/admin" replace />
            )
          }
        />

        {/* Admin Dashboard Route */}
        <Route
          path="/admin"
          element={
            user && userRole === 'admin' ? (
              <AdminDashboard
                doctors={doctors}
                setDoctors={setDoctors}
                appointments={appointments}
                setAppointments={setAppointments} // ADDED THIS LINE - FIXED!
              />
            ) : !user ? (
              <Navigate to="/" replace />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          }
        />

        {/* Appointment Route */}
        <Route
          path="/appointment"
          element={
            selectedDoctor ? (
              <AppointmentForm
                doctor={selectedDoctor}
                onBook={handleBookAppointment}
              />
            ) : (
              <div className="container">
                <p>Please select a doctor first.</p>
                <button onClick={() => window.history.back()}>Go Back</button>
              </div>
            )
          }
        />
        <Route
          path="/view-appointment"
          element={
            user ? (
              <ViewAppointment
                user={user}
                appointments={appointments}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>

      {/* Popups */}
      {showLogin && (
        <div className="popup">
          <div className="popup-box">
            <button className="close-btn" onClick={handleCloseModals}>✖</button>
            <Login
              setUser={(username) => {
                setUser(username);
                setShowLogin(false);
              }}
              setUserRole={(role) => {
                setUserRole(role);
                setShowLogin(false);
              }}
              onRegisterClick={() => {
                setShowLogin(false);
                setShowRegister(true);
              }}
            />
          </div>
        </div>
      )}

      {showRegister && (
        <div className="popup">
          <div className="popup-box">
            <button className="close-btn" onClick={handleCloseModals}>✖</button>
            <Register
              onSuccess={() => {
                setShowRegister(false);
                setShowLogin(true);
              }}
              onLoginClick={() => {
                setShowRegister(false);
                setShowLogin(true);
              }}
            />
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;