import { useState, useEffect } from 'react';
import axios from 'axios';
import "../assets/css/FloralRequestForm.css";

const decorTypes = [
  "entranceArch", "nameBoard", "poruwa", "tableDecor", "cakeTable", "setteBack",
  "sette", "dinningTable", "milkFountain", "champagneFountain"
];

function capitalizeWords(str) {
  return str.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
}

function CFloralNormalDetails() {
  const [requests, setRequests] = useState([]);
  const customerId = localStorage.getItem("customerId");
  const [visibleSections, setVisibleSections] = useState({});

  useEffect(() => {
    if (customerId) {
      fetchRequests();
    }
  }, [customerId]);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(`http://localhost:8070/api/floralNormalRequest/customer/${customerId}`);
      setRequests(res.data);
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  const handleCustomerResponse = async (requestId, status) => {
    try {
      await axios.patch(`http://localhost:8070/api/floralNormalRequest/customer-response/${requestId}`, {
        customerResponse: {
          status,
          customerResponseTime: new Date()
        }
      });
      alert(`Response "${status}" sent`);
      fetchRequests(); // refresh data
    } catch (err) {
      console.error("Failed to update customer response", err);
      alert("Something went wrong");
    }
  };

  const toggleSection = (requestId, section) => {
    setVisibleSections(prev => ({
      ...prev,
      [requestId]: prev[requestId] === section ? null : section
    }));
  };

  return (
    <div className="floral-request-list">
      <h3 className="mb-4">MY FLORAL REQUESTS</h3>

      {requests.map((req) => (
        <div key={req._id} className="normalDetailsMain">
          <div className="normalDetails">
            <h5><strong>{req.name} - {req.eventType}</strong></h5>

            <div className="main1">
              <div className="sub1">
                <p><strong>Email:</strong> {req.email}</p>
                <p><strong>Phone:</strong> {req.phone}</p>
                <p><strong>Venue:</strong> {req.venue}</p>
              </div>
              <div className="sub1">
                <p><strong>Date:</strong> {new Date(req.date).toLocaleDateString()}</p>
                <p><strong>Time:</strong> {req.startTime?.slice(11, 16)} - {req.endTime?.slice(11, 16)}</p>
                <p><strong>Guest Tables:</strong> {req.guestTableCount}</p>
              </div>
              <div className="sub1">
                <p><strong>Color Palette:</strong> {req.colorPalette?.join(', ')}</p>
                <p><strong>Preferred Flowers:</strong> {req.flowers?.join(', ')}</p>
                <p><strong>Urgency:</strong> {req.urgencyLevel}</p>
              </div>
            </div>

            <div className="buttons">
              <button onClick={() => toggleSection(req._id, "decor")}>
                SELECTED DECOR TYPES
              </button>
              <button onClick={() => toggleSection(req._id, "response")}>
                VIEW RESPONSE
              </button>
            </div>

            {/* Show Decor Items */}
            {visibleSections[req._id] === "decor" && (
              <div className="main2">
                <h6><strong>Selected Decor Items:</strong></h6>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '23px', textAlign: 'left' ,padding:'10px' }}>
                  {decorTypes.map(type => {
                    const decor = req.selectedDecorIds?.[type];
                    return decor ? (
                      <div key={type} className="decorDiv">
                        <h6><strong>{capitalizeWords(type)}</strong>
                        </h6>
                        <img
                          src={`http://localhost:8070${decor.images?.[0]}`}
                          alt={decor.name}
                        />
                        <p><strong>{decor.name}</strong></p>
                        <p>Price: Rs.{decor.price}</p>
                        <p>Size: {decor.size}</p>
                        <p>ID: {decor.itemCode}</p>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            {/* Show Response */}
            {visibleSections[req._id] === "response" && req.response?.description && (
              <div className="responseDetails">
                <h6><strong>Admin Response:</strong></h6>
                <div className="main1">
                  <div className="sub1">
                    <p><strong>Description:</strong> {req.response.description}</p>
                    <p><strong>Alternative Options:</strong> {req.response.alternativeOptions}</p>
                    <p><strong>Meet Time:</strong> {req.response.meetTime && new Date(req.response.meetTime).toLocaleString()}</p>
                  </div>
                  <div className="sub1">
                    <p><strong>Response Time:</strong> {req.response.responseTime && new Date(req.response.responseTime).toLocaleString()}</p>
                    {req.response.customerResponse?.status ? (
                      <>
                        <p><strong>Customer Response:</strong> {req.response.customerResponse.status}</p>
                        <p><strong>Customer Response Time:</strong> {req.response.customerResponse.customerResponseTime && new Date(req.response.customerResponse.customerResponseTime).toLocaleString()}</p>
                      </>
                    ) : (
                      <div className="mt-3">
                        <p><strong>Respond to Admin:</strong></p>
                        <button className="btn btn-success btn-sm me-2" onClick={() => handleCustomerResponse(req._id, "confirmed")}>✅ Confirm</button>
                        <button className="btn btn-danger btn-sm me-2" onClick={() => handleCustomerResponse(req._id, "rejected")}>❌ Reject</button>
                        <button className="btn btn-warning btn-sm" onClick={() => handleCustomerResponse(req._id, "reschedule_requested")}>🔄 Reschedule</button>
                      </div>
                    )}
                  </div>
                  <div className="sub1">
                    {req.response.attachments?.length > 0 && (
                      <div>
                        <strong>Attachments:</strong>
                        <ul>
                          {req.response.attachments.map((file, idx) => (
                            <li key={idx}>
                              <a
                                href={`http://localhost:8070/uploads/${file}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {file}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <p><strong>Quote:</strong> {req.response.quote}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default CFloralNormalDetails;
