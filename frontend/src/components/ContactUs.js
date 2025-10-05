import React, { useState } from "react";
import axios from "axios";
import "../assets/css/ContactUs.module.css"; // still keeps your scoped CSS if you want
import contactImg from "../assets/images/contact.jpg";

const ContactUs = () => {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [status, setStatus] = useState({ loading: false, success: "", error: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: "", error: "" });

    axios.post("http://localhost:8070/api/contact", { ...contact, createdAt: new Date() })
      .then(() => {
        setStatus({ loading: false, success: "Thank you for contacting us! We'll get back to you soon.", error: "" });
        setContact({ name: "", email: "", phone: "", message: "" });
      })
      .catch(() => {
        setStatus({ loading: false, success: "", error: "Something went wrong. Please try again." });
      });
  };

  return (
    <div 
      className="container-fluid py-5"
      style={{
  backgroundImage: `url(${contactImg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
}}

    >
      <div className="row justify-content-center align-items-center">
        
        {/* Left side - Quote */}
        <div className="col-lg-5 text-light p-5">
          <h2 className="fw-bold mb-4">Let's make your event unforgettable!</h2>
          <p className="lead">
            At Kings Regency, we turn your dreams into stunning realities. From elegant weddings to dynamic corporate events, our team crafts every detail to perfection.
          </p>
          <blockquote className="blockquote mt-4">
            <p className="mb-0">"Creating memories, one event at a time."</p>
          </blockquote>
        </div>

        {/* Right side - Form */}
        <div className="col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5 bg-white rounded-4">
              <h2 className="text-center mb-4 fw-light text-dark">Contact Us</h2>
              <p className="text-center text-muted mb-5">
                We'd love to hear from you. Please fill out the form below.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Name</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    required
                    placeholder="Your Name"
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    required
                    placeholder="Your Email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Phone</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    required
                    placeholder="Your Phone Number"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea
                    className="form-control form-control-lg"
                    rows="4"
                    required
                    placeholder="Your Message"
                    value={contact.message}
                    onChange={(e) => setContact({ ...contact, message: e.target.value })}
                  ></textarea>
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={status.loading}
                  >
                    {status.loading ? "Sending..." : "Send Message"}
                  </button>
                </div>

                {status.success && (
                  <div className="alert alert-success mt-4 text-center">
                    {status.success}
                  </div>
                )}
                {status.error && (
                  <div className="alert alert-danger mt-4 text-center">
                    {status.error}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;
