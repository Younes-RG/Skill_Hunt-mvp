import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion'; // 1. Import de Framer Motion
import api from '../../../services/api';
import Topbar from '../../Topbar';
import { RECENT, EditIcon, DbIcon, ApiIcon } from '../theme';
import { useTheme } from '../../ThemeContext';
import useResponsive from '../ResponsiveHook';

// Variantes d'animation pour les conteneurs (Stagger effect)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } }
};

// ── Internal Components ───────────────────
function Card({ children, style = {} }) {
  const { C } = useTheme();
  return (
    <motion.div 
      variants={itemVariants} // Animation de l'item
      whileHover={{ y: -4, transition: { duration: 0.2 } }} // Petit effet au survol
      style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, ...style }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({ title, sub, action = "View all", onActionClick }) {
  const { C } = useTheme();
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>{title}</span>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onActionClick}
          style={{
            fontSize: 12, color: C.accent, background: C.accentDim,
            border: `1px solid rgba(167,139,250,0.22)`,
            borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontWeight: 500,
          }}
        >
          {action}
        </motion.button>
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
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bgDeep, color: C.textSecond }}
      >
        Loading your dashboard...
      </motion.div>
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

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: C.bgDeep, overflowY: "auto" }}>
      <Topbar title="Dashboard" />
      
      {/* 2. On enveloppe le contenu dans un motion.div avec staggerChildren */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 20 }}
      >

        {/* Welcome */}
        <motion.div 
          variants={itemVariants}
          style={{
            background: C.bgCard,
            border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 24px",
            position: "relative", overflow: "hidden"
          }}
        >
          <motion.div 
            initial={{ x: "-100%" }} 
            animate={{ x: "0%" }} 
            transition={{ duration: 1, ease: "easeInOut" }}
            style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: C.gradBar }} 
          />
          <p style={{ fontSize: 20, fontWeight: 700, color: C.textPrimary, marginBottom: 5}}>
            Welcome back, {userData.first_name}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 12.5, color: C.textSecond }}>
            <span>🔥 You're on a <strong style={{ color: C.textPrimary }}>4-day streak</strong></span>
            <span style={{ color: C.accent }}>● 3 new opportunities matched</span>
          </div>
        </motion.div>

        {/* Profile card */}
        <Card>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 18, marginBottom: 16 }}>
            <motion.div 
              whileHover={{ rotate: 5, scale: 1.1 }}
              style={{
                width: 56, height: 56, borderRadius: 12, flexShrink: 0, background: C.gradMain,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, fontWeight: 700, fontFamily: "'Space Mono', monospace", color: "#fff",
              }}
            >{initials || "AJ"}</motion.div>

            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: C.textPrimary, marginBottom: 3 }}>
                {userData.first_name} {userData.last_name}
              </div>
              <div style={{ fontSize: 12.5, color: C.textSecond, marginBottom: 10 }}>
                {userData.bio || "Full Stack Developer · Bejaia, Algeria"}
              </div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {userData.skills?.slice(0, 4).map(s => (
                  <motion.span 
                    key={s.id || s.name} 
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(167,139,250,0.2)" }}
                    style={{
                      padding: "3px 10px", borderRadius: 5, fontSize: 11.5, fontWeight: 500,
                      background: C.accentDim, border: `1px solid rgba(167,139,250,0.28)`, color: C.accentBright,
                    }}
                  >{s.name}</motion.span>
                ))}
              </div>
            </div>

            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "1.5px", color: C.textSecond, marginBottom: 4 }}>Level</div>
              <motion.div 
                initial={{ scale: 0.5 }} animate={{ scale: 1 }}
                style={{ fontFamily: "'Space Mono', monospace", fontSize: 32, fontWeight: 700, color: C.accent, lineHeight: 1 }}
              >12</motion.div>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "1.5px", color: C.textSecond, marginTop: 2 }}>Elite Developer</div>
            </div>
          </div>
          
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
            gap: 12, marginTop: 16,
          }}>
            {dynamicStats.map(({ num, label }) => (
              <motion.div 
                key={label}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(124,58,237,0.12)" }}
                style={{
                  background: "rgba(124, 58, 237, 0.15)", border: `1px solid ${C.border}`,
                  borderRadius: 10, padding: "14px 16px", textAlign: "center",
                }}
              >
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: C.textPrimary }}>{num}</div>
                <div style={{ fontSize: 9.5, textTransform: "uppercase", letterSpacing: "1.2px", color: C.textSecond, marginTop: 3 }}>{label}</div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Saved Tests */}
        {savedTests.length > 0 && (
          <Card>
            <SectionHeader title="Saved Tests" sub="Manage your bookmarks" onActionClick={() => navigate('/dashboard/saved-tests')} />
            {savedTests.slice(0, 3).map((item, i) => (
              <motion.div 
                key={item.id} 
                variants={itemVariants}
                whileHover={{ x: 5, backgroundColor: "rgba(124,58,237,0.05)" }}
                onClick={() => navigate(`test/${item.test_id || item.id}`)}
                style={{
                  display: "flex", alignItems: "center", gap: 14, padding: "13px 14px", borderRadius: 9,
                  border: `1px solid ${C.border}`, background: C.bgItem, marginBottom: 8, cursor: "pointer",
                }}
              >
                <div style={{ width: 36, height: 36, borderRadius: 8, background: C.purpleDim, display: "flex", alignItems: "center", justifyContent: "center", color: C.accent }}>
                  {testIcons[i % 3]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: C.textPrimary }}>{item.job_name}</div>
                  <div style={{ fontSize: 11.5, color: C.textSecond }}>{item.company_name} · {item.test_duration_min}m</div>
                </div>
                <DiffBadge diff={item.experience_level} />
              </motion.div>
            ))}
          </Card>
        )}

        {/* Recent Results */}
        <Card>
          <SectionHeader title="Recent Results" sub="Last 5 assessments" action="All results" />
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              {RECENT.map(({ name, company, passed }) => (
                <motion.tr 
                  key={name}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                  style={{ borderBottom: `1px solid ${C.border}` }}
                >
                  <td style={{ padding: "12px 0", fontSize: 13, color: C.textPrimary }}>{name}</td>
                  <td style={{ padding: "12px 0", fontFamily: "'Space Mono', monospace", fontSize: 12, color: C.textSecond }}>{company}</td>
                  <td style={{ padding: "12px 0", textAlign: "right" }}>
                    <span style={{ 
                      fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 4,
                      background: passed ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                      color: passed ? C.green : C.red, border: `1px solid currentColor`
                    }}>
                      {passed ? "PASSED" : "FAILED"}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </Card>
      </motion.div>
    </div>
  );
}