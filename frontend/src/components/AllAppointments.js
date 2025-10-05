import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/css/AdminDash.css";

const AllAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [message, setMessage] = useState("");

  // Fetch all appointments
  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:8070/api/appointment", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch appointments");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Update status
  const updateStatus = async (id, status) => {
  try {
    const res = await axios.put(
      `http://localhost:8070/api/appointment/${id}`,
      { status },
      {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      }
    );

    const updated = res.data.appointment; // ✅ fix here

    setAppointments((appointments) =>
      appointments.map((a) => (a._id === id ? updated : a))
    );

    setMessage(res.data.message || `Appointment ${status}`);
  } catch (err) {
    console.error(err);
    setMessage("Failed to update status");
  }
};


  // Filter appointments based on search and date
  const filteredAppointments = appointments.filter((a) => {
    const matchesName = a.name.toLowerCase().includes(search.toLowerCase());
    const matchesDate = filterDate
      ? new Date(a.date).toLocaleDateString() ===
        new Date(filterDate).toLocaleDateString()
      : true;
    return matchesName && matchesDate;
  });

  return (
    <div className="container py-4">
      <h2 className="mb-3">All Appointments</h2>
      {message && <p className="alert alert-info">{message}</p>}

      <div className="mb-3 d-flex gap-2">
        <input
          type="text"
          placeholder="Search by customer name"
          className="form-control"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="date"
          className="form-control"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
        />
      </div>

     <table className="table table-hover align-middle" style={{padding: "10px"}}>
        <thead>
          <tr>
            <th className="text-light">Name</th>
            <th className="text-light">Email</th>
            <th className="text-light">Phone</th>
            <th className="text-light">Description</th>
            <th className="text-light">Date</th>
            <th className="text-light">Time</th>
            <th className="text-light">Services</th>
            <th className="text-light">Status</th>
            <th className="text-light">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredAppointments.map((a) => (
            <tr key={a._id}>
              <td className="text-primary">{a.name}</td>
              <td className="text-info">{a.email}</td>
              <td className="text-success">{a.phoneNumber}</td>
              <td className="text-secondary">{a.description}</td>
              <td className="text-muted">{new Date(a.date).toLocaleDateString()}</td>
              <td className="text-secondary">{a.time}</td>
              <td className="text-danger">{(a.services || []).join(", ")}</td>
              <td className="text-info">{a.status || "pending"}</td>
              <td className="text-secondary">
                <button
                  className="btn btn-success"
                  onClick={() => updateStatus(a._id, "accepted")}
                  disabled={a.status === "accepted"}
                style={{width: "100px", margin: "10px"}}>
                  Accept
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => updateStatus(a._id, "cancelled")}
                  disabled={a.status === "cancelled"}
                style={{width: "100px", margin: "10px"}}>
                  Cancel
                </button>
              </td>
            </tr>
          ))}
          {filteredAppointments.length === 0 && (
            <tr>
              <td colSpan="9" className="text-center">
                No appointments found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllAppointments;
