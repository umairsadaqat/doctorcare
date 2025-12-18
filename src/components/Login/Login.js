import React, { useState } from "react";
import "./Login.css";

function Login({ setUser, setUserRole, onRegisterClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (email && password) {
      // Check if admin login
      if (email === "admin@doctorcare.com" && password === "admin123") {
        setUser("Admin");
        setUserRole("admin");
        console.log("Admin login successful"); // Debug log
      } else {
        // Regular user login
        setUser(email);
        setUserRole("user");
        console.log("User login successful"); // Debug log
      }
      // Clear form
      setEmail("");
      setPassword("");
    } else {
      setError("Please enter both email and password");
    }
  };

  return (
    <div className="login">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <div className="error-message">{error}</div>}

        <button type="submit">Login</button>
      </form>
      
      <p>
        Don't have an account?{" "}
        <span onClick={onRegisterClick}>Register here</span>
      </p>

      <div className="demo-credentials">
        <p><strong>Admin Demo:</strong></p>
        <p>Email: admin@doctorcare.com</p>
        <p>Password: admin123</p>
      </div>
    </div>
  );
}

export default Login;