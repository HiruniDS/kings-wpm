import React, { useState, useEffect } from "react";
import axios from "axios";
import '../assets/css/Appointments.css';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [editing, setEditing] = useState(null); // appointment being edited
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user")); // must exist before fetch

  const serviceOptions = [
    "Floral Design",
    "Photography & Videography",
    "Bridal Attire",
    "Men’s Attire",
    "Reception Halls & Room Management",
    "Full Wedding",
  ];

  // Fetch appointments of logged-in user
  const fetchAppointments = async () => {
    if (!user?._id) return; // safely check

    try {
      const res = await axios.get(
        `http://localhost:8070/api/appointment/user/${user._id}`, // backend route
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setAppointments(res.data); // backend returns array
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch appointments");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [user?._id]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment?")) return;

    try {
      await axios.delete(`http://localhost:8070/api/appointment/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setAppointments(appointments.filter((a) => a._id !== id));
      setMessage("Appointment deleted successfully");
    } catch (err) {
      console.error(err);
      setMessage("Failed to delete appointment");
    }
  };

  const handleEditClick = (appointment) => {
    setEditing(appointment._id);
    setFormData({
      ...appointment,
      services: appointment.services || [],
      date: appointment.date || "",
    });
  };

  const handleCancelEdit = () => {
    setEditing(null);
    setFormData({});
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let updatedServices = [...(formData.services || [])];
      if (checked) updatedServices.push(value);
      else updatedServices = updatedServices.filter((s) => s !== value);
      setFormData({ ...formData, services: updatedServices });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

 const handleSave = async () => {
  try {
    const res = await axios.put(
      `http://localhost:8070/api/appointment/${editing}`,
      formData,
      {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      }
    );

    const updated = res.data.updatedAppointment;

    if (!updated) {
      setMessage("Error: Updated appointment not returned from server");
      return;
    }

    setAppointments(
      appointments.map((a) => (a._id === editing ? updated : a))
    );

    setMessage("Appointment updated successfully");
    setEditing(null);
    setFormData({});
  } catch (err) {
    console.error(err);
    setMessage("Failed to update appointment");
  }
};

  if (!user) return <p>Loading user info...</p>;

  return (
    <div className="  border-0 p-4 mb-5">
      <h2 className="mb-4 text-dark fw-bold">My Appointments</h2>
      {message && <p className="alert alert-info">{message}</p>}
    <div >
      <table className="mytable">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Description</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Services</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a) => (
            <tr key={a._id}>
              {editing === a._id ? (
                <>
                  <td>
                    <input
                      type="text"
                      name="name"
                      value={formData.name || ""}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      type="email"
                      name="email"
                      value={formData.email || ""}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="phoneNumber"
                      value={formData.phoneNumber || ""}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="description"
                      value={formData.description || ""}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      name="date"
                      value={formData.date?.split("T")[0] || ""}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      type="time"
                      name="time"
                      value={formData.time || ""}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <input
                      type="status"
                      name="status"
                      value={formData.time || ""}
                    />
                  </td>
                  <td>
                    {serviceOptions.map((s) => (
                      <label key={s} style={{ marginRight: "5px" }}>
                        <input
                          type="checkbox"
                          name="services"
                          value={s}
                          checked={(formData.services || []).includes(s)}
                          onChange={handleChange}
                        />{" "}
                        {s}
                      </label>
                    ))}
                  </td>
                  <td>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={handleSave}
                    >
                      Save
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td>{a.name}</td>
                  <td>{a.email}</td>
                  <td>{a.phoneNumber}</td>
                  <td>{a.description}</td>
                  <td>{new Date(a.date).toLocaleDateString()}</td>
                  <td>{a.time}</td>
                  <td>{a.status}</td>
                  <td>{(a.services || []).join(", ")}</td>
                  <td>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleEditClick(a)}
                    style={{width: "100px", margin: "10px"}}>
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(a._id)}
                     style={{width: "100px", margin: "10px"}}>
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
};

export default Appointments;
