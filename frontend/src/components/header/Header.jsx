import React, { useState } from "react";
import "./header.css";
import { Link } from "react-router-dom";

const Header = ({ isAuth }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      {/* Logo */}
      <div className="logo">
        E-Learning
        <span className="logo-dot"></span>
      </div>

      {/* Hamburger (mobile) */}
      <button
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Nav Links */}
      <div className={`link ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/courses" onClick={closeMenu}>Courses</Link>
        <Link to="/about" onClick={closeMenu}>About</Link>
        {isAuth ? (
          <Link to="/account" className="active-btn" onClick={closeMenu}>
            Account
          </Link>
        ) : (
          <Link to="/login" className="active-btn" onClick={closeMenu}>
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;