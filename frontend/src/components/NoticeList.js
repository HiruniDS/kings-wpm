import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/NoticeList.css";

export default function NoticeList() {
  const [notices, setNotices] = useState([]);

  const fetchNotices = () => {
    axios.get("http://localhost:8070/api/notices")
      .then(res => setNotices(res.data))
      .catch(err => console.error("Error fetching notices:", err));
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  return (
   <div className="notice-list-container">
      <h3>Latest Notices</h3>
      <div className="row">
        {notices.map(notice => (
          <div key={notice._id} className="col-md-4 mb-4">
            <div className="notice-card">
              {notice.image && (
                <img src={`http://localhost:8070${notice.image}`} 
                     alt="Notice" className="card-img-top" 
                     style={{ maxHeight: "200px", objectFit: "cover" }} />
              )}
              <div className="card-body">
                <h5 className="card-title">{notice.title}</h5>
                <p className="card-text">{notice.content}</p>
              </div>
              <div className="card-footer text-muted">
                {new Date(notice.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        ))}
      </div>
      {notices.length === 0 && <p>No notices found.</p>}
    </div>
  );
}
