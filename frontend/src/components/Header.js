import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import '../assets/css/Header.css';

export default function Header({ user, onLogout }) {
  const [inquiryCount, setInquiryCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "student") {
      axios.get(`http://localhost:8070/inquiries?userId=${user._id}`)
        .then(res => setInquiryCount(res.data.length))
        .catch(err => {
          console.error("Failed to fetch inquiries count:", err);
          setInquiryCount(0);
        });
    } else {
      setInquiryCount(0);
    }
  }, [user]);

  const handlePayNow = () => {
    alert("Redirecting to payment...");

    const payment = {
      sandbox: true,
      merchant_id: "", 
      return_url: "http://localhost:3000/payment-success",
      cancel_url: "http://localhost:3000/payment-cancel",
      notify_url: "http://localhost:8070/api/payhere-ipn",

      order_id: "ORDER" + Date.now(),
      items: "Event Booking",
      amount: "5000.00",
      currency: "LKR",
      first_name: user?.username || "Guest",
      last_name: "",
      email: user?.email || "test@example.com",
      phone: "0700000000",
      address: "Colombo",
      city: "Colombo",
      country: "Sri Lanka",
    };

    window.payhere.startPayment(payment);
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar py-3">
      <div className="container-fluid">
        <Link className="navbar-brand brand-art" to="/">
          Kings Regency
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
          data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false"
          aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <Link className="nav-link link-gold fw-bold" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-gold fw-bold" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-gold fw-bold" to="/services">Services</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-gold fw-bold" to="/contact">Contact</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-gold fw-bold" to="/notice-list">Notices</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-gold fw-bold" to="/florals-main">Florals</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-gold fw-bold" to="/cake-design">Cakes</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-gold fw-bold" to="/packages">Packages</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-gold fw-bold" to="/add_appointment">Appointment</Link>
            </li>

            {!user ? (
              <>
                <li className="nav-item mx-2">
                  <Link to="/login" className="btn btn-gold-outline btn-md fw-bold">Login</Link>
                </li>
                <li className="nav-item mx-2">
                  <Link to="/signup" className="btn btn-gold btn-md">Sign Up</Link>
                </li>
              </>
            ) : (
              <li className="nav-item ms-3 dropdown">
                <button
                  className="btn dropdown-toggle d-flex align-items-center profile-btn"
                  id="dropdownUser1"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img
                    src={
                      user?.profilePicture
                        ? `http://localhost:8070${user.profilePicture}` // ✅ uploaded picture
                        : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            user?.username || "User"
                          )}&background=0D8ABC&color=fff` // fallback avatar
                    }
                    alt="profile"
                    width="50"
                    height="50"
                    className="rounded-circle me-2"
                    style={{ objectFit: "cover" }}
                  />
                  </button>

                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownUser1">
                  <li>
                    <h6 className="dropdown-header px-2">
                      Role <span className="text-capitalize">{user.role || "guest"}</span>
                    </h6>
                    <span className="fw-semibold text-white" style={{padding: 10}}>{user.username || "User"}</span>
                    <li><Link className="dropdown-item text-light fw-lighter" to="/profile">Profile</Link></li>
                  </li>

                  <li>
                    <button className="dropdown-item text-light fw-light" onClick={handlePayNow}>
                      Pay Now
                    </button>
                  </li>

                  {user.role === "admin" && (
                    <li>
                      <Link className="dropdown-item text-light fw-lighter" to="/admin">Dashboard</Link>
                      <Link to="/cart" className="btn btn-warning m-3">View Cart</Link>

                    </li>
                  )}
                  {user.role === "customer" && (
                    <li>
                      <Link className="dropdown-item text-light fw-lighter" to="/customer/messages">
                        Inquiries
                      </Link>
                      <Link to="/cart" className="btn btn-warning m-3">View Cart</Link>

                    </li>
                  )}
                   {user.role === "employee" && (
                    <li>
                      <Link className="dropdown-item text-light fw-light" to="">
                        Payments
                      </Link>
                    </li>
                  )}


                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-light fw-lighter" onClick={onLogout}>
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
