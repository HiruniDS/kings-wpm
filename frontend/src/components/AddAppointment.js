import React, { useState, useEffect } from "react";
import axios from "axios";
import Appointments from "./Appointments";

import '../assets/css/AddAppointments.css';


const AddAppointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    description: "",
    date: "",
    time: "",
    services: [],
  });
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null); // logged-in user

  const serviceOptions = [
    "Floral Design",
    "Photography & Videography",
    "Bridal Attire",
    "Men’s Attire",
    "Reception Halls & Room Management",
    "Full Wedding",
  ];

  // Load user info from localStorage on mount
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser._id) {
      setUser(storedUser);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let updatedServices = [...formData.services];
      if (checked) {
        updatedServices.push(value);
      } else {
        updatedServices = updatedServices.filter((s) => s !== value);
      }
      setFormData({ ...formData, services: updatedServices });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || !user._id) {
      setMessage("User not logged in");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8070/api/appointment", // backend endpoint
        { ...formData, user: { _id: user._id, name: user.name } },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setMessage(response.data.message);

      // Reset form
      setFormData({
        name: "",
        email: "",
        phoneNumber: "",
        description: "",
        date: "",
        time: "",
        services: [],
      });
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Error creating appointment");
    }
  };

  return (
    <div className="add-appointment">
      <h2>Book an Appointment</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Describe your request"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        <div>
          <p>Select Services:</p>
          {serviceOptions.map((service) => (
            <label key={service}>
              <input
                type="checkbox"
                name="services"
                value={service}
                checked={formData.services.includes(service)}
                onChange={handleChange}
              />
              {service}
            </label>
          ))}
        </div>

        <button type="submit">Book Appointment</button>
      </form>

      <Appointments/>
     
    </div>
  );
};

export default AddAppointment;
