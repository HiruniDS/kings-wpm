import React, { useState } from "react";
import axios from "axios";
import '../assets/css/PackageManagement.css';

const API = "http://localhost:8070/api/pm";

export default function PMAdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(null);

  const login = async () => {
    setMsg(null);
    try {
      const res = await axios.post(`${API}/admin/login`, { email, password });
      localStorage.setItem('pm_admin_token', res.data.token);
      setMsg({ type: 'success', text: 'Logged in. You can access admin pages now.'});
    } catch (e) { setMsg({ type: 'danger', text: e.response?.data?.message || 'Login failed' }); }
  };

  return (
    <div className="container py-5" style={{maxWidth: 480}}>
      <h3 className="text-gold mb-3">Package Management Admin Login</h3>
      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}
      <input className="form-control mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="form-control mb-3" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn btn-gold w-100" onClick={login}>Login</button>
    </div>
  );
}


