import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/css/AdminDash.css";

export default function EmployeeDetailsManager() {
  const [employees, setEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [details, setDetails] = useState({
    bankName: "",
    accountNumber: "",
    dob: "",
    nic: "",
  });


  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:8070/api/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error("Failed to fetch employees", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // When employee is selected
  useEffect(() => {
    const emp = employees.find(e => e._id === selectedId);
    setSelectedEmployee(emp || null);
    if (emp?.details) {
      const d = emp.details;
      setDetails({
        bankName: d.bankName || "",
        accountNumber: d.accountNumber || "",
        dob: d.dob?.slice(0, 10) || "",
        nic: d.nic || "",
      });
    } else {
      setDetails({
        bankName: "",
        accountNumber: "",
        dob: "",
        nic: "",
      });
    }
  }, [selectedId, employees]);

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8070/api/employees/details/${selectedId}`, { details });
      alert("Employee details updated successfully");
      fetchEmployees(); // Refresh list
    } catch (err) {
      console.error("Failed to save details", err);
      alert("Error saving employee details");
    }
  };

  return (
   <div className="container" style={{margin: "auto"}}>
    

      {/* Select Employee */}
      <select
        className="form-select mb-4"
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
      style={{width:"400px"}}>
        <option value="">Select an employee</option>
        {employees.map((emp) => (
          <option key={emp._id} value={emp._id}>
            {emp.name} ({emp.role})
          </option>
        ))}
      </select>

      {/* Form to edit details */}
      {selectedEmployee && (
        <div className="detail-card-div p-4 mb-5">
          <h5 className="mb-3 text-light">Enter Personal Details for {selectedEmployee.name}</h5>
          <form onSubmit={handleSubmit} className="detail-card">
            <div className="mb-3">
               <label className="form-label text-light">Bank</label>
              <input
                type="text"
                className="form-control"
                name="bankName"
                value={details.bankName}
                onChange={handleChange}
                placeholder="Bank Name"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-light">Account Number</label>
              <input
                type="text"
                className="form-control"
                name="accountNumber"
                value={details.accountNumber}
                onChange={handleChange}
                placeholder="Account Number"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-light">Date of Birth</label>
              <input
                type="date"
                className="form-control"
                name="dob"
                value={details.dob}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-light">NIC Number</label>
              <input
                type="text"
                className="form-control"
                name="nic"
                value={details.nic}
                onChange={handleChange}
                placeholder="NIC Number"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{width: "200px"}}>
              Save Details
            </button>
          </form>
        </div>
      )}

      {/* Display all employee details */}
      <div className=" p-4">
        <h5 className="mb-3 text-light fw-bold" >All Employees with Personal Details</h5>
        <div className="table-responsive">
           <table className="table custom-table" style={{padding: "10px"}}>
            <thead>
              <tr>
                <th className="text-light">Name</th>
                <th className="text-light">Bank</th>
                <th className="text-light">Account</th>
                <th className="text-light">DOB</th>
                <th className="text-light">NIC</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp._id}>
                  <td className="text-info">{emp.name}</td>
                  <td className="text-secondary">{emp.details?.bankName || "-"}</td>
                  <td className="text-secondary">{emp.details?.accountNumber || "-"}</td>
                  <td className="text-muted">
                    {emp.details?.dob
                      ? new Date(emp.details.dob).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="text-success">{emp.details?.nic || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
