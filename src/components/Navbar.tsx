import React from 'react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="nav-brand">CalcApp</div>
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/calculator" className="nav-link">Calculator</Link>
      </div>
    </nav>
  );
};
