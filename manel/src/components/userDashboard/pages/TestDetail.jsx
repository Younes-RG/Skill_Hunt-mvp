import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import Topbar from '../../Topbar';
import { useTheme } from '../../ThemeContext';
import { ClockIcon, BriefcaseIcon, StarIcon, TrophyIcon, UserIcon, LayersIcon, EditIcon } from '../theme';

// ── Internal Components ──────────────────────────────────
function Card({ children, style = {} }) {
  const { C } = useTheme();
  return (
    <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24, ...style }}>
      {children}
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  const { C } = useTheme();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "rgba(255,255,255,0.02)", borderRadius: 10, border: `1px solid ${C.border}` }}>
      <div style={{ color: C.accent, display: "flex", alignItems: "center" }}>{icon}</div>
      <div>
        <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "1px", color: C.textMuted, marginBottom: 2 }}>{label}</p>
        <p style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary }}>{value}</p>
      </div>
    </div>
  );
}

// ── Test Detail page ──────────────────────────────────────
export default function TestDetail() {
  const { pk } = useParams();
  const navigate = useNavigate();
  const { C } = useTheme();
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTestDetail = async () => {
      try {
        setLoading(true);
        const res = await api.get(`company/test/${pk}/`);
        if (res.data.status) {
          setTest(res.data.data);
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching test detail:", err);
        setError("Could not load test details.");
        setLoading(false);
      }
    };
    fetchTestDetail();
  }, [pk]);

  if (loading) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bgDeep, color: C.textSecond }}>
        Loading assessment details...
      </div>
    );
  }

  if (error || !test) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bgDeep, color: C.red }}>
        {error || "Test not found."}
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: C.bgDeep, overflowY: "auto" }}>
      <Topbar title="Assessment Details" />
      
      <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 24, maxWidth: 1000, margin: "0 auto", width: "100%" }}>
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          style={{
            background: "none", border: "none", color: C.accent, fontSize: 13, fontWeight: 700,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 8, alignSelf: "flex-start"
          }}
        >
          ← Back to List
        </button>

        {/* Header Section */}
        <div style={{
          background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 16, padding: 32,
          position: "relative", overflow: "hidden"
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: C.gradBar }} />
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 20 }}>
            <div>
              <h1 style={{ fontSize: 32, fontWeight: 800, color: C.textPrimary, marginBottom: 8 }}>{test.job_name}</h1>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 13, color: C.accentBright, fontWeight: 700, padding: "4px 12px", background: C.accentDim, borderRadius: 20 }}>
                  {test.difficulty}
                </span>
                <span style={{ color: C.textMuted }}>•</span>
                <span style={{ fontSize: 13, color: C.textSecond, fontWeight: 500 }}>{test.department}</span>
              </div>
            </div>
            <a 
              href={test.test_link} 
              target="_blank" 
              rel="noreferrer"
              style={{
                background: C.gradMain, color: "#fff", border: "none", padding: "12px 28px",
                borderRadius: 12, fontSize: 14, fontWeight: 700, textDecoration: "none",
                boxShadow: "0 10px 20px rgba(99, 102, 241, 0.2)"
              }}
            >
              Start Challenge
            </a>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          <InfoItem icon={<ClockIcon />} label="Duration" value={`${test.test_duration_min} Minutes`} />
          <InfoItem icon={<BriefcaseIcon />} label="Employment" value={test.employment_type?.replace('_', ' ')} />
          <InfoItem icon={<StarIcon />} label="Challenge" value={test.challenge_type} />
          <InfoItem icon={<UserIcon />} label="Submitters" value={test.num_submitters} />
        </div>

        {/* Content Section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
          
          <Card>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
              <EditIcon /> Description
            </h3>
            <p style={{ fontSize: 14, color: C.textSecond, lineHeight: 1.7 }}>{test.description}</p>
          </Card>

          <Card>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
              <BriefcaseIcon /> Job Context
            </h3>
            <p style={{ fontSize: 14, color: C.textSecond, lineHeight: 1.7 }}>{test.job_description}</p>
          </Card>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            <Card>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <TrophyIcon /> Scoring Criteria
              </h3>
              <p style={{ fontSize: 14, color: C.textSecond, lineHeight: 1.7 }}>{test.scoring_criteria}</p>
            </Card>

            <Card>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <LayersIcon /> Required Skills
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {test.skills?.map(skill => (
                  <span key={skill.id} style={{
                    padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                    background: C.accentDim, border: `1px solid rgba(167,139,250,0.2)`, color: C.accentBright,
                  }}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </Card>
          </div>

          <Card style={{ background: "rgba(255,255,255,0.01)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
              <div>
                <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "1px", color: C.textMuted, marginBottom: 4 }}>Opening Day</p>
                <p style={{ fontSize: 14, color: C.textPrimary, fontWeight: 600 }}>{new Date(test.opening_day).toLocaleDateString()}</p>
              </div>
              <div>
                <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "1px", color: C.textMuted, marginBottom: 4 }}>Closing Day</p>
                <p style={{ fontSize: 14, color: C.red, fontWeight: 600 }}>{new Date(test.closing_day).toLocaleDateString()}</p>
              </div>
              <div>
                <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "1px", color: C.textMuted, marginBottom: 4 }}>Experience Level</p>
                <p style={{ fontSize: 14, color: C.accent, fontWeight: 600 }}>{test.experience_level}</p>
              </div>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
