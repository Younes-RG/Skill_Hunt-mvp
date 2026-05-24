import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import Topbar from '../../companyDashboard/components/TopBar'; // Using company topbar
import { useTheme } from '../../ThemeContext';
import { 
  ClipboardCheck, 
  Users, 
  Timer, 
  BarChart, 
  Link as LinkIcon, 
  Calendar,
  ChevronLeft,
  Search,
  ExternalLink
} from 'lucide-react';

export default function CompanyTestDetail() {
  const { pk } = useParams();
  const navigate = useNavigate();
  const { C } = useTheme();
  
  const [test, setTest] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [testRes, subRes] = await Promise.all([
          api.get(`company/test/${pk}/`),
          api.get(`company/test/${pk}/submissions/`)
        ]);

        if (testRes.data.status) setTest(testRes.data.data);
        if (subRes.data.status) setSubmissions(subRes.data.data);
        
        setLoading(false);
      } catch (err) {
        console.error("Error loading test details:", err);
        setError("Failed to load test information.");
        setLoading(false);
      }
    };
    fetchData();
  }, [pk]);

  if (loading) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bgDeep, color: C.textSecond, minHeight: "100vh" }}>
        Fetching assessment intelligence...
      </div>
    );
  }

  if (error || !test) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bgDeep, color: C.red, minHeight: "100vh" }}>
        {error || "Assessment not found."}
      </div>
    );
  }

  const containerStyle = {
    flex: 1,
    background: C.bgDeep,
    color: C.textPrimary,
    fontFamily: "'DM Sans', sans-serif",
    padding: "32px",
    overflowY: "auto",
    transition: "background 0.3s ease, color 0.3s ease"
  };

  const cardStyle = {
    background: C.bgBase,
    border: `1px solid ${C.border}`,
    borderRadius: "16px",
    padding: "24px",
    marginBottom: "24px"
  };

  const badgeStyle = (type) => ({
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "800",
    textTransform: "uppercase",
    background: type === 'HARD' ? C.redDim : C.accentDim,
    color: type === 'HARD' ? C.red : C.accent,
    border: `1px solid ${type === 'HARD' ? C.red : C.border}`
  });

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Top Header with Back Action */}
      <div style={{ 
        padding: "16px 32px", 
        background: C.bgBase, 
        borderBottom: `1px solid ${C.border}`, 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between" 
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button 
            onClick={() => navigate(-1)}
            style={{ 
              background: C.bgItem, 
              border: `1px solid ${C.border}`, 
              color: C.textPrimary, 
              width: "36px", 
              height: "36px", 
              borderRadius: "10px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              cursor: "pointer" 
            }}
          >
            <ChevronLeft size={20} />
          </button>
          <div>
            <h2 style={{ fontSize: "18px", fontWeight: "800", margin: 0 }}>{test.job_name}</h2>
            <p style={{ fontSize: "12px", color: C.textSecond, margin: 0 }}>Managed Assessment System</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button style={{ background: "transparent", border: `1px solid ${C.border}`, color: C.textPrimary, padding: "8px 16px", borderRadius: "8px", fontWeight: "700", fontSize: "13px" }}>Edit Test</button>
          <button style={{ background: C.accent, border: "none", color: "#fff", padding: "8px 20px", borderRadius: "8px", fontWeight: "700", fontSize: "13px" }}>Public Page</button>
        </div>
      </div>

      <div style={containerStyle}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          
          {/* Main Info Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
            
            <div style={{ display: "flex", flexDirection: "column" }}>
              {/* Overview Card */}
              <div style={cardStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                  <h3 style={{ fontSize: "20px", fontWeight: "800", display: "flex", alignItems: "center", gap: "10px" }}>
                    <ClipboardCheck size={24} color={C.accent} /> Test Specification
                  </h3>
                  <span style={badgeStyle(test.difficulty)}>{test.difficulty}</span>
                </div>
                
                <div style={{ marginBottom: "24px" }}>
                  <p style={{ color: C.textSecond, fontSize: "11px", textTransform: "uppercase", fontWeight: "800", letterSpacing: "1px", marginBottom: "8px" }}>Challenge Description</p>
                  <p style={{ fontSize: "14px", lineHeight: "1.7", color: C.textPrimary }}>{test.description}</p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                   <div>
                      <p style={{ color: C.textSecond, fontSize: "11px", textTransform: "uppercase", fontWeight: "800", letterSpacing: "1px", marginBottom: "8px" }}>Job Context</p>
                      <p style={{ fontSize: "13px", color: C.textPrimary, lineHeight: "1.5" }}>{test.job_description}</p>
                   </div>
                   <div>
                      <p style={{ color: C.textSecond, fontSize: "11px", textTransform: "uppercase", fontWeight: "800", letterSpacing: "1px", marginBottom: "8px" }}>Scoring Criteria</p>
                      <p style={{ fontSize: "13px", color: C.textPrimary, lineHeight: "1.5" }}>{test.scoring_criteria}</p>
                   </div>
                </div>
              </div>

              {/* Submissions Table Card */}
              <div style={cardStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: "800" }}>Active Submissions</h3>
                  <div style={{ position: "relative" }}>
                    <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: C.textSecond }} />
                    <input 
                      placeholder="Search candidates..." 
                      style={{ background: C.bgItem, border: `1px solid ${C.border}`, borderRadius: "8px", padding: "8px 12px 8px 36px", color: C.textPrimary, fontSize: "12px", outline: "none" }}
                    />
                  </div>
                </div>

                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${C.border}`, textAlign: "left" }}>
                      <th style={{ padding: "12px", fontSize: "11px", color: C.textSecond, textTransform: "uppercase" }}>Candidate</th>
                      <th style={{ padding: "12px", fontSize: "11px", color: C.textSecond, textTransform: "uppercase" }}>Status</th>
                      <th style={{ padding: "12px", fontSize: "11px", color: C.textSecond, textTransform: "uppercase" }}>Submitted At</th>
                      <th style={{ padding: "12px", fontSize: "11px", color: C.textSecond, textTransform: "uppercase" }}>Score</th>
                      <th style={{ padding: "12px", fontSize: "11px", color: C.textSecond, textTransform: "uppercase" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissions.length > 0 ? submissions.map((sub, i) => (
                      <tr key={sub.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                        <td style={{ padding: "16px 12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: C.accentDim, color: C.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "700" }}>
                              {sub.candidate_name?.[0] || 'C'}
                            </div>
                            <span style={{ fontSize: "13px", fontWeight: "600" }}>{sub.candidate_name || "Unknown Candidate"}</span>
                          </div>
                        </td>
                        <td style={{ padding: "16px 12px" }}>
                          <span style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "4px", background: sub.status === 'VERIFIED' ? C.greenDim : C.amberDim, color: sub.status === 'VERIFIED' ? C.green : C.amber }}>
                            {sub.status || "PENDING"}
                          </span>
                        </td>
                        <td style={{ padding: "16px 12px", fontSize: "12px", color: C.textSecond }}>{new Date(sub.submitted_at).toLocaleDateString()}</td>
                        <td style={{ padding: "16px 12px", fontSize: "13px", fontWeight: "700", color: C.accent }}>{sub.score || "--"}%</td>
                        <td style={{ padding: "16px 12px" }}>
                           <button style={{ background: "transparent", border: `1px solid ${C.border}`, color: C.textSecond, padding: "4px 8px", borderRadius: "6px", fontSize: "11px", cursor: "pointer" }}>Details</button>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="5" style={{ padding: "32px", textAlign: "center", color: C.textMuted, fontSize: "13px" }}>No submissions received yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sidebar Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
               
               {/* Quick Stats */}
               <div style={cardStyle}>
                  <h4 style={{ fontSize: "13px", fontWeight: "800", marginBottom: "20px", color: C.textSecond }}>ASSESSMENT METRICS</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                     <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <Users size={20} color={C.blue} />
                        <div>
                           <p style={{ fontSize: "10px", color: C.textMuted, margin: 0 }}>TOTAL SUBMITTERS</p>
                           <p style={{ fontSize: "16px", fontWeight: "800", margin: 0 }}>{test.num_submitters}</p>
                        </div>
                     </div>
                     <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <Timer size={20} color={C.green} />
                        <div>
                           <p style={{ fontSize: "10px", color: C.textMuted, margin: 0 }}>DURATION</p>
                           <p style={{ fontSize: "16px", fontWeight: "800", margin: 0 }}>{test.test_duration_min} MIN</p>
                        </div>
                     </div>
                     <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <BarChart size={20} color={C.amber} />
                        <div>
                           <p style={{ fontSize: "10px", color: C.textMuted, margin: 0 }}>CHALLENGE TYPE</p>
                           <p style={{ fontSize: "16px", fontWeight: "800", margin: 0 }}>{test.challenge_type}</p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Access Info */}
               <div style={cardStyle}>
                  <h4 style={{ fontSize: "13px", fontWeight: "800", marginBottom: "20px", color: C.textSecond }}>ADMINISTRATION</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                     <div>
                        <p style={{ fontSize: "10px", color: C.textMuted, marginBottom: "4px" }}>PUBLIC TEST LINK</p>
                        <div style={{ display: "flex", gap: "8px" }}>
                           <input 
                            readOnly 
                            value={test.test_link} 
                            style={{ background: C.bgItem, border: `1px solid ${C.border}`, borderRadius: "6px", padding: "6px 10px", color: C.accent, fontSize: "11px", flex: 1, outline: "none" }} 
                           />
                           <button style={{ background: C.bgItem, border: `1px solid ${C.border}`, color: C.textPrimary, padding: "4px", borderRadius: "6px" }}><ExternalLink size={14} /></button>
                        </div>
                     </div>
                     <div>
                        <p style={{ fontSize: "10px", color: C.textMuted, marginBottom: "4px" }}>LIFECYCLE</p>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                           <Calendar size={14} color={C.textSecond} />
                           <span style={{ fontSize: "12px" }}>{new Date(test.opening_day).toLocaleDateString()} - {new Date(test.closing_day).toLocaleDateString()}</span>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Skills */}
               <div style={cardStyle}>
                  <h4 style={{ fontSize: "13px", fontWeight: "800", marginBottom: "20px", color: C.textSecond }}>REQUIRED SKILLS</h4>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {test.skills?.map(skill => (
                      <span key={skill.id} style={{ padding: "6px 12px", background: C.bgItem, border: `1px solid ${C.border}`, borderRadius: "8px", fontSize: "11px", fontWeight: "600", color: C.accentBright }}>
                        {skill.name}
                      </span>
                    ))}
                  </div>
               </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
