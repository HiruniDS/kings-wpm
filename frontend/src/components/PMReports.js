import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import '../assets/css/PackageManagement.css';

const API = "http://localhost:8070/api/pm";

export default function PMReports() {
  const [token, setToken] = useState(localStorage.getItem('pm_admin_token') || '');
  const [range, setRange] = useState({ start: '', end: '' });
  const [summary, setSummary] = useState(null);
  const [byPackage, setByPackage] = useState({});

  const auth = useMemo(() => ({ headers: { Authorization: `Bearer ${token}` } }), [token]);

  const load = async () => {
    try {
      const [s, b] = await Promise.all([
        axios.get(`${API}/reports/summary`, { params: range, ...auth }),
        axios.get(`${API}/reports/by-package`, { params: range, ...auth })
      ]);
      setSummary(s.data); setByPackage(b.data);
    } catch (e) { setSummary(null); setByPackage({}); }
  };

  useEffect(() => { if (token) load(); }, [token]);

  const exportExcel = () => {
    const rows = [["Package", "Count", "Revenue"]];
    Object.entries(byPackage).forEach(([k, v]) => rows.push([k, v.count, v.revenue]));
    const ws = XLSX.utils.aoa_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Report');
    XLSX.writeFile(wb, `pm-report-${Date.now()}.xlsx`);
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text('Package Management Report', 14, 16);
    const body = Object.entries(byPackage).map(([k, v]) => [k, v.count, v.revenue]);
    doc.autoTable({ head: [["Package", "Count", "Revenue"]], body, startY: 22 });
    doc.save(`pm-report-${Date.now()}.pdf`);
  };

  return (
    <div className="container py-4">
      <h2 className="text-gold">Reports</h2>
      <div className="row g-2 mt-2 align-items-end">
        <div className="col-12 col-md-3"><input className="form-control" type="date" value={range.start} onChange={e=>setRange(r=>({...r, start: e.target.value}))} /></div>
        <div className="col-12 col-md-3"><input className="form-control" type="date" value={range.end} onChange={e=>setRange(r=>({...r, end: e.target.value}))} /></div>
        <div className="col-12 col-md-3"><button className="btn btn-gold w-100" onClick={load}>Generate</button></div>
        <div className="col-12 col-md-3 d-flex gap-2">
          <button className="btn btn-gold-outline w-100" onClick={exportExcel}>Export Excel</button>
          <button className="btn btn-gold w-100" onClick={exportPDF}>Export PDF</button>
        </div>
      </div>

      {summary && (
        <div className="pm-card mt-3">
          <div className="pm-card-body">
            <div className="text-light">Total Bookings: <span className="text-gold fw-bold">{summary.count}</span></div>
            <div className="text-light">Total Revenue: <span className="text-gold fw-bold">LKR {summary.totalRevenue?.toLocaleString()}</span></div>
            <div className="text-light">By Type: Complete {summary.byType?.complete||0} / Custom {summary.byType?.custom||0}</div>
          </div>
        </div>
      )}

      <div className="pm-card mt-3">
        <div className="pm-card-body">
          <h6 className="text-gold mb-2">By Package</h6>
          <div className="table-responsive">
            <table className="table table-dark table-sm align-middle">
              <thead><tr><th>Package</th><th>Count</th><th>Revenue</th></tr></thead>
              <tbody>
                {Object.entries(byPackage).map(([k, v]) => (
                  <tr key={k}><td>{k}</td><td>{v.count}</td><td>LKR {v.revenue?.toLocaleString()}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}


