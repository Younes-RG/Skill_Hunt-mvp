import React, { useState, useEffect } from 'react';
import api from '../../../services/api';
import Topbar from '../../Topbar';
import { useTheme } from '../../ThemeContext';
import useResponsive from '../ResponsiveHook';

// ── Internal Components from Dashboard style ─────────────
function Card({ children, style = {} }) {
  const { C } = useTheme();
  return (
    <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, ...style }}>
      {children}
    </div>
  );
}

function SectionHeader({ title, sub }) {
  const { C } = useTheme();
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 16, fontWeight: 800, color: C.textPrimary, letterSpacing: "-0.02em" }}>{title}</span>
      </div>
      <p style={{ fontSize: 12, color: C.textSecond, marginBottom: 18, fontWeight: 500, opacity: 0.8 }}>{sub}</p>
    </>
  );
}

// ── Profile page ──────────────────────────────────────────
export default function Profile() {
  const { C } = useTheme();
  const { isMobile } = useResponsive();
  
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    first_name: '',
    last_name: '',
    bio: '',
    education: '',
    candidate_address: '',
    cv: null
  });
  const [updating, setUpdating] = useState(false);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await api.get('candidates/profile/');
      if (res.data.status) {
        setProfile(res.data.data);
        const p = res.data.data;
        setEditData({
          first_name: p.first_name || '',
          last_name: p.last_name || '',
          bio: p.bio || '',
          education: p.education || '',
          candidate_address: p.candidate_address || '',
          cv: null
        });
      }
      setLoading(false);
    } catch (err) {
      console.error("Profile load error:", err);
      setError("Error loading profile");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    setUpdating(true);
    try {
      const formData = new FormData();
      formData.append('first_name', editData.first_name);
      formData.append('last_name', editData.last_name);
      formData.append('bio', editData.bio);
      formData.append('education', editData.education);
      formData.append('candidate_address', editData.candidate_address);
      if (editData.cv) {
        formData.append('cv', editData.cv);
      }

      const res = await api.put('candidates/profile/update/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.status) {
        setProfile(res.data.data);
        setIsEditing(false);
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update profile.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bgDeep, color: C.textSecond, fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 32, height: 32, border: `3px solid ${C.border}`, borderTopColor: C.accent, borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.05em' }}>SYNCHRONIZING...</span>
        </div>
      </div>
    );
  }

  const userData = profile || { first_name: '', last_name: '', bio: '', skills: [], wanted_jobs: [], education: '', candidate_address: '' };
  const initials = `${userData.first_name?.[0] || ''}${userData.last_name?.[0] || ''}`.toUpperCase();

  const inputStyle = {
    background: 'rgba(255,255,255,0.03)',
    border: `1px solid ${C.border}`,
    color: C.textPrimary,
    padding: "12px 16px",
    borderRadius: 10,
    width: "100%",
    fontSize: 14,
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box"
  };

  return (
    <div style={{ 
      flex: 1, 
      display: "flex", 
      flexDirection: "column", 
      background: C.bgDeep, 
      overflowY: "auto",
      fontFamily: "'DM Sans', sans-serif",
      WebkitFontSmoothing: "antialiased"
    }}>
      <Topbar title="Profile" />
      
      <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: 24, maxWidth: 1200, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>

        {/* Name & Bio Banner */}
        <div style={{
          background: C.bgCard,
          border: `1px solid ${C.border}`, borderRadius: 16, padding: "32px",
          position: "relative", overflow: "hidden",
          boxShadow: "0 4px 24px rgba(0,0,0,0.2)"
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 3, background: C.gradBar
          }} />
          
          <div style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
            <div style={{
              width: 90, height: 90, borderRadius: 24, background: C.gradMain,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 32, fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#fff",
              boxShadow: "0 12px 30px rgba(99, 102, 241, 0.3)",
              border: "4px solid rgba(255,255,255,0.1)"
            }}>
              {initials || "AJ"}
            </div>
            
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24 }}>
                <div style={{ flex: 1 }}>
                  {isEditing ? (
                    <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                      <input 
                        style={{ ...inputStyle, fontSize: 24, fontWeight: 800, letterSpacing: "-0.03em" }} 
                        value={editData.first_name} 
                        onChange={(e) => setEditData({...editData, first_name: e.target.value})}
                        placeholder="First Name"
                      />
                      <input 
                        style={{ ...inputStyle, fontSize: 24, fontWeight: 800, letterSpacing: "-0.03em" }} 
                        value={editData.last_name} 
                        onChange={(e) => setEditData({...editData, last_name: e.target.value})}
                        placeholder="Last Name"
                      />
                    </div>
                  ) : (
                    <h1 style={{ fontSize: 36, fontWeight: 800, color: C.textPrimary, marginBottom: 8, letterSpacing: "-0.04em" }}>
                      {userData.first_name} {userData.last_name}
                    </h1>
                  )}
                  
                  {isEditing ? (
                    <textarea 
                      style={{ ...inputStyle, height: 80, resize: "none", lineHeight: 1.6 }} 
                      value={editData.bio} 
                      onChange={(e) => setEditData({...editData, bio: e.target.value})}
                      placeholder="Write a brief professional bio..."
                    />
                  ) : (
                    <p style={{ fontSize: 15, color: C.textSecond, lineHeight: 1.7, maxWidth: 700, fontWeight: 500 }}>
                      {userData.bio || "No professional bio provided yet. Add one to stand out to employers."}
                    </p>
                  )}
                </div>
                
                <div style={{ display: "flex", gap: 12 }}>
                  {isEditing ? (
                    <>
                      <button 
                        onClick={() => setIsEditing(false)}
                        style={{
                          background: "rgba(255,255,255,0.05)", color: C.textPrimary, border: `1px solid ${C.border}`,
                          padding: "10px 20px", borderRadius: 12, fontSize: 13, fontWeight: 700, cursor: "pointer",
                          transition: "all 0.2s"
                        }}
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={handleUpdate}
                        disabled={updating}
                        style={{
                          background: C.gradMain, color: "#fff", border: "none",
                          padding: "10px 24px", borderRadius: 12, fontSize: 13, fontWeight: 700, cursor: "pointer",
                          opacity: updating ? 0.7 : 1, transition: "all 0.2s",
                          boxShadow: "0 4px 12px rgba(99, 102, 241, 0.2)"
                        }}
                      >
                        {updating ? "Saving..." : "Save Changes"}
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => setIsEditing(true)}
                      style={{
                        background: C.accentDim, color: C.accentBright, border: `1px solid rgba(99, 102, 241, 0.3)`,
                        padding: "10px 20px", borderRadius: 12, fontSize: 13, fontWeight: 700, cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                    >
                      Modify Profile
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Info Cards */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 24 }}>
          
          {/* Location & Contact */}
          <Card>
            <SectionHeader title="Identity & Location" sub="Personal details and verification" />
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: C.textMuted, marginBottom: 8, fontWeight: 700 }}>Location</p>
                {isEditing ? (
                  <input 
                    style={inputStyle} 
                    value={editData.candidate_address} 
                    onChange={(e) => setEditData({...editData, candidate_address: e.target.value})}
                    placeholder="e.g. Algiers, Algeria"
                  />
                ) : (
                  <p style={{ fontSize: 14, color: C.textPrimary, fontWeight: 600 }}>{userData.candidate_address || "Location not set"}</p>
                )}
              </div>
              <div>
                <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: C.textMuted, marginBottom: 8, fontWeight: 700 }}>Academic Background</p>
                {isEditing ? (
                  <textarea 
                    style={{ ...inputStyle, height: 100, resize: "none", lineHeight: 1.6 }} 
                    value={editData.education} 
                    onChange={(e) => setEditData({...editData, education: e.target.value})}
                    placeholder="Mention your university, degree, and graduation year..."
                  />
                ) : (
                  <p style={{ fontSize: 14, color: C.textSecond, lineHeight: 1.6, fontWeight: 500 }}>{userData.education || "No education history added."}</p>
                )}
              </div>
            </div>
          </Card>

          {/* CV Section */}
          <Card>
            <SectionHeader title="Professional Dossier" sub="Download and update your resume" />
            {isEditing ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: C.textMuted, fontWeight: 700 }}>Update CV (PDF Format)</p>
                <div style={{ 
                  border: `2px dashed ${C.border}`, borderRadius: 12, padding: 20, textAlign: 'center',
                  background: 'rgba(255,255,255,0.01)'
                }}>
                  <input 
                    type="file" 
                    accept=".pdf" 
                    onChange={(e) => setEditData({...editData, cv: e.target.files[0]})}
                    style={{ color: C.textSecond, fontSize: 12, cursor: 'pointer' }}
                  />
                </div>
              </div>
            ) : userData.cv ? (
              <div style={{ 
                display: "flex", alignItems: "center", gap: 16, padding: "20px", 
                borderRadius: 12, background: "rgba(16,185,129,0.03)", border: "1px solid rgba(16,185,129,0.1)"
              }}>
                <div style={{ fontSize: 32, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.2))" }}>📄</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: C.green, marginBottom: 2 }}>Curriculum Vitae</p>
                  <p style={{ fontSize: 12, color: C.textSecond, fontWeight: 500 }}>Ready for applications</p>
                </div>
                <a 
                  href={userData.cv} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{ 
                    fontSize: 13, color: "#fff", background: C.green, padding: "8px 18px", 
                    borderRadius: 10, textDecoration: "none", fontWeight: 700,
                    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.2)"
                  }}
                >
                  Download
                </a>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px', color: C.textMuted }}>
                <p style={{ fontSize: 14, fontStyle: "italic", marginBottom: 10 }}>No CV uploaded yet.</p>
                <button onClick={() => setIsEditing(true)} style={{ color: C.accent, background: 'none', border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: 12 }}>+ Upload Resume</button>
              </div>
            )}
          </Card>

        </div>

        {/* Skills & Goals (Static display) */}
        <Card>
          <SectionHeader title="Technical Stack" sub="Verified skills and expert competencies" />
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {userData.skills?.length > 0 ? userData.skills.map(s => (
              <span key={s.id} style={{
                padding: "8px 18px", borderRadius: 10, fontSize: 12, fontWeight: 700,
                background: C.accentDim, border: `1px solid rgba(99, 102, 241, 0.2)`, color: C.accentBright,
                letterSpacing: "0.02em"
              }}>{s.name}</span>
            )) : <p style={{ fontSize: 14, color: C.textMuted, fontStyle: "italic" }}>No skills verified yet.</p>}
          </div>
        </Card>

        <Card>
          <SectionHeader title="Strategic Goals" sub="Target roles and career focus" />
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {userData.wanted_jobs?.length > 0 ? userData.wanted_jobs.map(j => (
              <span key={j.id} style={{
                padding: "8px 18px", borderRadius: 10, fontSize: 12, fontWeight: 700,
                background: "rgba(52,211,153,0.05)", border: `1px solid rgba(52,211,153,0.1)`, color: "#34d399",
                letterSpacing: "0.02em"
              }}>{j.name}</span>
            )) : <p style={{ fontSize: 14, color: C.textMuted, fontStyle: "italic" }}>No career goals added.</p>}
          </div>
        </Card>

      </div>
      
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
