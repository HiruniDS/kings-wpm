import { useState, useEffect } from 'react';
import axios from 'axios';
import '../assets/css/FloralsAdmin.css';

function AllFloralSpecialDetails() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState(null);
  const [adminResponses, setAdminResponses] = useState({});
  const [activeReply, setActiveReply] = useState(null);

  useEffect(() => {
    fetchAllRequests();
  }, []);

  const fetchAllRequests = () => {
    axios.get(`http://localhost:8070/api/customerFloralSpecialRequest/`)
      .then(res => setRequests(res.data))
      .catch(err => {
        console.error("Fetch failed", err);
        setError("Failed to load requests");
      });
  };

  const handleInputChange = (e, requestId) => {
    const { name, value } = e.target;
    setAdminResponses(prev => ({
      ...prev,
      [requestId]: {
        ...prev[requestId],
        [name]: value
      }
    }));
  };

  const handleFileChange = (e, requestId) => {
    const files = Array.from(e.target.files);
    const fileNames = files.map(file => file.name);
    setAdminResponses(prev => ({
      ...prev,
      [requestId]: {
        ...prev[requestId],
        attachments: fileNames
      }
    }));
  };

  const handleSendReply = async (requestId) => {
    const responseData = adminResponses[requestId];
    if (!responseData || !responseData.description) {
      alert("Please enter a response description.");
      return;
    }

    try {
      await axios.patch(`http://localhost:8070/api/customerFloralSpecialRequest/respond/${requestId}`, {
        response: {
          ...responseData,
          responseTime: new Date()
        },
        status: "responded"
      });

      alert("Reply sent and status updated!");
      setActiveReply(null);
      fetchAllRequests();
    } catch (err) {
      console.error("Failed to send reply:", err);
      alert("Failed to send reply");
    }
  };

  return (
    <div className="special-requests-container">
      <h3>All Floral Special Requests</h3>
      {error && <p className="text-danger">{error}</p>}

      <div className="table-wrapper">
        <table className="requests-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Event</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Venue</th>
              <th>Date</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Tables</th>
              <th>Budget</th>
              <th>Theme</th>
              <th>Colors</th>
              <th>Urgency</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req._id} className="hover-row">
                <td>{req.name}</td>
                <td>{req.eventType}</td>
                <td>{req.email}</td>
                <td>{req.phone}</td>
                <td>{req.venue}</td>
                <td>{new Date(req.date).toLocaleDateString()}</td>
                <td>{new Date(req.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                <td>{new Date(req.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                <td>{req.guestTableCount}</td>
                <td>{req.budget}</td>
                <td>{req.theme}</td>
                <td>{req.colorPalette?.join(', ')}</td>
                <td>{req.urgencyLevel}</td>
                <td>{req.status}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => setActiveReply(req._id)}
                  >
                    Reply
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {activeReply && (
        <div className="reply-popup">
          <div className="reply-content">
            <h5>Admin Reply</h5>
            <textarea
              className="form-control mb-2"
              name="description"
              placeholder="Type your response here..."
              value={adminResponses[activeReply]?.description || ""}
              onChange={(e) => handleInputChange(e, activeReply)}
            />

            <textarea
              className="form-control mb-2"
              name="alternativeOptions"
              placeholder="Alternative options..."
              value={adminResponses[activeReply]?.alternativeOptions || ""}
              onChange={(e) => handleInputChange(e, activeReply)}
            />

            <input
              type="datetime-local"
              className="form-control mb-2"
              name="meetTime"
              value={adminResponses[activeReply]?.meetTime || ""}
              onChange={(e) => handleInputChange(e, activeReply)}
            />

            <input
              type="text"
              className="form-control mb-2"
              name="quote"
              placeholder="Rs. 45,000"
              value={adminResponses[activeReply]?.quote || ""}
              onChange={(e) => handleInputChange(e, activeReply)}
            />

            <input
              type="file"
              className="form-control mb-3"
              multiple
              onChange={(e) => handleFileChange(e, activeReply)}
            />

            <button
              className="btn btn-success me-2"
              onClick={() => handleSendReply(activeReply)}
            >
              Submit
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setActiveReply(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllFloralSpecialDetails;
