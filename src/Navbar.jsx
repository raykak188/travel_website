import React from 'react';
import { Link } from 'react-router-dom';
import './Everest1.css';

function Navbar() {
  return (
    <div className="navbar">
      <div className="nav1">
        <h1 className="libre-baskerville-regular">Everest</h1>
      </div>
      <div className="nav2">
        <ul className="nav3">
          <li><Link to="/about">About</Link></li>
          <li><Link to="/project">Projects</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/plans">Plans & Pricing</Link></li>
          <li><Link to="/tools">Tools & Tips</Link></li>
          <li>More</li>
          <li><i className="fa-solid fa-user"></i></li>
          <li><Link to="/login">Log in</Link></li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
