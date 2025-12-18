import React, { useState } from "react";
import "./Register.css";

function Register({ onLoginClick, onSuccess }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault(); // Prevent form submission and page refresh
    setError("");

    if (form.name && form.email && form.password) {
      // Registration successful
      alert("Registration successful! Please login with your credentials.");
      setForm({ name: "", email: "", password: "" });
      if (onSuccess) {
        onSuccess();
      }
    } else {
      setError("Please fill in all fields");
    }
  };

  return (
    <div className="register">
      <h2>Create Account</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        {error && <div className="error-message">{error}</div>}

        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account? <span onClick={onLoginClick}>Login</span>
      </p>
    </div>
  );
}

export default Register;