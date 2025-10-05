import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import '../assets/css/PackageManagement.css';

const API = "http://localhost:8070/api/pm";

export default function PMAdminDashboard() {
  const [token] = useState(localStorage.getItem('pm_admin_token') || '');
  const auth = useMemo(() => ({ headers: { Authorization: `Bearer ${token}` } }), [token]);
  const [bookings, setBookings] = useState([]);
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState({ name: '', type: 'complete', fixedPrice: 0, modules: [] });
  const [editingBooking, setEditingBooking] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const load = async () => {
    try {
      const [b, p] = await Promise.all([
        axios.get(`${API}/bookings`, auth),
        axios.get(`${API}/packages`)
      ]);
      setBookings(b.data); setPackages(p.data);
    } catch {}
  };
  useEffect(() => { if (token) load(); }, [token]);

  const updateStatus = async (id, status) => { 
    await axios.patch(`${API}/bookings/${id}/status`, { status }, auth); 
    load(); 
  };

  const deleteBooking = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;
    try {
      await axios.delete(`${API}/bookings/${id}`, auth);
      load();
    } catch (e) {
      alert('Failed to delete booking');
    }
  };

  const createPackage = async () => { 
    await axios.post(`${API}/packages`, form, auth); 
    setForm({ name: '', type: 'complete', fixedPrice: 0, modules: [] }); 
    load(); 
  };

  const editPackage = async (pkg) => {
    try {
      await axios.put(`${API}/packages/${pkg._id}`, pkg, auth);
      load();
    } catch (e) {
      alert('Failed to update package');
    }
  };

  const deletePackage = async (pkgId) => {
    if (!window.confirm('Are you sure you want to delete this package?')) return;
    try {
      await axios.delete(`${API}/packages/${pkgId}`, auth);
      load();
    } catch (e) {
      alert('Failed to delete package');
    }
  };

  const handleEditBooking = (booking) => {
    setEditingBooking(booking);
    setShowBookingForm(true);
  };

  const handleSaveBooking = async () => {
    try {
      await axios.put(`${API}/bookings/${editingBooking._id}`, editingBooking, auth);
      setShowBookingForm(false);
      setEditingBooking(null);
      load();
    } catch (e) {
      alert('Failed to update booking');
    }
  };

  return (
    <div className="container py-4">
      <h2 className="text-gold">PM Admin Dashboard</h2>

      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <div className="pm-card h-100">
            <div className="pm-card-body">
              <h6 className="text-gold">Manage Bookings</h6>
              <div className="table-responsive mt-2">
                <table className="table table-dark table-sm">
                  <thead><tr><th>Client</th><th>Date</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {bookings.map(b => (
                      <tr key={b._id}>
                        <td>{b.clientName}</td>
                        <td>{new Date(b.weddingDate).toLocaleDateString()}</td>
                        <td>LKR {b.billing?.total?.toLocaleString()}</td>
                        <td>
                          <select 
                            className="form-select form-select-sm" 
                            value={b.status} 
                            onChange={e => updateStatus(b._id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                        <td className="d-flex gap-1">
                          <button className="btn btn-gold-outline btn-sm" onClick={() => handleEditBooking(b)}>Edit</button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => deleteBooking(b._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="pm-card h-100">
            <div className="pm-card-body">
              <h6 className="text-gold">Manage Packages</h6>
              <div className="mb-2 small text-light">Create a new package</div>
              <div className="row g-2">
                <div className="col-12 col-md-6"><input className="form-control" placeholder="Name" value={form.name} onChange={e=>setForm(f=>({...f, name: e.target.value}))} /></div>
                <div className="col-12 col-md-6">
                  <select className="form-select" value={form.type} onChange={e=>setForm(f=>({...f, type: e.target.value}))}>
                    <option value="complete">Complete</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
                {form.type === 'complete' && (
                  <div className="col-12 col-md-6"><input className="form-control" type="number" placeholder="Fixed price" value={form.fixedPrice} onChange={e=>setForm(f=>({...f, fixedPrice: Number(e.target.value)}))} /></div>
                )}
                <div className="col-12"><button className="btn btn-gold" onClick={createPackage}>Create</button></div>
              </div>

              <hr className="border-secondary" />
              <div className="table-responsive">
                <table className="table table-dark table-sm">
                  <thead><tr><th>Name</th><th>Type</th><th>Price</th><th>Actions</th></tr></thead>
                  <tbody>
                    {packages.map(p => (
                      <tr key={p._id}>
                        <td>{p.name}</td>
                        <td>{p.type}</td>
                        <td>{p.fixedPrice? `LKR ${p.fixedPrice.toLocaleString()}`: '-'}</td>
                        <td>
                          <div className="d-flex gap-1">
                            <button className="btn btn-gold-outline btn-sm" onClick={() => editPackage(p)}>Edit</button>
                            <button className="btn btn-outline-danger btn-sm" onClick={() => deletePackage(p._id)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showBookingForm && editingBooking && (
        <div className="pm-card mt-4">
          <div className="pm-card-body">
            <h5 className="text-gold mb-3">Edit Booking</h5>
            <div className="row g-3">
              <div className="col-md-6">
                <input 
                  className="form-control" 
                  placeholder="Client Name" 
                  value={editingBooking.clientName} 
                  onChange={e => setEditingBooking({...editingBooking, clientName: e.target.value})} 
                />
              </div>
              <div className="col-md-6">
                <input 
                  className="form-control" 
                  placeholder="Contact" 
                  value={editingBooking.contact} 
                  onChange={e => setEditingBooking({...editingBooking, contact: e.target.value})} 
                />
              </div>
              <div className="col-md-6">
                <input 
                  className="form-control" 
                  type="date" 
                  value={new Date(editingBooking.weddingDate).toISOString().split('T')[0]} 
                  onChange={e => setEditingBooking({...editingBooking, weddingDate: e.target.value})} 
                />
              </div>
              <div className="col-md-6">
                <select 
                  className="form-select" 
                  value={editingBooking.status} 
                  onChange={e => setEditingBooking({...editingBooking, status: e.target.value})}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div className="col-12">
                <div className="d-flex gap-2">
                  <button className="btn btn-gold" onClick={handleSaveBooking}>Save Changes</button>
                  <button className="btn btn-gold-outline" onClick={() => {setShowBookingForm(false); setEditingBooking(null);}}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


