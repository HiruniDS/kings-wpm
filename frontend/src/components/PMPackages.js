import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import '../assets/css/PackageManagement.css';

const API = "http://localhost:8070/api/pm";

export default function PMPackages() {
  const [packages, setPackages] = useState([]);
  const [selected, setSelected] = useState({});
  const [editingPackage, setEditingPackage] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '', type: 'complete', fixedPrice: 0, modules: [], images: [] });
  const [files, setFiles] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadPackages();
  }, []);

  const loadPackages = async () => {
    try {
      const res = await axios.get(`${API}/packages`);
      setPackages(res.data);
    } catch (e) {
      console.error('Failed to load packages:', e);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return packages;
    return packages.filter(p =>
      (p.name || '').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.type || '').toLowerCase().includes(q)
    );
  }, [packages, search]);

  const completePackages = useMemo(() => filtered.filter(p => p.type === 'complete'), [filtered]);
  const customPackages = useMemo(() => filtered.filter(p => p.type === 'custom'), [filtered]);

  const toggleComplete = (pkg) => {
    setSelected(prev => ({ ...prev, [pkg._id]: { ...prev[pkg._id], use: !(prev[pkg._id]?.use), pkg } }));
  };

  const toggleItem = (pkg, category, item, opt) => {
    const key = `${pkg._id}:${category}:${item.name}:${opt.name}`;
    setSelected(prev => ({ ...prev, [key]: prev[key] ? undefined : { pkg, category, item, opt } }));
  };

  const priceBreakdown = useMemo(() => {
    let subtotal = 0;
    const lines = [];
    Object.values(selected).forEach(v => {
      if (!v) return;
      if (v.use && v.pkg?.fixedPrice) {
        subtotal += v.pkg.fixedPrice;
        lines.push({ label: `${v.pkg.name} (Complete)`, price: v.pkg.fixedPrice });
      } else if (v.opt) {
        subtotal += v.opt.price;
        lines.push({ label: `${v.pkg.name} • ${v.category} • ${v.item.name} • ${v.opt.name}`, price: v.opt.price });
      }
    });
    return { lines, subtotal, taxes: 0, discount: 0, total: subtotal };
  }, [selected]);

  const handleEdit = (pkg) => {
    setEditingPackage(pkg);
    setFormData({
      name: pkg.name,
      type: pkg.type,
      fixedPrice: pkg.fixedPrice || 0,
      modules: pkg.modules || []
    });
    setShowForm(true);
  };

  const handleDelete = async (pkgId) => {
    if (!window.confirm('Are you sure you want to delete this package?')) return;
    try {
      await axios.delete(`${API}/packages/${pkgId}`);
      loadPackages();
    } catch (e) {
      alert('Failed to delete package');
    }
  };

  const handleSave = async () => {
    try {
      const form = new FormData();
      const data = { ...formData };
      form.append('data', JSON.stringify(data));
      for (const f of files) form.append('images', f);
      if (editingPackage) await axios.put(`${API}/packages/${editingPackage._id}`, form, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await axios.post(`${API}/packages`, form, { headers: { 'Content-Type': 'multipart/form-data' } });
      setShowForm(false);
      setEditingPackage(null);
      setFormData({ name: '', description: '', type: 'complete', fixedPrice: 0, modules: [], images: [] });
      setFiles([]);
      loadPackages();
    } catch (e) {
      alert('Failed to save package');
    }
  };

  const addModule = () => {
    setFormData(prev => ({
      ...prev,
      modules: [...prev.modules, { category: '', items: [] }]
    }));
  };

  const addItem = (moduleIndex) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.map((mod, idx) =>
        idx === moduleIndex
          ? { ...mod, items: [...mod.items, { name: '', options: [] }] }
          : mod
      )
    }));
  };

  const addOption = (moduleIndex, itemIndex) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.map((mod, idx) =>
        idx === moduleIndex
          ? {
              ...mod,
              items: mod.items.map((item, i) =>
                i === itemIndex
                  ? { ...item, options: [...item.options, { name: '', price: 0 }] }
                  : item
              )
            }
          : mod
      )
    }));
  };

  return (
    <div className="container py-4">
      <div className="pm-hero">
        <div className="pm-hero-overlay">
          <h1 className="text-primary text-center">Explore Our Wedding Packages</h1>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mt-4">
        <h2 className="text-primary mb-0">Wedding Packages</h2>
        <div className="ms-auto" style={{ minWidth: 240 }}>
          <input className="form-control" placeholder="Search packages..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {showForm && (
        <div className="pm-card mb-4">
          <div className="pm-card-body">
            <h5 className="text-primary mb-3">{editingPackage ? 'Edit Package' : 'Add New Package'}</h5>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  className="form-control"
                  placeholder="Package Name"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  value={formData.type}
                  onChange={e => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="complete">Complete Package</option>
                  <option value="custom">Custom Package</option>
                </select>
              </div>
              <div className="col-12">
                <textarea className="form-control" placeholder="Description" rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
              </div>
              <div className="col-12">
                <input type="file" className="form-control" multiple accept="image/*" onChange={e => setFiles(Array.from(e.target.files || []))} />
              </div>
              {formData.type === 'complete' && (
                <div className="col-md-6">
                  <input
                    className="form-control"
                    type="number"
                    placeholder="Fixed Price"
                    value={formData.fixedPrice}
                    onChange={e => setFormData({ ...formData, fixedPrice: Number(e.target.value) })}
                  />
                </div>
              )}
              {formData.type === 'custom' && (
                <div className="col-12">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="text-primary mb-0">Modules</h6>
                    <button className="btn btn-primary-outline btn-sm" onClick={addModule}>Add Module</button>
                  </div>
                  {formData.modules.map((module, moduleIndex) => (
                    <div key={moduleIndex} className="pm-subcard mb-3">
                      <input
                        className="form-control mb-2"
                        placeholder="Module Category"
                        value={module.category}
                        onChange={e => setFormData(prev => ({
                          ...prev,
                          modules: prev.modules.map((mod, idx) =>
                            idx === moduleIndex ? { ...mod, category: e.target.value } : mod
                          )
                        }))}
                      />
                      {module.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="ms-3 mb-2">
                          <input
                            className="form-control mb-2"
                            placeholder="Item Name"
                            value={item.name}
                            onChange={e => setFormData(prev => ({
                              ...prev,
                              modules: prev.modules.map((mod, idx) =>
                                idx === moduleIndex
                                  ? {
                                      ...mod,
                                      items: mod.items.map((itm, i) =>
                                        i === itemIndex ? { ...itm, name: e.target.value } : itm
                                      )
                                    }
                                  : mod
                              )
                            }))}
                          />
                          <div className="d-flex gap-2 mb-2">
                            <button className="btn btn-primary-outline btn-sm" onClick={() => addOption(moduleIndex, itemIndex)}>Add Option</button>
                          </div>
                          {item.options.map((option, optionIndex) => (
                            <div key={optionIndex} className="d-flex gap-2 mb-2">
                              <input
                                className="form-control"
                                placeholder="Option Name"
                                value={option.name}
                                onChange={e => setFormData(prev => ({
                                  ...prev,
                                  modules: prev.modules.map((mod, idx) =>
                                    idx === moduleIndex
                                      ? {
                                          ...mod,
                                          items: mod.items.map((itm, i) =>
                                            i === itemIndex
                                              ? {
                                                  ...itm,
                                                  options: itm.options.map((opt, o) =>
                                                    o === optionIndex ? { ...opt, name: e.target.value } : opt
                                                  )
                                                }
                                              : itm
                                          )
                                        }
                                      : mod
                                  )
                                }))}
                              />
                              <input
                                className="form-control"
                                type="number"
                                placeholder="Price"
                                value={option.price}
                                onChange={e => setFormData(prev => ({
                                  ...prev,
                                  modules: prev.modules.map((mod, idx) =>
                                    idx === moduleIndex
                                      ? {
                                          ...mod,
                                          items: mod.items.map((itm, i) =>
                                            i === itemIndex
                                              ? {
                                                  ...itm,
                                                  options: itm.options.map((opt, o) =>
                                                    o === optionIndex ? { ...opt, price: Number(e.target.value) } : opt
                                                  )
                                                }
                                              : itm
                                          )
                                        }
                                      : mod
                                  )
                                }))}
                              />
                            </div>
                          ))}
                        </div>
                      ))}
                      <button className="btn btn-primary-outline btn-sm" onClick={() => addItem(moduleIndex)}>Add Item</button>
                    </div>
                  ))}
                </div>
              )}
              <div className="col-12">
                <div className="d-flex gap-2">
                  <button className="btn btn-primary" onClick={handleSave}>Save Package</button>
                  <button className="btn btn-primary-outline" onClick={() => { setShowForm(false); setEditingPackage(null); }}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4">
        <h5 className="text-primary">Complete Packages</h5>
        <div className="row g-3">
          {completePackages.map(pkg => (
            <div key={pkg._id} className="col-12 col-md-6 col-lg-4">
              <div className={`pm-card h-100 ${selected[pkg._id]?.use ? 'pm-card-selected' : ''}`}>
                <div className="pm-card-body">
                  {pkg.images?.length > 0 && (
                    <div className="pm-image-container">
                      <img
                        src={`http://localhost:8070${pkg.images[0]}`}
                        alt={pkg.name}
                        className="pm-image"
                      />
                    </div>
                  )}
                  <h6 className="text-primary mt-3">{pkg.name}</h6>
                  {pkg.description && <p className="text-dark mb-2">{pkg.description}</p>}
                  <div className="pm-price">LKR {pkg.fixedPrice?.toLocaleString()}</div>
                  <div className="mt-3">
                    <button
                      className={`btn ${selected[pkg._id]?.use ? 'btn-primary' : 'btn-primary-outline'} btn-sm`}
                      onClick={() => toggleComplete(pkg)}
                    >
                      {selected[pkg._id]?.use ? 'Selected' : 'Select'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <h5 className="text-primary">Custom Packages</h5>
        {customPackages.map(pkg => (
          <div key={pkg._id} className="pm-card mb-3">
            <div className="pm-card-body">
              <h6 className="text-primary mb-3">{pkg.name}</h6>
              {pkg.images?.length > 0 && (
                <div className="pm-image-container mb-3">
                  <img
                    src={`http://localhost:8070${pkg.images[0]}`}
                    alt={pkg.name}
                    className="pm-image"
                  />
                </div>
              )}
              {(pkg.modules || []).map(mod => (
                <div key={mod.category} className="mb-3">
                  <div className="fw-semibold text-primary">{mod.category}</div>
                  <div className="row g-2 mt-1">
                    {(mod.items || []).map(item => (
                      <div key={item.name} className="col-12 col-md-6 col-lg-4">
                        <div className="pm-subcard">
                          <div className="text-dark fw-semibold">{item.name}</div>
                          <div className="d-flex flex-wrap gap-2 mt-2">
                            {(item.options || []).map(opt => (
                              <button
                                key={opt.name}
                                className={`btn btn-sm ${selected[`${pkg._id}:${mod.category}:${item.name}:${opt.name}`] ? 'btn-primary' : 'btn-primary-outline'}`}
                                onClick={() => toggleItem(pkg, mod.category, item, opt)}
                              >
                                {opt.name} • LKR {opt.price?.toLocaleString()}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pm-billing card mt-4 sticky-billing">
        <div className="card-body">
          <h6 className="text-primary">Billing Summary</h6>
          {priceBreakdown.lines.length === 0 ? (
            <p className="text-dark small">No items selected.</p>
          ) : (
            <>
              <ul className="list-unstyled small text-dark mt-2">
                {priceBreakdown.lines.map((l, idx) => (
                  <li key={idx} className="d-flex justify-content-between py-1">
                    <span>{l.label}</span>
                    <span>LKR {l.price.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
              <hr className="border-primary" />
              <div className="d-flex justify-content-between text-dark py-1">
                <span>Subtotal</span>
                <span>LKR {priceBreakdown.subtotal.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between text-dark py-1">
                <span>Taxes</span>
                <span>LKR {priceBreakdown.taxes.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between text-dark py-1">
                <span>Discount</span>
                <span>LKR {priceBreakdown.discount.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between fw-bold text-primary mt-2">
                <span>Total</span>
                <span>LKR {priceBreakdown.total.toLocaleString()}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}