import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import '../assets/css/Footer.css';

export default function Footer() {
  return (
    <footer className="footer text-light pt-5 pb-3">
      <div className="container">
        <div className="row gy-4">
          
          <div className="col-md-4">
            <h4 className="mb-3 fw-bold">Kings Regency</h4>
            <p style={{textAlign: "left"}}>Experience luxury like never before. Award-winning hospitality, breathtaking views, and unforgettable moments.</p>
          </div>

          <div className="col-md-2">
            <h5 className="mb-3 fw-semibold">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/about" className="footer-link">About</a></li>
              <li><a href="/services" className="footer-link">Services</a></li>
              <li><a href="/contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          <div className="col-md-3">
            <h5 className="mb-3 fw-semibold">Contact</h5>
            <pre style={{textAlign: "left"}}>Email   info@kingsregency.com</pre>
            <pre style={{textAlign: "left"}}>Phone   +94 77 123 4567</pre>
            <pre style={{textAlign: "left"}}>Location   Colombo, Sri Lanka</pre>
          </div>

          <div className="col-md-3">
            <h5 className="mb-3 fw-semibold">Follow Us</h5>
            <div className="d-flex gap-3">
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaLinkedin /></a>
            </div>
          </div>

        </div>

        <hr className="my-4 border-light opacity-50" />

        <div className="text-center small">
          &copy; {new Date().getFullYear()} Kings Regency. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
