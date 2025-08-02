import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Import the CSS

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Intern Dashboard</div>
      <div className="navbar-links">
        <Link to="/">Login</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/rewards">Rewards</Link>
      </div>
    </nav>
  );
}

export default Navbar;
