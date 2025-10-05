import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8070/api/pm";

export default function PMAdminPackages(){
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', type: 'complete', fixedPrice: 0, modules: [] });
  const [files, setFiles] = useState([]);
  const [search, setSearch] = useState('');
  const [exporting, setExporting] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const load = async () => {
    const res = await axios.get(`${API}/packages`);
    setItems(res.data);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    const fd = new FormData();
    fd.append('data', JSON.stringify(form));
    for (const f of files) fd.append('images', f);
    if (editing) await axios.put(`${API}/packages/${editing._id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    else await axios.post(`${API}/packages`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    setEditing(null); setForm({ name: '', description: '', type: 'complete', fixedPrice: 0, modules: [] }); setFiles([]);
    load();
  };

  const del = async (id) => { if (window.confirm('Delete this package?')) { await axios.delete(`${API}/packages/${id}`); load(); } };

  const filtered = items.filter(p => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      (p.name||'').toLowerCase().includes(q) ||
      (p.type||'').toLowerCase().includes(q) ||
      (p.description||'').toLowerCase().includes(q)
    );
  }).filter(p => {
    if (!startDate && !endDate) return true;
    const created = p.createdAt ? new Date(p.createdAt) : null;
    if (!created) return false;
    const from = startDate ? new Date(startDate + 'T00:00:00') : null;
    const to = endDate ? new Date(endDate + 'T23:59:59') : null;
    if (from && created < from) return false;
    if (to && created > to) return false;
    return true;
  });

  const downloadExcel = () => {
    try {
      setExporting(true);
      const headers = ['Name','Type','Price','Description','Created At'];
      const rowsHtml = filtered.map(p => `
        <tr>
          <td>${(p.name||'').toString().replace(/&/g,'&amp;').replace(/</g,'&lt;')}</td>
          <td>${(p.type||'')}</td>
          <td>${(p.fixedPrice!==undefined && p.fixedPrice!==null && p.fixedPrice!=='')? p.fixedPrice : ''}</td>
          <td>${(p.description||'').toString().replace(/&/g,'&amp;').replace(/</g,'&lt;')}</td>
          <td>${p.createdAt ? new Date(p.createdAt).toLocaleString() : ''}</td>
        </tr>
      `).join('');
      const tableHtml = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Packages</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head>
        <body>
          <table border="1">
            <thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </body>
        </html>`;
      const blob = new Blob([tableHtml], { type: 'application/vnd.ms-excel' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'packages_report.xls';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  };

  const downloadPDF = () => {
    const win = window.open('', '_blank');
    if (!win) return;
    const styles = `
      <style>
        body { font-family: Arial, sans-serif; padding: 16px; }
        h3 { margin: 0 0 12px 0; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #999; padding: 6px 8px; font-size: 12px; }
        th { background: #eee; }
      </style>`;
    const rows = filtered.map(p => `
      <tr>
        <td>${(p.name||'')}</td>
        <td>${(p.type||'')}</td>
        <td>${(p.fixedPrice!==undefined && p.fixedPrice!==null && p.fixedPrice!=='')? p.fixedPrice : ''}</td>
        <td>${(p.description||'')}</td>
        <td>${p.createdAt ? new Date(p.createdAt).toLocaleString() : ''}</td>
      </tr>
    `).join('');
    win.document.write(`
      <html>
        <head>
          <title>Packages Report</title>
          ${styles}
        </head>
        <body>
          <h3>Packages Report</h3>
          <div>Filters: ${startDate||'-'} to ${endDate||'-'} | Query: ${search||'-'}</div>
          <table>
            <thead>
              <tr><th>Name</th><th>Type</th><th>Price</th><th>Description</th><th>Created At</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    win.print();
  };

  return (
    <div className="card shadow-sm p-4">
      <div className="d-flex justify-content-between align-items-center mb-3 gap-2 flex-wrap">
        <h3 className="fw-bold text-light mb-0">Manage Packages</h3>
        <div className="d-flex gap-2 ms-auto align-items-center flex-wrap">
          <input className="form-control" placeholder="Search packages..." value={search} onChange={e=>setSearch(e.target.value)} style={{minWidth:240}} />
          <div className="d-flex align-items-center gap-1">
            <span className="text-light small">From</span>
            <input type="date" className="form-control" value={startDate} onChange={e=>setStartDate(e.target.value)} />
            <span className="text-light small">To</span>
            <input type="date" className="form-control" value={endDate} onChange={e=>setEndDate(e.target.value)} />
          </div>
          <button className="btn btn-gold" onClick={downloadExcel} disabled={exporting}>Download Excel</button>
          <button className="btn btn-gold-outline" onClick={downloadPDF}>Download PDF</button>
        </div>
      </div>
      <div className="row g-2 mb-3">
        <div className="col-md-4"><input className="form-control" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} /></div>
        <div className="col-md-3">
          <select className="form-select" value={form.type} onChange={e=>setForm({...form, type: e.target.value})}>
            <option value="complete">Complete</option>
            <option value="custom">Custom</option>
          </select>
        </div>
        {form.type === 'complete' && (
          <div className="col-md-3"><input className="form-control" type="number" step="0.01" placeholder="Price (Rs.)" value={form.fixedPrice} onChange={e=>setForm({...form, fixedPrice: e.target.value})} /></div>
        )}
        <div className="col-12"><textarea className="form-control" placeholder="Description" rows={3} value={form.description} onChange={e=>setForm({...form, description: e.target.value})} /></div>
        <div className="col-12"><input type="file" className="form-control" multiple accept="image/*" onChange={e=>setFiles(Array.from(e.target.files||[]))} /></div>
        <div className="col-12 d-flex gap-2">
          <button className="btn btn-gold" onClick={save}>{editing? 'Update':'Add'} Package</button>
          {editing && <button className="btn btn-gold-outline" onClick={()=>{setEditing(null); setForm({ name: '', description: '', type: 'complete', fixedPrice: 0, modules: [] }); setFiles([]);}}>Cancel</button>}
        </div>
      </div>

      <div className="table-responsive">
        <table className="table custom-table align-middle">
          <thead>
            <tr>
              <th className="text-light">Image</th>
              <th className="text-light">Name</th>
              <th className="text-light">Type</th>
              <th className="text-light">Price</th>
              <th className="text-light">Description</th>
              <th className="text-light">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p._id}>
                <td>{p.images?.[0] ? (<img alt={p.name} src={`http://localhost:8070${p.images[0]}`} style={{width:60,height:45,objectFit:'cover'}} />) : '-'}</td>
                <td className="text-info fw-semibold">{p.name}</td>
                <td className="text-primary">{p.type}</td>
                <td className="text-success">{p.fixedPrice !== undefined && p.fixedPrice !== null && p.fixedPrice !== '' ? `Rs. ${p.fixedPrice}` : '-'}</td>
                <td className="text-light" style={{maxWidth: 260}}>{p.description}</td>
                <td>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-gold-outline" onClick={()=>{setEditing(p); setForm({ name:p.name, description:p.description||'', type:p.type, fixedPrice:p.fixedPrice||0, modules:p.modules||[] });}}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={()=>del(p._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


