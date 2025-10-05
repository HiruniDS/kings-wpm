import React, { useState } from "react";
import axios from "axios";
import "../assets/css/AddEmployeeForm.css";
import { FaCheckCircle, FaClock, FaMoneyBillWave, FaUserCheck } from "react-icons/fa";


export default function AddEmployeeForm({ onEmployeeAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    contact: "",
    baseSalary: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "baseSalary" ? Number(value) : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await axios.post("http://localhost:8070/api/employees", formData);
      console.log("Employee added:", res.data);
      setMessage("✅ Employee added successfully!");
      setFormData({ name: "", role: "", contact: "", baseSalary: 0 });
      onEmployeeAdded();
    } catch (err) {
      console.error("Error adding employee:", err);
      setMessage("❌ Failed to add employee: " + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  return (
<div className="emp-container">
 <div className="emp-left">
  <h1 className="text-light fw-bold">
    Welcome to King's Regency Employee Management
  </h1>
  <p className="text-light fw-lighter" style={{ fontSize: "22px" }}>
    Add new employee with their basic salary here
  </p>

  <div className="emp-tips">
    <h4 className="text-light fw-semibold">Admin Rules</h4>
    <ul className="text-light fw-light list-unstyled">
      <li>
        <FaUserCheck className="text-info me-2" />
        Always select the correct employee before saving
      </li>
      <li>
        <FaClock className="text-warning me-2" />
        Ensure Arrival Time is earlier than Leaving Time
      </li>
      <li>
        <FaClock className="text-warning me-2" />
        Lunch Start/End times must not overlap with working hours
      </li>
      <li>
        <FaCheckCircle className="text-success me-2" />
        Double-check OT Hours and Rate before saving
      </li>
      <li>
        <FaMoneyBillWave className="text-success me-2" />
        Base Salary should match the employee’s role and contract
      </li>
    </ul>
  </div>
</div>

      
      {message && (
        <div className={`alert ${message.startsWith("✅") ? "alert-success" : "alert-danger"}`}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit} className="form-emp">
        <div className="mb-3">
          <label className="form-label text-light">Name</label>
          <input
            type="text" name="name" value={formData.name}
            onChange={handleChange} required placeholder="name"
          />
        </div>
        <div className="mb-3">
          <label className="form-label text-light">Role</label>
          <input
            type="text" name="role" value={formData.role}
            onChange={handleChange} required placeholder="cashier"
          />
        </div>
        <div className="mb-3">
         <label className="form-label text-light">Contact</label>
          <input
            type="text" name="contact" value={formData.contact}
            onChange={handleChange} required placeholder="07XXXXXXXX"
          />
        </div>
        <div className="mb-3">
         <label className="form-label text-light">Base Salary</label>
          <input
            type="number" name="baseSalary" value={formData.baseSalary}
            onChange={handleChange} min="0" required placeholder="Rs 0"
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Employee"}
        </button>
      </form>
    </div>
  );
}
