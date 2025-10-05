import React from "react";
import { Link } from "react-router-dom";
import '../assets/css/PackageManagement.css';

export default function PMHome() {
  return (
    <div className="pm-hero">
      <div className="pm-hero-overlay">
        <div className="container text-center py-5">
          <h1 className="display-5 fw-bold text-gold">Regency Wedding Pro – Package Management</h1>
          <p className="lead text-light mt-3">Efficient wedding package management with real-time availability, modular selection, and transparent billing.</p>
          <div className="mt-4 d-flex justify-content-center gap-3 flex-wrap">
            <Link className="btn btn-gold" to="/packages">View Packages</Link>
          </div>
        </div>
      </div>
    </div>
  );
}


