import React, { useState } from "react";
import axios from "axios";
import "../assets/css/AddNoticeForm.css";

export default function AddNoticeForm({ onNoticeAdded }) {
  const [form, setForm] = useState({ title: "", content: "", image: null });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", form.title);
    data.append("content", form.content);
    data.append("image", form.image);

    setLoading(true);
    axios.post("http://localhost:8070/api/notices", data)
      .then(() => {
        alert("Notice added!");
        setForm({ title: "", content: "", image: null });
        onNoticeAdded();
      })
      .catch(err => {
        console.error(err);
        alert("Error adding notice");
      })
      .finally(() => setLoading(false));
  };

  return (
   <div className="add-notice-form">
      <h4 className="text-light">Add Notice</h4>
      <form onSubmit={handleSubmit}>
       < label className="form-label text-light">Title</label>
        <input type="text" className="form-control mb-2" placeholder="Title"
          value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />

          <label className="form-label text-light">Content</label>
        <textarea className="form-control mb-2" placeholder="Content"
          value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required />
        <input type="file" className="form-control mb-2"
          onChange={(e) => setForm({ ...form, image: e.target.files[0] })} />
        <button className="btn btn-primary w-100" type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Notice"}
        </button>
      </form>
    </div>
  );
}
