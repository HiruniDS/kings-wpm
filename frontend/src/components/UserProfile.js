import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUser, FaEnvelope, FaKey, FaSave } from "react-icons/fa";
import "../assets/css/UserProfile.css";

export default function UserProfile({ user }) {
  const [profile, setProfile] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
    profilePicture: ""
  });

  const [file, setFile] = useState(null);     // for new upload
  const [preview, setPreview] = useState(""); // preview before upload
  const [message, setMessage] = useState("");

  // Load user into profile state
  // Load user into profile state
useEffect(() => {
  if (user) {
    const profilePicUrl = user.profilePicture
      ? `http://localhost:8070${user.profilePicture}` // backend serves /uploads
      : "";

    setProfile({
      username: user.username,
      email: user.email,
      password: "",
      role: user.role,
      profilePicture: profilePicUrl
    });

    setPreview(profilePicUrl);
  }
}, [user]);


  // Handle text input changes
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // Handle file input changes
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  // Submit updated profile
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("email", profile.email);
    if (profile.password) formData.append("password", profile.password);
    if (file) formData.append("profilePicture", file);

    axios
      .put(`http://localhost:8070/user/${user._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        setMessage("Profile updated successfully ✅");
        setProfile({ ...profile, password: "", profilePicture: res.data.user.profilePicture });
        setPreview(res.data.user.profilePicture);
      })
      .catch((err) => {
        setMessage("Failed to update: " + err.message);
      });
  };

  return (
    <div className="container py-5">
      <div className="profile-card mx-auto shadow-lg rounded-4 p-4">
        <h2 className="text-center mb-4 fw-bold">Your Profile</h2>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          {/* Profile Picture Upload */}
          <div className="mb-3 text-center">
            <img
              src={preview || "/default-avatar.png"}
              alt="Profile"
              className="rounded-circle mb-3"
              width="120"
              height="120"
              style={{ objectFit: "cover" }}
            />
            <input
              type="file"
              className="form-control"
              onChange={handleFileChange}
              accept="image/*"
            />
          </div>

          {/* Username */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              <FaUser className="me-2" /> Username
            </label>
            <input
              type="text"
              className="form-control bg-light"
              value={profile.username}
              disabled
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              <FaEnvelope className="me-2" /> Email
            </label>
            <input
              type="email"
              className="form-control bg-light"
              name="email"
              value={profile.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              <FaKey className="me-2" /> New Password
            </label>
            <input
              type="password"
              className="form-control bg-light"
              name="password"
              value={profile.password}
              onChange={handleChange}
              placeholder="Leave blank to keep current password"
            />
          </div>

          {/* Role */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Role</label>
            <input
              type="text"
              className="form-control bg-light"
              value={profile.role}
              disabled
            />
          </div>

          {/* Save button */}
          <button type="submit" className="btn btn-gradient w-100">
            <FaSave className="me-2" /> Save Changes
          </button>

          {/* Message */}
          {message && <div className="alert alert-info mt-3">{message}</div>}
        </form>
      </div>
    </div>
  );
}
