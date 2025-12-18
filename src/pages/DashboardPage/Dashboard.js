import React, { useState } from "react";
import DoctorCard from "./DoctorCard";
import "./Dashboard.css"

function DashboardPage({ user, doctors, onBookClick }) {
  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h1>Welcome, {user} </h1>
        <p>Book appointments with our expert doctors</p>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search doctor by name or specialty..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="doctor-list-section">
        <h2>Available Doctors</h2>
        <div className="doctor-list">
          {filteredDoctors.map((doc) => (
            <DoctorCard 
              key={doc.id} 
              doctor={doc} 
              onSelect={() => onBookClick(doc)} 
            />
          ))}
        </div>
        {filteredDoctors.length === 0 && (
          <p className="no-doctors">No doctors found matching your search.</p>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;