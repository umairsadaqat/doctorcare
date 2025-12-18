import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import menu_icon from "../../assets/menu-icon.png";
import close_icon from "../../assets/close-icon.png";

function Navbar({ onLoginClick, onLogout, user, userRole, showWebsiteNav }) {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();

  // Sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle mobile menu
  const toggleMenu = () => setMobileMenu(!mobileMenu);

  // Close menu after clicking a link
  const closeMenu = () => setMobileMenu(false);

  const handleLogoClick = () => {
    if (user) {
      if (userRole === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      navigate('/');
    }
    closeMenu();
  };

  return (
    <nav className={`navbar-container ${sticky ? "dark-nav" : ""} ${user ? "logged-in" : ""}`}>
      <div className="logo-container">
        <h2 className="logo-text" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          DoctorCare
        </h2>
      </div>

      <ul className={mobileMenu ? "mobile-menu-open" : "hide-mobile-menu"}>
        {/* Show website navigation only when showWebsiteNav is true */}
        {showWebsiteNav ? (
          <>
            <li>
              <a href="#hero" onClick={closeMenu}>Home</a>
            </li>
            <li>
              <a href="#about" onClick={closeMenu}>About</a>
            </li>
            <li>
              <a href="#services" onClick={closeMenu}>Services</a>
            </li>
            <li>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </li>
          </>
        ) : (
          user && (
            <>
              <li>
                <Link to={userRole === 'admin' ? "/admin" : "/dashboard"} onClick={closeMenu}>
                  Dashboard
                </Link>
              </li>
              {userRole !== 'admin' && (
                <li>
                  <Link to="/view-appointment" onClick={closeMenu}>
                    View Appointment
                  </Link>
                </li>
              )}
            </>
          )
        )}

        {/* Login / Logout Button */}
        <li>
          {!user ? (
            <button className="nav-btn1" onClick={() => { onLoginClick(); closeMenu(); }}>
              Login
            </button>
          ) : (
            <div className="user-nav-section">
              <span className="user-info">Welcome, {user}</span>
              {userRole === 'admin' && <span className="admin-badge">Admin</span>}
              <button className="nav-btn" onClick={() => { onLogout(); closeMenu(); navigate('/'); }}>
                Logout
              </button>
            </div>
          )}
        </li>
      </ul>

      <img
        src={mobileMenu ? close_icon : menu_icon}
        alt="menu toggle icon"
        className="menu-icon"
        onClick={toggleMenu}
      />
    </nav>
  );
}

export default Navbar;