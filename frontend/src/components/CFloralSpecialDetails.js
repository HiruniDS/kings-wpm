import { useState, useEffect } from 'react';
import axios from 'axios';

function CFloralSpecialDetails() {
  const [requests, setRequests] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState(null);

  const customerId = localStorage.getItem("customerId");

  useEffect(() => {
    if (customerId) {
      fetchRequests(customerId);
    }
  }, [customerId]);

  const fetchRequests = (id) => {
    axios.get(`http://localhost:8070/api/customerFloralSpecialRequest/customer/${id}`)
      .then(res => setRequests(res.data))
      .catch(err => console.error("Fetch failed", err));
  };

  const handleDeleteClick = async (id) => {
    try {
      await axios.delete(`http://localhost:8070/api/customerFloralSpecialRequest/${id}`);
      setRequests(prev => prev.filter(r => r._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const handleEditClick = (request) => {
    setEditingId(request._id);
    setForm({
      ...request,
      // Format colorPalette array to comma-separated string
      colorPalette: request.colorPalette.join(', '),

      // Convert Date objects to suitable input formats:
      // For date input (yyyy-mm-dd)
      date: request.date ? request.date.split('T')[0] : '',

      // For datetime-local inputs (yyyy-mm-ddTHH:mm)
      startTime: request.startTime ? formatDateTimeLocal(request.startTime) : '',
      endTime: request.endTime ? formatDateTimeLocal(request.endTime) : '',
    });
    setError(null);
  };

  // Helper: format ISO date string or Date object to "YYYY-MM-DDTHH:mm" format for datetime-local input
  const formatDateTimeLocal = (date) => {
    const d = new Date(date);
    const pad = (num) => num.toString().padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm({});
    setError(null);
  };

  const handleSaveClick = async () => {
    try {
      // Prepare updated data with proper parsing
      const updatedData = {
        ...form,
        colorPalette: form.colorPalette.split(',').map(c => c.trim()),
        date: form.date, // date input as yyyy-mm-dd string

        // Convert datetime-local strings to Date objects before sending
        startTime: new Date(form.startTime),
        endTime: new Date(form.endTime),
      };

      // Remove _id from updatedData if present (optional)
      delete updatedData._id;

      const res = await axios.patch(`http://localhost:8070/api/customerFloralSpecialRequest/${form._id}`, updatedData);

      if (res.status === 200) {
        setRequests(prev => prev.map(r => r._id === res.data._id ? res.data : r));
        setEditingId(null);
        setForm({});
        setError(null);
      }
    } catch (err) {
      console.error("Update failed", err);
      setError(err.response?.data?.error || "Update failed");
    }
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="floral-request-list">
      <h3 className="mb-4">All Floral Requests</h3>

      {requests.map((req) => (
        <div key={req._id} className="border p-3 mb-3">
          {editingId === req._id ? (
            <>
              <input name="name" value={form.name} onChange={handleChange} className="form-control mb-2" placeholder="Name" />
              <input name="email" value={form.email} onChange={handleChange} className="form-control mb-2" placeholder="Email" />
              <input name="phone" value={form.phone} onChange={handleChange} className="form-control mb-2" placeholder="Phone" />

              <select name="eventType" value={form.eventType} onChange={handleChange} className="form-control mb-2">
                <option value="wedding">Wedding</option>
                <option value="engagement">Engagement</option>
                <option value="birthday">Birthday</option>
                <option value="corporate event">Corporate Event</option>
                <option value="other">Other</option>
              </select>

              <input name="date" type="date" value={form.date} onChange={handleChange} className="form-control mb-2" />

              <input name="startTime" type="datetime-local" value={form.startTime} onChange={handleChange} className="form-control mb-2" />

              <input name="endTime" type="datetime-local" value={form.endTime} onChange={handleChange} className="form-control mb-2" />

              <input name="venue" value={form.venue} onChange={handleChange} className="form-control mb-2" placeholder="Venue" />
              <input name="guestTableCount" type="number" value={form.guestTableCount} onChange={handleChange} className="form-control mb-2" placeholder="Guest Table Count" />
              <input name="budget" value={form.budget} onChange={handleChange} className="form-control mb-2" placeholder="Budget" />
              <input name="theme" value={form.theme} onChange={handleChange} className="form-control mb-2" placeholder="Theme" />
              <textarea name="description" value={form.description} onChange={handleChange} className="form-control mb-2" placeholder="Description" />
              <input name="colorPalette" value={form.colorPalette} onChange={handleChange} className="form-control mb-2" placeholder="Color Palette (comma-separated)" />
              <input name="servicesRequested" value={form.servicesRequested} onChange={handleChange} className="form-control mb-2" placeholder="Services" />

              <select name="urgencyLevel" value={form.urgencyLevel} onChange={handleChange} className="form-control mb-2">
                <option value="urgent">Urgent</option>
                <option value="normal">Normal</option>
                <option value="flexible">Flexible</option>
              </select>

              <select name="status" value={form.status} onChange={handleChange} className="form-control mb-2">
                <option value="pending">Pending</option>
                <option value="responded">Responded</option>
                <option value="closed">Closed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              {error && <div className="text-danger mb-2">{error}</div>}

              <div className="d-flex gap-2">
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleSaveClick}>Save</button>
              </div>
            </>
          ) : (
            <>
              <h5>{req.name} - {req.eventType}</h5>
              <p><strong>Email:</strong> {req.email}</p>
              <p><strong>Phone:</strong> {req.phone}</p>
              <p><strong>Venue:</strong> {req.venue}</p>
              <p><strong>Date:</strong> {new Date(req.date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> {new Date(req.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {new Date(req.endTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
              <p><strong>Guest Tables:</strong> {req.guestTableCount}</p>
              <p><strong>Budget:</strong> {req.budget}</p>
              <p><strong>Theme:</strong> {req.theme}</p>
              <p><strong>Color Palette:</strong> {req.colorPalette?.join(', ')}</p>
              <p><strong>Status:</strong> {req.status}</p>
              <p><strong>Urgency:</strong> {req.urgencyLevel}</p>
              <p><strong>Requested:</strong> {new Date(req.createdAt).toLocaleString()}</p>

              <div className="d-flex gap-2">
                <button className="btn btn-outline-primary btn-sm" onClick={() => handleEditClick(req)}>Edit</button>
                <button className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteClick(req._id)}>Delete</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default CFloralSpecialDetails;


