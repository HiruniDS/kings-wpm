import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/css/CreateEmployeeRecord.css";
import { FaClock, FaMoneyBillWave } from "react-icons/fa";
export default function CreateEmployeeRecord({ onRecordAdded }) {
  const [employees, setEmployees] = useState([]);
  const [record, setRecord] = useState({
    employeeId: "",
    date: "",
    arrivalTime: "",
    leavingTime: "",
    lunchStartTime: "",
    lunchEndTime: "",
    otHours: 0,
    otRate: 0
  });

  useEffect(() => {
    // fetch employees to populate select dropdown
    axios.get("http://localhost:8070/api/employees")
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8070/api/employee-records", record)
    
      .then(() => {
        alert("Employee record saved!");
          onRecordAdded();  
        setRecord({
          employeeId: "",
          date: "",
          arrivalTime: "",
          leavingTime: "",
          lunchStartTime: "",
          lunchEndTime: "",
          otHours: 0,
          otRate: 0,
          baseSalary: 0
        });
      })
      .catch(err => {
        console.error(err);
        alert("Error saving record.");
      });
  };

  return (
   <div className="record-container">
  <div className="container record-container">
  <div className="row">
    {/* Left Column - Salary Tips */}
    <div className="col-md-6 record-left text-center">
      <h1 className="text-light fw-bold">
        Welcome to King's Regency Employee Management
      </h1>
      <p
        className="text-light fw-lighter"
        style={{ fontSize: "22px", marginTop: "30px" }}
      >
        Add employee records with daily stats and OT salary
      </p>

      <div className="salary-tips mt-4">
        <h4 className="text-light fw-semibold">Salary Calculation</h4>
        <ul className="text-light list-unstyled mt-3">
          <li>
            <FaClock className="text-warning me-2" />
            <strong>OT Hours × OT Rate = OT Salary</strong>
          </li>
          <li>
            <FaMoneyBillWave className="text-success me-2" />
            <strong>OT Salary + Base Salary = Total Salary</strong>
          </li>
        </ul>
      </div>
    </div>

    {/* Right Column - Your Record Form */}
    <div className="col-md-6">
      {/* your form code here */}
    </div>
  </div>
</div>


  <div className="record-right">
    <form onSubmit={handleSubmit} className="form-record">
      <div className="form-grid">
        <div>
          <label className="text-light">Employee</label>
          <select className="text-dark"
            required
            value={record.employeeId}
            onChange={(e) =>
              setRecord({ ...record, employeeId: e.target.value })
            }
          >
            <option value="" >Select Employee</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-light">Date</label>
          <input
            type="date"
            required
            value={record.date}
            onChange={(e) => setRecord({ ...record, date: e.target.value })}
          />
        </div>

        <div>
          <label className="text-light">Arrival Time</label>
          <input
            type="datetime-local"
            required
            value={record.arrivalTime}
            onChange={(e) =>
              setRecord({ ...record, arrivalTime: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-light">Leaving Time</label>
          <input
            type="datetime-local"
            required
            value={record.leavingTime}
            onChange={(e) =>
              setRecord({ ...record, leavingTime: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-light">Lunch Start</label>
          <input
            type="datetime-local"
            required
            value={record.lunchStartTime}
            onChange={(e) =>
              setRecord({ ...record, lunchStartTime: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-light">Lunch End</label>
          <input
            type="datetime-local"
            required
            value={record.lunchEndTime}
            onChange={(e) =>
              setRecord({ ...record, lunchEndTime: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-light">OT Hours</label>
          <input
            type="number"
            value={record.otHours}
            onChange={(e) =>
              setRecord({ ...record, otHours: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-light">OT Rate</label>
          <input
            type="number"
            value={record.otRate}
            onChange={(e) =>
              setRecord({ ...record, otRate: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-light">Base Salary</label>
          <input
            type="number"
            value={record.baseSalary}
            onChange={(e) =>
              setRecord({ ...record, baseSalary: e.target.value })
            }
          />
        </div>
      </div>

      <button type="submit" className="btn-save">
        Save Record
      </button>
    </form>
  </div>
</div>

  );
}
