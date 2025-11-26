import React from 'react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="page home-page">
      <h1>Welcome to CalcApp</h1>
      <p>A simple, elegant calculator built with React and Vite.</p>
      <Link to="/calculator" className="cta-button">Go to Calculator</Link>
    </div>
  );
};
