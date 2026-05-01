import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import Topbar from '../../Topbar';
import { RECENT, EditIcon, DbIcon, ApiIcon } from '../theme';
import { useTheme } from '../../ThemeContext';
import useResponsive from '../ResponsiveHook';

// ── Internal Components from original ───────────────────
function Card({ children, style = {} }) {
  const { C } = useTheme();
  return (
    <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, ...style }}>
      {children}
    </div>
  );
}

function SectionHeader({ title, sub, action = "View all", onActionClick }) {
  const { C } = useTheme();
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>{title}</span>
        <button 
          onClick={onActionClick}
          style={{
            fontSize: 12, color: C.accent, background: C.accentDim,
            border: `1px solid rgba(167,139,250,0.22)`,
            borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontWeight: 500,
          }}
        >
          {action}
        </button>
      </div>
      <p style={{ fontSize: 11.5, color: C.textSecond, marginBottom: 14 }}>{sub}</p>
    </>
  );
}

function DiffBadge({ diff }) {
  const { C } = useTheme();
  const hard = diff === "Hard";
  
  return (
    <span style={{
      fontSize: 10.5, fontWeight: 700, padding: "3px 9px", borderRadius: 5,
      fontFamily: "'Space Mono', monospace", flexShrink: 0,
      background: hard ? "rgba(248,113,113,0.14)" : "rgba(251,191,36,0.14)",
      color: hard ? C.red : C.amber,
      border: `1px solid ${hard ? "rgba(248,113,113,0.25)" : "rgba(251,191,36,0.25)"}`,
    }}>{diff}</span>
  );
}

// ── Dashboard page ────────────────────────────────────────
export default function Dashboard() {
  const { C } = useTheme();
  const { isMobile, isTablet } = useResponsive();
  const navigate = useNavigate();
  const testIcons = [<EditIcon />, <DbIcon />, <ApiIcon />];

  // Data states
  const [profile, setProfile] = useState(null);
  const [statsData, setStatsData] = useState(null);
  const [savedTests, setSavedTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [profileRes, dataRes, savedRes] = await Promise.all([
          api.get('candidates/profile/'),
          api.get('candidates/data/'),
          api.get('candidates/saved-tests/')
        ]);
        
        if (profileRes.data.status) setProfile(profileRes.data.data);
        if (dataRes.data.status) setStatsData(dataRes.data.data);
        if (savedRes.data.status) setSavedTests(savedRes.data.data);
        
        setLoading(false);
      } catch (err) {
        console.error("Dashboard link error:", err);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bgDeep, color: C.textSecond }}>
        Loading your dashboard...
      </div>
    );
  }

  const userData = profile || { first_name: 'Ahmed', last_name: 'Jawad' };
  const stats = statsData || { submitted_tests: 0, average_score: 0, global_rank: '0', achievements: 0 };
  const initials = `${userData.first_name?.[0] || ''}${userData.last_name?.[0] || ''}`.toUpperCase();

  const dynamicStats = [
    { num: stats.submitted_tests, label: "Submitted Tests" },
    { num: `${stats.average_score}%`, label: "Average Score" },
    { num: `#${stats.global_rank}`, label: "Global Rank" },
    { num: stats.achievements, label: "Achievements" },
  ];

  // Limit saved tests to 3 for dashboard
  const limitedSavedTests = savedTests.slice(0, 3);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: C.bgDeep, overflowY: "auto" }}>
      <Topbar title="Dashboard" />
      <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Welcome */}
        <div style={{
          background: C.bgCard,
          border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 24px",
          position: "relative", overflow: "hidden"
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: C.gradBar }} />
          <p style={{ fontSize: 20, fontWeight: 700, color: C.textPrimary, marginBottom: 5}}>
            Welcome back, {userData.first_name}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 12.5, color: C.textSecond }}>
            <span>🔥 You're on a <strong style={{ color: C.textPrimary }}>4-day streak</strong></span>
            <span style={{ color: C.accent }}>● 3 new opportunities matched</span>
          </div>
        </div>

        {/* Profile card */}
        <Card>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 18, marginBottom: 16 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 12, flexShrink: 0, background: C.gradMain,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, fontWeight: 700, fontFamily: "'Space Mono', monospace", color: "#fff",
            }}>{initials || "AJ"}</div>

            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: C.textPrimary, marginBottom: 3 }}>
                {userData.first_name} {userData.last_name}
              </div>
              <div style={{ fontSize: 12.5, color: C.textSecond, marginBottom: 10 }}>
                {userData.bio || "Full Stack Developer · Bejaia, Algeria"}
              </div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {userData.skills?.slice(0, 4).map(s => (
                  <span key={s.id || s.name} style={{
                    padding: "3px 10px", borderRadius: 5, fontSize: 11.5, fontWeight: 500,
                    background: C.accentDim, border: `1px solid rgba(167,139,250,0.28)`, color: C.accentBright,
                  }}>{s.name}</span>
                ))}
              </div>
            </div>

            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "1.5px", color: C.textSecond, marginBottom: 4 }}>Level</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 32, fontWeight: 700, color: C.accent, lineHeight: 1 }}>12</div>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "1.5px", color: C.textSecond, marginTop: 2 }}>Elite Developer</div>
            </div>
          </div>
          
          <div style={{ display: "grid", 
             gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
             gap: 12, marginTop: 16 }}>
            {dynamicStats.map(({ num, label }) => (
              <div key={label} style={{
                background: "rgba(124,58,237,0.08)", border: `1px solid ${C.border}`,
                borderRadius: 10, padding: "14px 16px", textAlign: "center",
              }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: C.textPrimary }}>{num}</div>
                <div style={{ fontSize: 9.5, textTransform: "uppercase", letterSpacing: "1.2px", color: C.textSecond, marginTop: 3 }}>{label}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Saved Tests Section */}
        {savedTests.length > 0 && (
          <Card>
            <SectionHeader 
              title="Saved Tests" 
              sub="Manage your bookmarked assessments" 
              onActionClick={() => navigate('/dashboard/saved-tests')}
            />
            {limitedSavedTests.map((item, i) => (
              <div key={item.id} 
                onClick={() => navigate(`test/${item.test_id || item.id}`)}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "13px 14px", borderRadius: 9,
                  border: `1px solid ${C.border}`, background: C.bgItem,
                  marginBottom: i < limitedSavedTests.length - 1 ? 8 : 0, cursor: "pointer",
                }}
              >
                <div style={{
                  width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                  background: C.purpleDim, border: `1px solid rgba(124,58,237,0.3)`,
                  display: "flex", alignItems: "center", justifyContent: "center", color: C.accent,
                }}>{testIcons[i % 3]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: C.textPrimary, marginBottom: 3 }}>{item.job_name}</div>
                  <div style={{ fontSize: 11.5, color: C.textSecond }}>
                    {item.company_name}&nbsp;·&nbsp;{item.test_duration_min}m&nbsp;·&nbsp;<span style={{ color: C.accentBright }}>{item.experience_level}</span>
                  </div>
                </div>
                <DiffBadge diff={item.experience_level} />
              </div>
            ))}
          </Card>
        )}

        {/* Recent Results (Static) */}
        <Card>
          <SectionHeader title="Recent Results" sub="Last 5 assessments" action="All results" />
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Test", "Company", "Result"].map((h, i) => (
                  <th key={h} style={{
                    fontSize: 9.5, textTransform: "uppercase", letterSpacing: "1.4px",
                    color: C.textMuted, padding: "0 0 10px",
                    textAlign: i === 2 ? "right" : "left", fontWeight: 700,
                    borderBottom: `1px solid ${C.border}`,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT.map(({ name, company, passed }) => (
                <tr key={name} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <td style={{ padding: "10px 0", fontSize: 13, color: C.textPrimary, fontWeight: 500 }}>{name}</td>
                  <td style={{ padding: "10px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: C.textPrimary }}>{company}</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px 0", textAlign: "right" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 5,
                      fontSize: 11.5, fontWeight: 600, padding: "3px 9px", borderRadius: 5,
                      background: passed ? "rgba(52,211,153,0.12)" : "rgba(248,113,113,0.12)",
                      color: passed ? C.green : C.red,
                      border: `1px solid ${passed ? "rgba(52,211,153,0.22)" : "rgba(248,113,113,0.22)"}`,
                    }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />
                      {passed ? "Passed" : "Failed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
       
      </div>
    </div>
  );
}
