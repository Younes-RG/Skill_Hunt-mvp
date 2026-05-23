import React, { useState, useEffect } from 'react';
import './Settings.css';
import api from '../../../services/api';

function Toggle({ on, onChange }) {
  return (
    <button className={`toggle${on ? ' on' : ''}`} onClick={() => onChange(!on)}>
      <span className="toggle-knob" />
    </button>
  );
}

export default function Settings() {
  const [notifs, setNotifs] = useState({ testCompletion: true, topScore: true, weeklyDigest: true, messages: false, productUpdates: false });
  const [prefs, setPrefs] = useState({ autoRank: true, showScores: true, blindMode: false });
  
  const [profile, setProfile] = useState({
    company_name: 'Acme Technology Inc.',
    industry: 'Software & Technology',
    company_size: '50-200',
    website_url: 'https://acmetech.io'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await api.get('company/profile/');
        const data = res.data?.data || res.data;
        if (data) {
          setProfile({
            company_name: data.company_name || data.companyName || 'Acme Technology Inc.',
            industry: data.industry || 'Software & Technology',
            company_size: data.company_size || data.companySize || '50-200',
            website_url: data.website_url || data.websiteUrl || data.website || 'https://acmetech.io'
          });
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching company profile:", err);
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const response = await api.put('company/profile/update/', profile);
      alert("Settings updated successfully!");
      console.log("Updated record metrics:", response.data);
    } catch (err) {
      console.error("Failed to update profile:", err);
      alert("Failed to update profile: " + (err.response?.data?.message || err.message));
    }
  };

  const handleReset = (e) => {
    e.preventDefault();
    api.get('company/profile/')
      .then(res => {
        const data = res.data?.data || res.data;
        if (data) {
          setProfile({
            company_name: data.company_name || data.companyName || 'Acme Technology Inc.',
            industry: data.industry || 'Software & Technology',
            company_size: data.company_size || data.companySize || '50-200',
            website_url: data.website_url || data.websiteUrl || data.website || 'https://acmetech.io'
          });
          alert("Form reset to saved corporate settings.");
        }
      })
      .catch(err => {
        console.error("Reset error:", err);
        setProfile({
          company_name: 'Acme Technology Inc.',
          industry: 'Software & Technology',
          company_size: '50-200',
          website_url: 'https://acmetech.io'
        });
        alert("Form reset to defaults.");
      });
  };

  if (loading) {
    return (
      <div className="page settings" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div>Loading corporate settings...</div>
      </div>
    );
  }

  return (
    <div className="page settings">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-sub">Company profile, notifications, and platform preferences</p>
        </div>
      </div>

      <div className="settings-grid">
        {/* Company Profile */}
        <div className="settings-col">
          <div className="card settings-card">
            <div className="settings-section-title">Company Profile</div>
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                value={profile.company_name}
                onChange={e => handleChange('company_name', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Industry</label>
              <input
                type="text"
                value={profile.industry}
                onChange={e => handleChange('industry', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Company Size</label>
              <select
                value={profile.company_size}
                onChange={e => handleChange('company_size', e.target.value)}
              >
                <option value="1-10">1–10 employees</option>
                <option value="10-50">10–50 employees</option>
                <option value="50-200">50–200 employees</option>
                <option value="200+">200+ employees</option>
              </select>
            </div>
            <div className="form-group">
              <label>Website</label>
              <input
                type="text"
                value={profile.website_url}
                onChange={e => handleChange('website_url', e.target.value)}
              />
            </div>
          </div>

          <div className="card settings-card" style={{ marginTop: 16 }}>
            <div className="settings-section-title">Plan & Billing</div>
            <div className="billing-row">
              <div>
                <div className="plan-name">Pro Plan</div>
                <div className="plan-sub">500 candidates / month</div>
              </div>
              <div className="plan-price">$299<span>/mo</span></div>
            </div>
            <button className="btn-outline" style={{ width: '100%', marginTop: 12, fontSize: 12 }}>
              Upgrade to Enterprise
            </button>
          </div>
        </div>

        {/* Right column */}
        <div className="settings-col">
          <div className="card settings-card">
            <div className="settings-section-title">Notifications</div>
            {[
              { key: 'testCompletion', label: 'New Test Completion', sub: 'When a candidate finishes an assessment' },
              { key: 'topScore', label: 'Top Score Alerts', sub: 'Notify when score exceeds 90' },
              { key: 'weeklyDigest', label: 'Weekly Digest', sub: 'Pipeline summary every Monday' },
              { key: 'messages', label: 'Message Notifications', sub: 'When candidates send a message' },
              { key: 'productUpdates', label: 'Product Updates', sub: 'Feature releases and announcements' },
            ].map(item => (
              <div key={item.key} className="setting-row">
                <div>
                  <div className="setting-label">{item.label}</div>
                  <div className="setting-sub">{item.sub}</div>
                </div>
                <Toggle on={notifs[item.key]} onChange={v => setNotifs(p => ({ ...p, [item.key]: v }))} />
              </div>
            ))}
          </div>

          <div className="card settings-card" style={{ marginTop: 16 }}>
            <div className="settings-section-title">Test Preferences</div>
            {[
              { key: 'autoRank', label: 'Auto-rank candidates', sub: 'Sort automatically by score' },
              { key: 'showScores', label: 'Show scores to candidates', sub: 'Candidates can see their result' },
              { key: 'blindMode', label: 'Blind screening mode', sub: 'Hide names during initial review' },
            ].map(item => (
              <div key={item.key} className="setting-row">
                <div>
                  <div className="setting-label">{item.label}</div>
                  <div className="setting-sub">{item.sub}</div>
                </div>
                <Toggle on={prefs[item.key]} onChange={v => setPrefs(p => ({ ...p, [item.key]: v }))} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button className="btn-outline" onClick={handleReset}>Reset</button>
        <button className="btn-primary" onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
}