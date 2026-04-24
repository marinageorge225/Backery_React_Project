import React, { useState } from "react";
import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";
import { FaSignInAlt, FaUserPlus } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar-bakery fixed-top">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">🥐</span>
          <div className="logo-text">
            <h1>M-Bakes Studio</h1>
            <p>Handcrafted with Love</p>
          </div>
        </div>

        <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <li>
            <NavLink to="/home">Home</NavLink>
          </li>
          <li>
            <NavLink to="/parent">Menu</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/visitus">Visit Us</NavLink>
          </li>
        </ul>

        <div className="navbar-right">
          <a href="#order" className="btn-order">
            Order Now
          </a>
          <div className="auth-icons">
            <NavLink to="/login" title="Sign In">
              <FaSignInAlt />
            </NavLink>
            <NavLink to="/register" title="Sign Up">
              <FaUserPlus />
            </NavLink>
          </div>

          {/* Hamburger */}
          {/* <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
