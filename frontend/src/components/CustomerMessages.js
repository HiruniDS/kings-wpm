import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/CustomerMessages.css";
import contactImg from "../assets/images/contact.jpg";

export default function CustomerMessages({ customerEmail }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:8070/api/contact/by-email/${customerEmail}`)
      .then(res => {
        setMessages(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load messages:", err);
        setLoading(false);
      });
  }, [customerEmail]);

  if (loading) return <div>Loading your messages...</div>;

  return (
    <div className="customer-messages-container" >
  <h3 style={{textAlign:"center"}}>Your Messages & Replies</h3>
  {messages.length === 0 ? (
    <p className="text-muted mt-3">You haven’t contacted us yet.</p>
  ) : (
    messages.map((msg, idx) => (
      <div key={idx} className="card customer-message-card mb-4">
        <div className="card-body">
          <h5 className="card-title text-light" style={{padding:"20px"}}>
            Message sent on {new Date(msg.createdAt).toLocaleString()}
          </h5>
          <p className="card-text" style={{textAlign:"left"}}>
            <strong>Your message</strong> {msg.message}
          </p>
          
          {msg.replies && msg.replies.length > 0 ? (
            <div className="customer-message-replies">
              <h6>Replies</h6>
              {msg.replies.map((r, i) => (
                <div key={i} className="mb-2">
                  <small>{new Date(r.date).toLocaleString()}</small><br/>
                  <span className="text-gold fw-bold">{r.text}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">No replies yet.</p>
          )}
        </div>
      </div>
    ))
  )}
</div>

  );
}
