import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaBed, FaUsers, FaUserTie, FaBullhorn, FaGift, FaPagelines } from "react-icons/fa";
import PMAdminPackages from "./PMAdminPackages";
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import "../assets/css/AdminDash.css";
import AddEmployeeForm from "./AddEmployeeForm";
import CreateEmployeeRecord from "./CreateEmployeeRecord";
import AddNoticeForm from "./AddNoticeForm";
import EmployeeDetailsManager from "./EmployeeDetailsManager";
import AdminCakeOrders from "./AdminCakeOrders";
import AdminCakeMarket from "./AdminCakeMarket";
import AllAppointments from "./AllAppointments";
import ReplyCustomization from "./ReplyCustomization";


import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import employeeImg from "../assets/images/team.png"
import bookingImg from "../assets/images/order.png"
import adminWallImg from "../assets/images/weddingwall4.jpg"

export default function AdminDashboard() {
  const [records, setRecords] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [activeSection, setActiveSection] = useState("dashboard");
  

  const [searchName, setSearchName] = useState("");
  const [searchDate, setSearchDate] = useState("");



  const [loading, setLoading] = useState(true);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [loadingEmployeesRecords, setLoadingEmployeesRecords] = useState(true);
  

  const [editingEmp, setEditingEmp] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", role: "", contact: "", baseSalary: "" });
  const [editLoading, setEditLoading] = useState(false);

  const [replyingContact, setReplyingContact] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [sendingReply, setSendingReply] = useState(false);

  const [chartData, setChartData] = useState([]);
  

const processChartData = (bookings) => {
  const countByDate = {};

  bookings.forEach(b => {
    const date = new Date(b.createdAt).toLocaleDateString();
    countByDate[date] = (countByDate[date] || 0) + 1;
  });

  const data = Object.keys(countByDate).map(date => ({
    date,
    totalBookings: countByDate[date]
  }));

  setChartData(data);
};

useEffect(() => {
  axios.get("http://localhost:8070/api/booking")
    .then(res => {
      setBookings(res.data);
      processChartData(res.data);
    })
    .catch(err => console.error("Failed to fetch bookings:", err))
    .finally(() => setLoading(false));
}, []);




  useEffect(() => {
    axios.get("http://localhost:8070/api/booking")
      .then(res => setBookings(res.data))
      .catch(err => console.error("Failed to fetch bookings:", err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    axios.get("http://localhost:8070/api/contact")
      .then(res => setContacts(res.data))
      .catch(err => console.error("Failed to fetch contacts:", err));
  }, []);

  //get all employees
  const fetchEmployees = () => {
    axios.get("http://localhost:8070/api/employees")
      .then(res => setEmployees(res.data))
      .catch(err => console.error("Error fetching employees:", err))
      .finally(() => setLoadingEmployees(false));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  //get all records
  const fetchRecords = () => {
    axios.get("http://localhost:8070/api/employee-records")
      .then(res => setRecords(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoadingEmployeesRecords(false));
  };

   // PDF export
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Employee Records", 14, 10);

    const tableColumn = [
      "Employee",
      "Date",
      "Arrival",
      "Leaving",
      "Lunch",
      "OT Hours",
      "OT Rate",
      "OT Salary",
      "Base Salary",
      "Total Salary",
    ];

    const tableRows = records.map((rec) => [
      rec.employeeId?.name,
      new Date(rec.date).toLocaleDateString(),
      new Date(rec.arrivalTime).toLocaleTimeString(),
      new Date(rec.leavingTime).toLocaleTimeString(),
      `${new Date(rec.lunchStartTime).toLocaleTimeString()} – ${new Date(
        rec.lunchEndTime
      ).toLocaleTimeString()}`,
      rec.otHours,
      rec.otRate,
      rec.otSalary,
      rec.baseSalary,
      rec.totalSalary,
    ]);

    doc.autoTable(tableColumn, tableRows, { startY: 20 });
    doc.save("employee_records.pdf");
  };

  // Excel export
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      records.map((rec) => ({
        Employee: rec.employeeId?.name,
        Date: new Date(rec.date).toLocaleDateString(),
        Arrival: new Date(rec.arrivalTime).toLocaleTimeString(),
        Leaving: new Date(rec.leavingTime).toLocaleTimeString(),
        Lunch: `${new Date(rec.lunchStartTime).toLocaleTimeString()} – ${new Date(
          rec.lunchEndTime
        ).toLocaleTimeString()}`,
        "OT Hours": rec.otHours,
        "OT Rate": rec.otRate,
        "OT Salary": rec.otSalary,
        "Base Salary": rec.baseSalary,
        "Total Salary": rec.totalSalary,
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Employee Records");
    XLSX.writeFile(workbook, "employee_records.xlsx");
  };
  useEffect(() => {
    fetchRecords();
  }, []);

  const handleEdit = (emp) => {
    setEditingEmp(emp);
    setEditForm({ name: emp.name, contact: emp.contact, role: emp.role, baseSalary: emp.baseSalary });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await axios.delete(`http://localhost:8070/api/employees/${id}`);
        fetchEmployees();
      } catch (err) {
        console.error("Delete Error: ", err);
        alert("Failed to delete employee");
      }
    }
  };

  const handleDeleteBtn = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee record?")) {
      try {
        await axios.delete(`http://localhost:8070/api/employee-records/${id}`);
        fetchRecords();
      } catch (err) {
        console.error("Delete Error: ", err);
        alert("Failed to delete record");
      }
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    try {
      await axios.put(`http://localhost:8070/api/employees/${editingEmp._id}`, editForm);
      setEditingEmp(null);
      fetchEmployees();
    } catch (err) {
      console.error("Update error: ", err);
      alert("Failed to update employee");
    }
    setEditLoading(false);
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    setSendingReply(true);
    try {
      await axios.put(`http://localhost:8070/api/contact/${replyingContact._id}/reply`, {
        reply: replyText
      });
      setReplyingContact(null);
      setReplyText("");
      axios.get("http://localhost:8070/api/contact")
        .then(res => setContacts(res.data));
    } catch (err) {
      console.error("Failed to send reply:", err);
      alert("Failed to send reply");
    }
    setSendingReply(false);
  };

  const filteredEmployees = employees.filter((emp) => {
  const matchesName = emp.name.toLowerCase().includes(searchName.toLowerCase());

  const matchesDate = searchDate
    ? new Date(emp.createdAt).toLocaleDateString("en-CA") === searchDate
    : true;

  return matchesName && matchesDate;
});

const filteredRecords = records.filter((rec) => {
  const matchesName = rec.employeeId?.name
    .toLowerCase()
    .includes(searchName.toLowerCase());

  const matchesDate = searchDate
    ? new Date(rec.date).toLocaleDateString("en-CA") === searchDate
    : true;

  return matchesName && matchesDate;
});


  if (loading) return <div className="text-center py-5">Loading data...</div>;

  return (
    <div className="d-flex container-fluid py-5
 "  style={{
    backgroundImage: `url(${adminWallImg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed"
  }}>
      {/* Sidebar */}
      <div
  className="sidebar text-light p-3"
  style={{
    width: "250px",
    backgroundColor: " rgba(32, 31, 31, 0.2)", 
    maxHeight: "400px",                
    borderRadius: "10px",                
  }}
>
  <h4 className="mb-4 text-center border-bottom pb-2 text-light">Admin Panel</h4>
  <ul className="nav flex-column gap-3">
    <li className="nav-item">
  <button className="nav-link btn text-light d-flex align-items-center" onClick={() => setActiveSection("dashboard")} style={{fontSize: "15px"}}>
    Dashboard
  </button>
</li>
   <li className="nav-item">
  <button className="nav-link btn text-light d-flex align-items-center" onClick={() => setActiveSection("employees")} style={{fontSize: "15px"}}>
    Employees
  </button>
</li>
<li className="nav-item">
  <button className="nav-link btn text-light d-flex align-items-center" onClick={() => setActiveSection("orders")} style={{fontSize: "15px"}}>
    Orders
  </button>
</li>
<li className="nav-item">
  <button className="nav-link btn text-light d-flex align-items-center" onClick={() => setActiveSection("packages")} style={{fontSize: "15px"}}>
     Packages
  </button>
</li>
<li className="nav-item">
  <button className="nav-link btn text-light d-flex align-items-center" onClick={() => setActiveSection("inquiries")} style={{fontSize: "15px"}}>
     Inquiries
  </button>
</li>

   
  </ul>
</div>
    <div className="flex-grow-1 p-4">
  {activeSection === "dashboard" && (
    <>
      {/* Header */}
      <div className="text-end mb-4">
        <h2 className="fw-bold text-dark">Welcome, Admin!</h2>
        <p className="text-secondary">Manage hotel & view event package bookings below.</p>
      </div>

      {/* Stats Row */}
      <div className="row g-4 mb-4">
        {/* Employees */}
        <div className="col-md-3">
          <div className="card dashboard-card shadow-sm p-3 text-center">
            <i className="bx bx-user mb-2" style={{ fontSize: "45px", color: "#ff874fff" }}></i>
            <h6 className="fw-semibold text-muted">Total Employees</h6>
            <h2 className="fw-bold">{employees.length}</h2>
          </div>
        </div>

        {/* Orders */}
        <div className="col-md-3">
          <div className="card dashboard-card shadow-sm p-3 text-center">
            <i className="bx bx-shopping-bag mb-2" style={{ fontSize: "45px", color: "#263fffff" }}></i>
            <h6 className="fw-semibold text-muted">Total Orders</h6>
            <h2 className="fw-bold">{bookings.length}</h2>
          </div>
        </div>

        {/* Revenue */}
        <div className="col-md-3">
          <div className="card dashboard-card shadow-sm p-3 text-center">
            <i className="bx bx-dollar-circle mb-2" style={{ fontSize: "45px", color: "#ffc430ff" }}></i>
            <h6 className="fw-semibold text-muted">Total Revenue</h6>
            <h2 className="fw-bold">${/* insert revenue calc */} {bookings.length * 5000}</h2>
          </div>
        </div>

        {/* Profit */}
        <div className="col-md-3">
          <div className="card dashboard-card shadow-sm p-3 text-center">
            <i className="bx bx-line-chart mb-2" style={{ fontSize: "45px", color: "#3fff72ff" }}></i>
            <h6 className="fw-semibold text-muted">Total Profit</h6>
            <h2 className="fw-bold">${/* insert profit calc */} {bookings.length * 2500}</h2>
          </div>
        </div>
      </div>
       <div className="container mt-4">

      <div className="card p-4 my-4 shadow-sm">
        <h4 className="text-light">Total Bookings Per Day</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="totalBookings" fill="#8884d8" name="Bookings"/>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* You can still render your table of bookings below */}
      
    </div>

      <div className="row">
  {/* Column 1 - Notices */}
  <div className="col-md-4">
    <div className="card shadow-sm p-4 h-100">
      <h5 className="fw-bold mb-3 text-light">Notices</h5>
      <AddNoticeForm onNoticeAdded={() => console.log("Notice added")} />
    </div>
  </div>

  {/* Column 2 - Cake Market */}
  <div className="col-md-4">
    <div className="card shadow-sm p-4 h-100">
      <h5 className="fw-bold mb-3 text-light">Cake Market</h5>
      <AdminCakeMarket />
    </div>
  </div>

  {/* Column 3 - Example (Future expansion or another widget) */}
  <div className="col-md-4">
    <div className="card shadow-sm p-4 h-100">
      <h5 className="fw-bold mb-3">Extra Section</h5>
      <p>Placeholder for future data (analytics, reports, etc.)</p>
    </div>
  </div>
</div>

    </>
  )}

  {activeSection === "packages" && (
    <PMAdminPackages />
  )}

{activeSection === "employees" && (
  <>
    {/* Employees Manager Section (Forms + Manager) */}
    <div className="card shadow-sm p-4 mb-4">
      <h3 className="fw-bold text-light mb-3">Employee Details Manager</h3>
      <hr/>
      <p className="text-muted mb-4">
        Manage employees, add new staff, and create their records from here.
      </p>

      {/* Add Employee Form */}
      <div className="mb-4">
        <h5 className="fw-semibold text-light mb-3" style={{textAlign: "center", fontSize: "50px"}}>Add New Employee</h5>
        <AddEmployeeForm onEmployeeAdded={fetchEmployees} />
      </div>

      {/* Employee Details Manager */}
      <div className="mb-4">
        <hr/>
        <h5 className="fw-semibold text-light mb-3">Update Employee Details</h5>
        <EmployeeDetailsManager />
      </div>

      {/* Employee Record Form */}
      <div>
        <hr/>
        <h5 className="fw-semibold text-light mb-3" style={{textAlign: "center", fontSize: "50px", margin: "50px"}}>Add Employee Record</h5>
        <CreateEmployeeRecord onRecordAdded={fetchRecords} />
      </div>
    </div>

    {/* Tables Section */}
    <div className="card shadow-sm p-4 mb-4">
      <h3 className="fw-bold text-light mb-3">Employee Records Overview</h3>
      <hr/>
      <p className="text-muted mb-4">
        View, update, and manage employees and their work records below.
      </p>

      {/* Employees List Table */}
      <div className="d-flex justify-content-between align-items-center mb-3">
  {/* Search by Name */}
  <input
    type="text"
    className="form-control w-50 me-2"
    placeholder="Search by name..."
    value={searchName}
    onChange={(e) => setSearchName(e.target.value)}
  />

  {/* Filter by Date */}
  <input
    type="date"
    className="form-control w-25"
    value={searchDate}
    onChange={(e) => setSearchDate(e.target.value)}
  />
</div>

      <div className="mb-5">
        <h5 className="fw-semibold text-light mb-3">Employees List</h5>
        {loadingEmployees ? (
          <p className="text-muted">Loading employees...</p>
        ) : employees.length > 0 ? (
          <div className="table-responsive">
            <table className="table custom-table align-middle" style={{padding: "10px"}}>
              <thead>
                <tr>
                  <th className="text-light">Name</th>
                  <th className="text-light">Role</th>
                  <th className="text-light">Contact</th>
                  <th className="text-light">Added On</th>
                  <th className="text-light">Base Salary</th>
                  <th className="text-light text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp) => (
                  <tr key={emp._id} >
                    <td className="text-info fw-semibold">{emp.name}</td>
                    <td className="text-primary">{emp.role}</td>
                    <td className="text-secondary">{emp.contact}</td>
                    <td className="text-muted">
                      {new Date(emp.createdAt).toLocaleDateString()}
                    </td>
                    <td className="text-success fw-semibold">{emp.baseSalary}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => handleEdit(emp)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(emp._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">No employees found.</p>
        )}
      </div>

      {/* Employee Records Table */}
      <div>
        <hr/>
        <h5 className="fw-semibold text-light mb-3">Employee Records</h5>
        <div className="d-flex justify-content-between align-items-center mb-3">
  {/* Search by Name */}
  <input
    type="text"
    className="form-control w-50 me-2"
    placeholder="Search by employee name..."
    value={searchName}
    onChange={(e) => setSearchName(e.target.value)}
  />

  {/* Filter by Date */}
  <input
    type="date"
    className="form-control w-25"
    value={searchDate}
    onChange={(e) => setSearchDate(e.target.value)}
  />
</div>

        {loadingEmployeesRecords ? (
          <p className="text-muted">Loading employee records...</p>
        ) : records.length > 0 ? (
          <div className="table-responsive">
            <table className="table custom-table align-middle" style={{padding: "10px"}}>
              <thead>
                <tr>
                  <th className="text-light">Employee</th>
                  <th className="text-light">Date</th>
                  <th className="text-light">Arrival</th>
                  <th className="text-light">Leaving</th>
                  <th className="text-light">Lunch</th>
                  <th className="text-light">OT Hours</th>
                  <th className="text-light">OT Rate</th>
                  <th className="text-light">OT Salary</th>
                  <th className="text-light">Base Salary</th>
                  <th className="text-light">Total Salary</th>
                  <th className="text-center text-light">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((rec) => (
                  <tr key={rec._id}>
                    <td className="text-info fw-semibold">
                      {rec.employeeId?.name}
                    </td>
                    <td className="text-muted">
                      {new Date(rec.date).toLocaleDateString()}
                    </td>
                    <td className="text-muted">{new Date(rec.arrivalTime).toLocaleTimeString()}</td>
                    <td className="text-muted">{new Date(rec.leavingTime).toLocaleTimeString()}</td>
                    <td className="text-secondary">
                      {new Date(rec.lunchStartTime).toLocaleTimeString()} –{" "}
                      {new Date(rec.lunchEndTime).toLocaleTimeString()}
                    </td>
                    <td className="text-info">{rec.otHours}</td>
                    <td className="text-primary">{rec.otRate}</td>
                    <td className="fw-bold text-warning">{rec.otSalary}</td>
                    <td className="text-success">{rec.baseSalary}</td>
                    <td className="fw-bold text-success">{rec.totalSalary}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteBtn(rec._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="d-flex justify-content-end mb-3">
              <button className="btn btn-sm btn-outline-danger me-2" onClick={downloadPDF}>
                Download PDF
              </button>
              <button className="btn btn-sm btn-outline-success" onClick={downloadExcel}>
                Download Excel
              </button>
            </div>

          </div>
        ) : (
          <p className="text-muted">No employee records found.</p>
        )}
      </div>
    </div>
  </>
)}



  {activeSection === "orders" && (
    <>
      
      <AdminCakeOrders />
      <AllAppointments/>
      
<ReplyCustomization/>
         {/* Bookings */}
        <div className="  border-0 p-4 mb-5">
          <h4 className="mb-4 text-dark fw-bold">Event Package Bookings</h4>
          <div className="table-responsive" style={{ maxHeight: "400px", overflowY: "auto" }}>
            <table className="table table-hover align-middle" style={{padding: "10px"}}>
              <thead className="table-light">
                <tr>
                <th className="text-light">ID</th>
                <th className="text-light">User Name</th>
                <th className="text-light">Hall</th>
                <th className="text-light">Decor</th>
                <th className="text-light">Catering</th>
                <th className="text-light">Music</th>
                <th className="text-light">Total ($)</th>
                <th className="text-light">Images</th>
                <th className="text-light">Created</th></tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b._id}>
                    <td className="text-info">{b._id.slice(-5)}</td>
                     
                      <td className="text-secondary">{b.user?.name || "N/A"}</td>
                    <td className="text-success">{b.hall}</td>
                    <td className="text-success">{b.decor}</td>
                    <td className="text-success">{b.catering}</td>
                    <td className="text-success">{b.music}</td>
                    <td className="fw-bold text-primary">${b.total}</td>
                    <td className="text-secondary">{b.images?.length ? b.images.map((img, i) => (<span key={i} className="badge bg-secondary me-1">{img}</span>)) : <span className="text-muted">No images</span>}</td>
                    <td className="text-muted">{new Date(b.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {bookings.length === 0 && <div className="text-center text-muted py-4">No bookings found.</div>}
          </div>
        </div>

{/* Chart for bookings */}

    </>
  )}

  {activeSection === "inquiries" && (
    <>
      
      {/* Inquiry section HTML */}
      {/* Contacts */}
<div className="card shadow-sm border-0 p-4 mb-5 contact-section">
  <h4 className="mb-4 text-light">Contact Messages</h4>

  {contacts.length === 0 ? (
    <div className="text-center text-muted py-4">No Messages found.</div>
  ) : (
    <div className="contact-scroll-wrapper">
      <div className="row g-4">
        {contacts.map((c) => (
          <div className="col-md-6" key={c._id}>
            <div className="contact-card">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h6 className="mb-0 text-primary">#{c._id.slice(-5)}</h6>
                <small className="text-muted">
                  {new Date(c.createdAt).toLocaleString()}
                </small>
              </div>
              <div className="contact-detail">

              <p className="contact-name fw-bold mb-1">{c.name}</p>
              <p className="mb-1"><strong>Email</strong> {c.email}</p>
              <p className="mb-1"><strong>Phone</strong> {c.phone}</p>
              </div>
              <h6 className="text-success" style={{marginTop: 10}}>Message</h6>    
              <div className="contact-message">
                
                <p className="mb-0 text-light" style={{textAlign:"left"}}>{c.message}</p>
              </div>
              {c.replies?.length > 0 && (
                <div className="contact-replies mt-2">
                  <h6 className="text-success">Replies</h6>
                  {c.replies.map((r, i) => (
                    <div key={i} className="reply-item">
                      <small className="text-muted">
                        {new Date(r.date).toLocaleString()}
                      </small>
                      <br />
                      <span className=" text-light">{r.text}</span>
                    </div>
                  ))}
                </div>
              )}
              <button
                className="btn btn-outline-success mt-2"
                onClick={() => setReplyingContact(c)}
              >
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )}
</div> 
    </>
  )}
</div>

      {/* Edit Modal */}
      {editingEmp && (
        <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <h5>Edit Employee</h5>
              <form onSubmit={handleEditSubmit}>
                <div className="mb-3">
                  <label>Name</label>
                  <input type="text" className="form-control" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} required />
                </div>
                <div className="mb-3">
                  <label>Role</label>
                  <input type="text" className="form-control" value={editForm.role} onChange={(e) => setEditForm({ ...editForm, role: e.target.value })} required />
                </div>
                <div className="mb-3">
                  <label>Contact</label>
                  <input type="text" className="form-control" value={editForm.contact} onChange={(e) => setEditForm({ ...editForm, contact: e.target.value })} required />
                </div>
                <div className="mb-3">
                  <label>Base salary</label>
                  <input type="number" className="form-control" value={editForm.baseSalary} onChange={(e) => setEditForm({ ...editForm, baseSalary: e.target.value })} required />
                </div>
                <div className="d-flex justify-content-end gap-2">
                  <button type="button" className="btn btn-secondary" onClick={() => setEditingEmp(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={editLoading}>
                    {editLoading ? "Updating..." : "Update"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Reply Modal */}
      {replyingContact && (
        <div className="modal fade show d-block reply-modal-backdrop" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered reply-modal">
            <div className="modal-content">
              <h5 className="text-secondary fw-bold">Reply to {replyingContact.name}</h5>
              <form onSubmit={handleReplySubmit}>
                <div className="mb-3">
                  <textarea className="form-control" rows="4" placeholder="Type your reply..." value={replyText} onChange={(e) => setReplyText(e.target.value)} required></textarea>
                </div>
                <div className="d-flex justify-content-end gap-2">
                  <button type="button" className="btn btn-secondary" onClick={() => setReplyingContact(null)}>Cancel</button>
                  <button type="submit" className="btn btn-success" disabled={sendingReply}>
                    {sendingReply ? "Sending..." : "Send"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

   
</div>
  );
}
