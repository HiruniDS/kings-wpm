import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";
import '../assets/css/PackageManagement.css';

const API = "http://localhost:8070/api/pm";

export default function PMBooking() {
  const [packages, setPackages] = useState([]);
  const [clientName, setClientName] = useState("");
  const [contact, setContact] = useState("");
  const [weddingDate, setWeddingDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [selected, setSelected] = useState({});
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => { axios.get(`${API}/packages`).then(r=>setPackages(r.data)).catch(()=>{}); }, []);

  const toggleComplete = (pkg) => {
    setSelected(prev => ({ ...prev, [pkg._id]: { ...prev[pkg._id], use: !(prev[pkg._id]?.use), pkg } }));
  };

  const toggleItem = (pkg, category, item, opt) => {
    const key = `${pkg._id}:${category}:${item.name}:${opt.name}`;
    setSelected(prev => ({ ...prev, [key]: prev[key] ? undefined : { pkg, category, item, opt } }));
  };

  const billing = useMemo(() => {
    let subtotal = 0;
    Object.values(selected).forEach(v => {
      if (!v) return;
      if (v.use && v.pkg?.fixedPrice) subtotal += v.pkg.fixedPrice;
      else if (v.opt) subtotal += v.opt.price;
    });
    return { subtotal, taxes: 0, discount: 0, total: subtotal };
  }, [selected]);

  const payloadPackages = useMemo(() => {
    const by = {};
    Object.values(selected).forEach(v => {
      if (!v) return;
      if (v.use) {
        by[v.pkg._id] = { packageId: v.pkg._id, packageName: v.pkg.name, type: 'complete', fixedPrice: v.pkg.fixedPrice, selectedItems: [] };
      } else if (v.opt) {
        by[v.pkg._id] = by[v.pkg._id] || { packageId: v.pkg._id, packageName: v.pkg.name, type: 'custom', selectedItems: [] };
        by[v.pkg._id].selectedItems.push({ category: v.category, name: v.item.name, option: v.opt.name, price: v.opt.price });
      }
    });
    return Object.values(by);
  }, [selected]);

  const save = async () => {
    setSaving(true); setMsg(null);
    try {
      await axios.post(`${API}/bookings`, { clientName, contact, weddingDate, packages: payloadPackages, billing });
      setMsg({ type: 'success', text: 'Booking saved successfully' });
      setSelected({}); setClientName(""); setContact("");
    } catch (e) {
      setMsg({ type: 'danger', text: e.response?.data?.message || 'Failed to save' });
    } finally { setSaving(false); }
  };

  const completePackages = useMemo(() => packages.filter(p => p.type === 'complete'), [packages]);
  const customPackages = useMemo(() => packages.filter(p => p.type === 'custom'), [packages]);

  return (
    <div className="container py-4">
      <h2 className="text-gold mb-3">Book Packages</h2>
      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}
      <div className="row g-3">
        <div className="col-12 col-lg-7">
          <div className="pm-card mb-3">
            <div className="pm-card-body">
              <h6 className="text-gold">Client Details</h6>
              <div className="row g-2 mt-2">
                <div className="col-12 col-md-6"><input className="form-control" placeholder="Client name" value={clientName} onChange={e=>setClientName(e.target.value)} /></div>
                <div className="col-12 col-md-6"><input className="form-control" placeholder="Contact" value={contact} onChange={e=>setContact(e.target.value)} /></div>
                <div className="col-12 col-md-6"><input className="form-control" type="date" value={weddingDate} onChange={e=>setWeddingDate(e.target.value)} /></div>
              </div>
            </div>
          </div>

          <div className="pm-card mb-3">
            <div className="pm-card-body">
              <h6 className="text-gold">Complete Packages</h6>
              <div className="d-flex flex-wrap gap-2 mt-2">
                {completePackages.map(pkg => (
                  <button key={pkg._id} className={`btn ${selected[pkg._id]?.use? 'btn-gold':'btn-gold-outline'}`} onClick={()=>toggleComplete(pkg)}>
                    {pkg.name} • LKR {pkg.fixedPrice?.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pm-card mb-3">
            <div className="pm-card-body">
              <h6 className="text-gold">Custom Packages</h6>
              {customPackages.map(pkg => (
                <div key={pkg._id} className="mb-3">
                  <div className="fw-semibold text-gold">{pkg.name}</div>
                  {(pkg.modules||[]).map(mod => (
                    <div key={mod.category} className="mt-2">
                      <div className="text-light fw-semibold">{mod.category}</div>
                      <div className="d-flex flex-wrap gap-2 mt-2">
                        {(mod.items||[]).map(item => (
                          (item.options||[]).map(opt => (
                            <button key={`${pkg._id}:${mod.category}:${item.name}:${opt.name}`} className={`btn btn-sm ${selected[`${pkg._id}:${mod.category}:${item.name}:${opt.name}`]? 'btn-gold':'btn-gold-outline'}`} onClick={()=>toggleItem(pkg, mod.category, item, opt)}>
                              {pkg.name} • {item.name} • {opt.name} • LKR {opt.price?.toLocaleString()}
                            </button>
                          ))
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div className="pm-billing card bg-dark">
            <div className="card-body">
              <h6 className="text-gold">Bill Summary</h6>
              <div className="d-flex justify-content-between text-light mt-2"><span>Subtotal</span><span>LKR {billing.subtotal.toLocaleString()}</span></div>
              <div className="d-flex justify-content-between text-light"><span>Taxes</span><span>LKR {billing.taxes.toLocaleString()}</span></div>
              <div className="d-flex justify-content-between text-light"><span>Discount</span><span>LKR {billing.discount.toLocaleString()}</span></div>
              <div className="d-flex justify-content-between fw-bold text-gold mt-2"><span>Total</span><span>LKR {billing.total.toLocaleString()}</span></div>
              <button className="btn btn-gold w-100 mt-3" disabled={saving} onClick={save}>{saving? 'Saving...':'Save Booking'}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


