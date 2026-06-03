/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import './App.css';

const API_BASE = "https://lostfounduaf.great-site.net/lostfound/";

const NoPhoto = ({ size }) => (
  <div style={{
    width: '100%', height: '100%',
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    background: 'rgba(11,19,41,0.8)',
    color: '#475569', fontSize: size || '28px', gap: '8px'
  }}>
    <span>📷</span>
    <span style={{ fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 600 }}>No Photo</span>
  </div>
);

const DetailsModal = ({ item, onClose }) => {
  const waNumber = item.reporter_phone ? "92" + item.reporter_phone.replace(/^0/, "") : "";
  return (
    <div className="modal-backdrop-layer" onClick={onClose}>
      <div className="luxury-modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal-trigger" onClick={onClose}>&times;</button>
        <div className="modal-left-media">
          {item.photo ? (
            <img 
              src={item.photo} 
              alt={item.item_name} 
              className="modal-hero-img" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain',
                objectPosition: 'center'
              }} 
              onError={(e) => { 
                e.target.style.display = 'none'; 
                e.target.parentNode.innerHTML = '<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(11,19,41,0.8);color:#475569;gap:8px"><span style=font-size:48px>📷</span><span style=font-size:11px;letter-spacing:1px;text-transform:uppercase;font-weight:600>No Photo</span></div>';
              }} 
            />
          ) : (
            <div style={{ 
              width: '100%', 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              background: 'rgba(11,19,41,0.8)', 
              color: '#475569', 
              gap: '8px' 
            }}>
              <span style={{ fontSize: '48px' }}>📷</span>
              <span style={{ fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 600 }}>No Photo</span>
            </div>
          )}
        </div>
        <div className="modal-right-details">
          <span className={"status-tag " + (item.status || "").toLowerCase()}>{item.status ? item.status.toUpperCase() : "UNKNOWN"}</span>
          <h2>{item.item_name}</h2>
          <div style={{ background: 'rgba(59,130,246,0.08)', padding: '14px 16px', borderRadius: '12px', borderLeft: '3px solid #3b82f6', marginBottom: '4px' }}>
            <p style={{ margin: 0, lineHeight: 1.6, color: '#e2e8f0', fontSize: '14px' }}>{item.description || "No description provided."}</p>
          </div>
          <div className="metadata-box-grid">
            <div><strong>📍 Location:</strong> {item.location}</div>
            <div><strong>📅 Date:</strong> {item.date_reported || "N/A"}</div>
          </div>
          <div className="reporter-profile-section">
            <h4>Reporter Details</h4>
            <div className="profile-row-item"><strong>Name:</strong><span>{item.reporter_name || "Not provided"}</span></div>
            <div className="profile-row-item">
              <strong>Phone:</strong>
              <span>{item.reporter_phone ? <a href={"tel:" + item.reporter_phone} style={{ color: '#3b82f6', textDecoration: 'none' }}>{item.reporter_phone}</a> : "Not provided"}</span>
            </div>
            <div className="profile-row-item">
              <strong>Email:</strong>
              <span className="mail-highlight">{item.reporter_email ? <a href={"mailto:" + item.reporter_email} style={{ color: '#818cf8', textDecoration: 'none' }}>{item.reporter_email}</a> : "Not provided"}</span>
            </div>
          </div>
          {item.reporter_phone ? (
            <a href={"https://wa.me/" + waNumber} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: '#25D366', color: 'white', borderRadius: '12px', padding: '14px', fontWeight: 700, textDecoration: 'none', fontSize: '15px', marginTop: '4px' }}>
              <span>💬</span> Chat on WhatsApp
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
};

const AdminLogin = ({ onSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const handleLogin = () => {
    if (username === 'admin' && password === 'uaf2026') { setError(''); onSuccess(); }
    else { setError('Invalid credentials. Please try again.'); }
  };
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '20px' }}>
      <div style={{ background: '#0b1329', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '24px', padding: '45px', maxWidth: '420px', width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔐</div>
        <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px', color: 'white' }}>Admin Login</h2>
        <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '28px' }}>Enter your credentials to access the admin panel</p>
        {error ? <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', padding: '12px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px', fontWeight: 600 }}>{error}</div> : null}
        <div style={{ marginBottom: '16px', textAlign: 'left' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '7px' }}>Username</label>
          <input type="text" placeholder="Enter username" value={username} onChange={(e) => { setUsername(e.target.value); setError(''); }} style={{ width: '100%', background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '24px', textAlign: 'left' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '7px' }}>Password</label>
          <input type="password" placeholder="Enter password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} onKeyDown={(e) => e.key === 'Enter' && handleLogin()} style={{ width: '100%', background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <button onClick={handleLogin} style={{ width: '100%', background: 'linear-gradient(135deg,#3b82f6,#6366f1)', color: 'white', border: 'none', padding: '14px', borderRadius: '12px', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>Login to Admin Panel</button>
      </div>
    </div>
  );
};

const HomePage = ({ setView }) => (
  <div className="hero-section">
    <span className="uaf-badge">University of Agriculture Faisalabad</span>
    <h1>Smart <span className="text-gradient">Lost and Found</span> System</h1>
    <p className="hero-subtitle">The most efficient way to track and recover missing items on campus. Secure, fast, and reliable.</p>
    <div className="hero-actions">
      <button className="btn-main" onClick={() => setView('report')}>Post a Report</button>
      <button className="btn-ghost" onClick={() => setView('dashboard')}>Search Dashboard</button>
    </div>
  </div>
);

const DashboardPage = ({ items, stats, setSelectedItem }) => {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const filtered = items.filter(item => {
    const s = search.toLowerCase();
    const matchSearch = (item.item_name || "").toLowerCase().includes(s) || (item.location || "").toLowerCase().includes(s);
    const matchFilter = filterStatus === 'all' || (item.status || "").toLowerCase() === filterStatus.toLowerCase();
    return matchSearch && matchFilter;
  });
  return (
    <div className="dashboard-container">
      <div className="admin-header-main"><h2>System Dashboard</h2><p>Browse all lost and found items reported on campus.</p></div>
      <div className="stats-grid">
        <div className="stat-card"><h3>{stats.total || 0}</h3><p>Total Items</p></div>
        <div className="stat-card lost"><h3>{stats.lost || 0}</h3><p>Lost Items</p></div>
        <div className="stat-card found"><h3>{stats.found || 0}</h3><p>Found Items</p></div>
        <div className="stat-card resolved"><h3>{stats.resolved || 0}</h3><p>Recovered</p></div>
      </div>
      <div className="filter-row">
        <input type="text" className="search-input" placeholder="Search items by name or location..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="filter-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Items</option>
          <option value="lost">Lost Only</option>
          <option value="found">Found Only</option>
          <option value="matched">Recovered</option>
        </select>
      </div>
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
          <p>No items found. Try a different search!</p>
        </div>
      ) : (
        <div className="items-grid">
          {filtered.map(item => (
            <div key={item.id} className="item-card" onClick={() => setSelectedItem(item)}>
              <div className="card-img-container">
                {item.photo ? <img src={item.photo} alt={item.item_name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(11,19,41,0.8);color:#475569;gap:8px"><span style=font-size:28px>📷</span><span style=font-size:11px;letter-spacing:1px;text-transform:uppercase;font-weight:600>No Photo</span></div>'; }} /> : <NoPhoto />}
              </div>
              <div className="card-content">
                <span className={"status-tag " + (item.status || "").toLowerCase()}>{item.status ? item.status.toUpperCase() : "UNKNOWN"}</span>
                <h3>{item.item_name}</h3>
                <p className="loc-text">📍 {item.location}</p>
                <span className="view-link-action">View Details →</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ReportPage = ({ setView, onSubmitDone }) => {
  const [formData, setFormData] = useState({ item_name: '', description: '', status: 'lost', location: '', date_reported: '', reporter_name: '', reporter_phone: '', reporter_email: '' });
  const [file, setFile] = useState(null);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const isValidPhone = (phone) => {
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    const pakRegex = /^(\+92|0|92)?3[0-9]{9}$/;
    const intlRegex = /^\+[1-9][0-9]{6,14}$/;
    const noPlusRegex = /^[1-9][0-9]{7,14}$/;
    return pakRegex.test(cleanPhone) || intlRegex.test(cleanPhone) || noPlusRegex.test(cleanPhone);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.item_name.trim()) { setFormError("Item name is required."); return; }
    if (/^\d+$/.test(formData.item_name.trim())) { setFormError("Item name cannot be numbers only. Example: Black Wallet, Samsung S23."); return; }
    if (!formData.location.trim()) { setFormError("Location is required."); return; }
    if (!formData.reporter_name.trim()) { setFormError("Your name is required."); return; }
    if (!/^[a-zA-Z\s]+$/.test(formData.reporter_name.trim())) { setFormError("Name must contain letters only. Example: Muhammad Ali."); return; }
    if (!formData.reporter_phone.trim()) { setFormError("Phone number is required."); return; }
    if (!isValidPhone(formData.reporter_phone.trim())) { 
      setFormError("Please enter a valid phone number. Examples: 03001234567, +923001234567, +14155552671"); 
      return; 
    }
    setSubmitting(true); setFormError('');
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (file) data.append('photo', file);
    try {
      const res = await fetch(API_BASE + "/api_submit.php", { method: 'POST', body: data });
      const resData = await res.json();
      if (resData.success) {
        setFormSuccess(true);
        setFormData({ item_name: '', description: '', status: 'lost', location: '', date_reported: '', reporter_name: '', reporter_phone: '', reporter_email: '' });
        setFile(null); onSubmitDone();
        setTimeout(() => { setFormSuccess(false); setView('dashboard'); }, 3000);
      } else { setFormError(resData.message || "Submission failed."); }
    } catch (err) { setFormError("Server error. Make sure XAMPP is running."); }
    setSubmitting(false);
  };

  return (
    <div className="form-container-shell">
      <div className="luxury-form-card">
        <h3>Report Lost or Found Item</h3>
        {formSuccess ? <div className="success-notice-box">Report submitted successfully! Redirecting to dashboard...</div> : null}
        {formError ? <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", padding: "12px", borderRadius: "10px", marginBottom: "20px", fontSize: "14px", fontWeight: 600 }}>{formError}</div> : null}
        <form onSubmit={handleSubmit}>
          <div className="form-row-split">
            <div className="input-block">
              <label>Item Name</label>
              <input type="text" name="item_name" value={formData.item_name} onChange={handleChange} placeholder="e.g. Black Wallet, Samsung S23" />
            </div>
            <div className="input-block">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="lost">I Lost This Item</option>
                <option value="found">I Found This Item</option>
              </select>
            </div>
          </div>
          <div className="input-block">
            <label>Date Lost / Found</label>
            <input type="date" name="date_reported" value={formData.date_reported} onChange={handleChange} />
          </div>
          <div className="input-block">
            <label>Location</label>
            <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. CS Dept, Library, Hostel 7" />
          </div>
          <div className="input-block">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Color, brand, unique marks..."></textarea>
          </div>
          <div className="input-block">
            <label>Upload Photo (Optional)</label>
            <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
          </div>
          <div className="form-row-split">
            <div className="input-block">
              <label>Your Full Name</label>
              <input type="text" name="reporter_name" value={formData.reporter_name} onChange={handleChange} placeholder="Muhammad Ali" />
            </div>
            <div className="input-block">
              <label>Phone / WhatsApp</label>
              <input type="text" name="reporter_phone" value={formData.reporter_phone} onChange={handleChange} placeholder="03001234567 or +923001234567" />
            </div>
          </div>
          <div className="input-block">
            <label>Email Address (Optional)</label>
            <input type="email" name="reporter_email" value={formData.reporter_email} onChange={handleChange} placeholder="student@uaf.edu.pk" />
          </div>
          <button type="submit" className="luxury-submit-trigger" style={{ opacity: submitting ? 0.7 : 1, cursor: submitting ? 'not-allowed' : 'pointer' }} disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Report"}
          </button>
        </form>
      </div>
    </div>
  );
};

const AdminPage = ({ items, setSelectedItem, handleMarkRecovered, onLogout }) => {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const filtered = items.filter(item => {
    const s = search.toLowerCase();
    const matchSearch = (item.item_name || "").toLowerCase().includes(s) || (item.location || "").toLowerCase().includes(s) || (item.reporter_name || "").toLowerCase().includes(s);
    const matchFilter = filterStatus === 'all' || (item.status || "").toLowerCase() === filterStatus;
    return matchSearch && matchFilter;
  });
  const totalLost = items.filter(i => i.status === 'lost').length;
  const totalFound = items.filter(i => i.status === 'found').length;
  const totalMatched = items.filter(i => i.status === 'matched').length;
  return (
    <div className="dashboard-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '30px', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.06)', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: 800, color: 'white', margin: 0 }}>Admin Panel</h2>
            <span style={{ fontSize: '10px', background: '#ef4444', color: 'white', padding: '3px 8px', borderRadius: '4px', fontWeight: 700 }}>LIVE</span>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>Manage all reported items. Mark recovered when item is returned.</p>
        </div>
        <button onClick={onLogout} style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', padding: '10px 22px', borderRadius: '10px', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}>Logout</button>
      </div>
      <div className="stats-grid" style={{ marginBottom: '28px' }}>
        <div className="stat-card"><h3 style={{ color: '#3b82f6' }}>{items.length}</h3><p>Total Reports</p></div>
        <div className="stat-card"><h3 style={{ color: '#ef4444' }}>{totalLost}</h3><p>Lost Items</p></div>
        <div className="stat-card"><h3 style={{ color: '#22c55e' }}>{totalFound}</h3><p>Found Items</p></div>
        <div className="stat-card"><h3 style={{ color: '#6366f1' }}>{totalMatched}</h3><p>Recovered</p></div>
      </div>
      <div style={{ display: 'flex', gap: '14px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <input type="text" className="search-input" placeholder="Search by item name, location or reporter..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="filter-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Status</option>
          <option value="lost">Lost Only</option>
          <option value="found">Found Only</option>
          <option value="matched">Recovered Only</option>
        </select>
      </div>
      <div className="luxury-table-wrapper">
        <div className="table-header-bar" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>All Submitted Reports</span>
          <span style={{ color: '#94a3b8', fontSize: '13px', fontWeight: 400 }}>Showing {filtered.length} of {items.length}</span>
        </div>
        <table className="luxury-table">
          <thead>
            <tr>
              <th>Photo</th>
              <th>Item Info</th>
              <th>Status</th>
              <th>Reporter Details</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>No items found</td>
              </tr>
            ) : (
              filtered.map(item => {
                const sc = item.status === 'lost' ? '#ef4444' : item.status === 'found' ? '#22c55e' : '#6366f1';
                return (
                  <tr key={item.id} className="interactive-row" onClick={() => setSelectedItem(item)} style={{ cursor: 'pointer' }}>
                    <td>
                      {item.photo ? (
                        <img src={item.photo} alt="item" style={{ width: '72px', height: '52px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }} onError={(e) => { e.target.style.display='none'; }} />
                      ) : (
                        <div style={{ width: '72px', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(11,19,41,0.8)', borderRadius: '8px', fontSize: '22px' }}>📷</div>
                      )}
                    </td>
                    <td>
                      <div style={{ fontWeight: 700, color: 'white', fontSize: '14px', marginBottom: '4px' }}>{item.item_name}</div>
                      <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '2px' }}>📍 {item.location}</div>
                      <div style={{ fontSize: '12px', color: '#94a3b8' }}>📅 {item.date_reported || "N/A"}</div>
                    </td>
                    <td>
                      <span style={{ background: sc + '22', color: sc, border: '1px solid ' + sc + '55', padding: '5px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 800, whiteSpace: 'nowrap' }}>
                        {item.status ? item.status.toUpperCase() : "UNKNOWN"}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 700, color: 'white', marginBottom: '3px' }}>{item.reporter_name}</div>
                      <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '2px' }}>📱 <a href={"tel:" + item.reporter_phone} style={{ color: '#3b82f6', textDecoration: 'none' }} onClick={(e) => e.stopPropagation()}>{item.reporter_phone}</a></div>
                      <div style={{ fontSize: '12px', color: '#94a3b8' }}>📧 <a href={"mailto:" + item.reporter_email} style={{ color: '#3b82f6', textDecoration: 'none' }} onClick={(e) => e.stopPropagation()}>{item.reporter_email}</a></div>
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      {item.status !== 'matched' ? (
                        <button onClick={() => handleMarkRecovered(item.id)} style={{ background: 'linear-gradient(135deg,#3b82f6,#6366f1)', border: 'none', color: 'white', padding: '9px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}>Mark Recovered</button>
                      ) : (
                        <span style={{ color: '#22c55e', fontSize: '12px', fontWeight: 700, background: 'rgba(34,197,94,0.1)', padding: '6px 12px', borderRadius: '6px', border: '1px solid rgba(34,197,94,0.3)', whiteSpace: 'nowrap' }}>✓ Returned</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const App = () => {
  const [view, setView] = useState('home');
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ total: 0, lost: 0, found: 0, resolved: 0 });
  const [selectedItem, setSelectedItem] = useState(null);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  const fetchItems = async () => {
    try {
      const res = await fetch(API_BASE + "/api_get_items.php");
      const data = await res.json();
      const arr = Array.isArray(data) ? data : [];
      setItems(arr);
    } catch (e) { setItems([]); }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch(API_BASE + "/api_stats.php");
      const data = await res.json();
      setStats(data);
    } catch (e) {}
  };

  useEffect(() => { fetchItems(); fetchStats(); }, []);

  const handleMarkRecovered = async (itemId) => {
    try {
      const res = await fetch(API_BASE + "/api_mark_recovered.php?id=" + itemId);
      const data = await res.json();
      if (data.success) { fetchItems(); fetchStats(); }
    } catch (e) {}
  };

  return (
    <div>
      <nav className="nav-container">
        <div className="brand" onClick={() => setView('home')}>Lost<span className="brand-accent">Found</span></div>
        <div className="nav-links">
          <button className={view === 'home' ? 'active' : ''} onClick={() => setView('home')}>Home</button>
          <button className={view === 'dashboard' ? 'active' : ''} onClick={() => setView('dashboard')}>Dashboard</button>
          <button className="report-cta" onClick={() => setView('report')}>Report Item</button>
          <button className={view === 'admin' ? 'active admin-btn' : 'admin-btn'} onClick={() => setView('admin')}>Admin</button>
        </div>
      </nav>

      {view === 'home' ? <HomePage setView={setView} /> : null}
      {view === 'dashboard' ? <DashboardPage items={items} stats={stats} setSelectedItem={setSelectedItem} /> : null}
      {view === 'report' ? <ReportPage setView={setView} onSubmitDone={() => { fetchItems(); fetchStats(); }} /> : null}
      {view === 'admin' ? (adminLoggedIn ? <AdminPage items={items} setSelectedItem={setSelectedItem} handleMarkRecovered={handleMarkRecovered} onLogout={() => { setAdminLoggedIn(false); setView('home'); }} /> : <AdminLogin onSuccess={() => setAdminLoggedIn(true)} />) : null}

      {selectedItem ? <DetailsModal item={selectedItem} onClose={() => setSelectedItem(null)} /> : null}

      <footer className="luxury-footer">
        <div><span className="highlight">Lost and Found</span> - University of Agriculture Faisalabad</div>
        <div className="subtext">Developed by Husnain - 2026</div>
      </footer>
    </div>
  );
};

export default App;