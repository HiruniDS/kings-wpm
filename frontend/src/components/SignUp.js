import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import AppleSignin from "react-apple-signin-auth";

import "../assets/css/Auth.css";
import apple from "../assets/images/apple-logo.png";
import { AuthContext } from "./AuthContext";


export default function SignUp() {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "customer",
  });

  const navigate = useNavigate();
  const { login } = useContext(AuthContext); // <-- AuthContext login function

  // -------------------
  // Normal Signup + Auto Login
  // -------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8070/user/signup", user);
      const { token, user: savedUser } = res.data;

      // Update AuthContext and localStorage
      login(savedUser, token);

      // Navigate to dashboard
      navigate("/login");
    } catch (err) {
      alert("SignUp failed: " + (err.response?.data || err.message));
    }
  };

  // -------------------
  // Google Signup/Login + Auto Login
  // -------------------
  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse?.credential) {
      return alert("Google credential not received");
    }

    try {
      const res = await axios.post("http://localhost:8070/user/google", {
        tokenId: credentialResponse.credential,
      });

      const { token, user } = res.data;

      // Update AuthContext and localStorage
      login(user, token);

      navigate("/");
    } catch (err) {
      alert("Google SignUp failed: " + (err.response?.data || err.message));
    }
  };

  // -------------------
  // Apple Signup/Login + Auto Login
  // -------------------
  const handleAppleSuccess = async (response) => {
    const idToken = response?.authorization?.id_token;
    if (!idToken) return alert("Apple idToken not received");

    try {
      const res = await axios.post("http://localhost:8070/user/apple", { idToken });
      const { token, user } = res.data;

      // Update AuthContext and localStorage
      login(user, token);

      navigate("/");
    } catch (err) {
      alert("Apple SignUp failed: " + (err.response?.data || err.message));
    }
  };

  // -------------------
  // Render
  // -------------------
  return (
    <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
      <div className="auth-container d-flex align-items-center justify-content-center min-vh-100">
        <div className="login-left-div">
          <h1 className="text-light fw-bold">Welcome to King's Regency</h1>
          <p className="text-light fw-lighter" style={{ fontSize: "30px" }}>
            Join us to explore the world of events and make unforgettable memories.
          </p>
        </div>

        <form className="auth-card shadow-lg rounded-4 p-5" onSubmit={handleSubmit}>
          <h2 className="text-center mb-4 fw-bold">Create Account</h2>

          {/* Username */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter your username"
              required
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="example@mail.com"
              required
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="••••••••"
              required
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
          </div>

          {/* Role */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Role</label>
            <select
              className="form-select form-select-lg"
              value={user.role}
              onChange={(e) => setUser({ ...user, role: e.target.value })}
            >
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          <button type="submit" className="btn btn-gold btn-lg w-100 mb-3">
            Sign Up
          </button>

          {/* Social Signup */}
          <div className="text-center mb-3">
            <small className="text-muted">Or sign up with</small>
          </div>

          <div className="d-flex gap-3 mb-4">
            {/* Google */}
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => alert("Google SignUp Failed")}
            />

            {/* Apple */}
            <AppleSignin
                  authOptions={{
                    clientId: process.env.REACT_APP_APPLE_CLIENT_ID,
                    scope: "email name",
                    redirectURI: process.env.REACT_APP_APPLE_REDIRECT_URI,
                    usePopup: true,
                  }}
                
                  buttonExtraChildren={
                    <img
                      src={apple}
                      alt="Apple"
                      width="28"
                      height="28"
                      style={{ display: "block" }}
                    />
                  }
                  onSuccess={handleAppleSuccess}
                  onError={(err) => alert("Apple SignUp Failed: " + JSON.stringify(err))}
      />

          </div>

          <div className="text-center">
            <small className="text-muted">
              Already have an account?{" "}
              <a href="/login" className="text-decoration-none text-gold fw-bold">
                Login
              </a>
            </small>
          </div>
        </form>
      </div>
    </GoogleOAuthProvider>
  );
}
