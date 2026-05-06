import React, { useState } from "react";
import "./Navbar.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaSignInAlt,
  FaUserPlus,
  FaShoppingBag,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";

// Replace the mock useAuth() in Navbar.jsx with this:

const useAuth = () => {
  const token = localStorage.getItem("token");
  const stored = localStorage.getItem("user");

  let user = null;
  try {
    user = stored ? JSON.parse(stored) : null;
  } catch {
    user = null;
  }

  return { user, isLoggedIn: !!token };
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = () => {
    setDropdownOpen(false);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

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

          {isLoggedIn ? (
            // ── Logged-in: Avatar + Dropdown ──
            <div
              className="user-menu"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className="avatar-btn"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-label="User menu"
              >
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="avatar"
                    className="avatar-img"
                  />
                ) : (
                  <span className="avatar-initials">
                    {getInitials(user?.name)}
                  </span>
                )}
                <FaChevronDown
                  className={`chevron ${dropdownOpen ? "open" : ""}`}
                />
              </button>

              {dropdownOpen && (
                <div className="user-dropdown">
                  {/* User info header */}
                  <div className="dropdown-header">
                    <span className="dropdown-name">
                      {user?.name || "User"}
                    </span>
                    <span className="dropdown-email">{user?.email || ""}</span>
                  </div>

                  <div className="dropdown-divider" />

                  <NavLink
                    to="/orders"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <FaShoppingBag /> My Orders
                  </NavLink>

                  <NavLink
                    to="/profile"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <FaUser /> Profile
                  </NavLink>

                  <NavLink
                    to="/settings"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <FaCog /> Settings
                  </NavLink>

                  <div className="dropdown-divider" />

                  <button
                    className="dropdown-item logout-item"
                    onClick={handleLogout}
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            // ── Logged-out: Sign In / Sign Up icons ──
            <div className="auth-icons">
              <NavLink to="/login" title="Sign In">
                <FaSignInAlt />
              </NavLink>
              <NavLink to="/register" title="Sign Up">
                <FaUserPlus />
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
