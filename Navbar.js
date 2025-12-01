import React from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="nav-logo">🍴 Restaurant App</span>
      </div>

      <div className="nav-right">
        <Link to="/menu">Menu</Link>
        {token && <Link to="/add-dish">Add Dish</Link>}
        {token ? (
          <button onClick={handleLogout} className="nav-link-button">
            Admin Logout
          </button>
        ) : (
          <Link to="/admin-login">Admin Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;