import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../../../services/api'; // Ton instance axios
import Topbar from '../../Topbar';
import { TrendingUpIcon } from '../theme';
import { useTheme } from '../../ThemeContext';

// ── Animations ─────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

// ── Custom Components ──────────────────────────────────────
function StatCard({ label, value, trend, color }) {
  const { C } = useTheme();
  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ y: -5 }}
      style={{ flex: 1, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 24px" }}
    >
      <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "1.2px", color: C.textSecond, marginBottom: 8, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 700, color: C.textPrimary, marginBottom: 10 }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.green }}>
        <TrendingUpIcon size={14} color="currentColor" />
        <span style={{ fontWeight: 600 }}>{trend}</span>
      </div>
    </motion.div>
  );
}

function ScoreHistoryChart({ data = [] }) {
  const { C, isDark } = useTheme();
  
  // Utilise les données du back ou des points par défaut
  const points = data.length > 0 ? data : [
    { x: 0, y: 80, label: "Oct" }, { x: 20, y: 72, label: "Nov" },
    { x: 40, y: 65, label: "Dec" }, { x: 60, y: 55, label: "Jan" },
    { x: 80, y: 50, label: "Feb" }, { x: 100, y: 45, label: "Mar" },
  ];

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${(p.x / 100) * 440 + 30} ${p.y * 2 + 20}`).join(' ');
  const areaD = `${pathD} L 470 230 L 30 230 Z`;
  const gridLineColor = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";

  return (
    <motion.div variants={itemVariants} style={{ flex: 1, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>Score History</h3>
        <p style={{ fontSize: 11, color: C.textSecond }}>Performance over time</p>
      </div>
      <div style={{ position: "relative", height: 210 }}>
        <svg width="100%" height="100%" viewBox="0 0 500 250" preserveAspectRatio="none">
          <path d={pathD} fill="none" stroke={C.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((p, i) => (
            <motion.circle key={i} initial={{ r: 0 }} animate={{ r: 4 }} transition={{ delay: i * 0.1 }} cx={(p.x / 100) * 440 + 30} cy={p.y * 2 + 20} fill={C.bgDeep} stroke={C.accent} strokeWidth="2" />
          ))}
          {points.map((p, i) => (
            <text key={i} x={(p.x / 100) * 440 + 30} y="245" textAnchor="middle" fontSize="10" fill={C.textSecond}>{p.label}</text>
          ))}
        </svg>
      </div>
    </motion.div>
  );
}

function CategoryBreakdownChart({ data = [] }) {
  const { C } = useTheme();
  const categories = data.length > 0 ? data : [
    { label: "Frontend", score: 92 }, { label: "Backend", score: 85 },
    { label: "Data", score: 78 }, { label: "DevOps", score: 72 }, { label: "Arch", score: 65 },
  ];

  return (
    <motion.div variants={itemVariants} style={{ flex: 1, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>Category Breakdown</h3>
        <p style={{ fontSize: 11, color: C.textSecond }}>Avg score by skill area</p>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 180, padding: "0 10px" }}>
        {categories.map((item, i) => (
          <div key={item.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, flex: 1 }}>
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: `${item.score * 1.5}px` }} // Animation de montée
              transition={{ duration: 0.8, delay: i * 0.1 }}
              style={{ 
                width: "44%", background: `linear-gradient(180deg, ${C.accent} 0%, rgba(124,58,237,0.2) 100%)`,
                borderRadius: "6px 6px 4px 4px", position: "relative", border: `1px solid rgba(167,139,250,0.1)`
              }}
            >
              <div style={{ position: "absolute", top: -20, width: "100%", textAlign: "center", fontSize: 10, fontWeight: 700, color: C.textPrimary }}>{item.score}%</div>
            </motion.div>
            <span style={{ fontSize: 10, color: C.textSecond, fontWeight: 500 }}>{item.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ── Main Page ──────────────────────────────────────────────
export default function Results() {
  const { C } = useTheme();
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [historyRes, statsRes] = await Promise.all([
          api.get('/candidates/test-history/'),
          api.get('/candidates/results-summary/')
        ]);
        setHistory(historyRes.data);
        setStats(statsRes.data);
      } catch (err) {
        console.error("Erreur de récupération des résultats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bgDeep, color: C.textSecond }}>
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>⏳</motion.div>
    </div>
  );

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh", overflowY: "auto", background: C.bgDeep }}>
      <Topbar title="Results"/>
      
      <motion.div 
        variants={containerVariants} initial="hidden" animate="visible"
        style={{ padding: "34px 38px", display: "flex", flexDirection: "column", gap: 32 }}
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary, marginBottom: 6 }}>My Results</h1>
          <p style={{ fontSize: 13, color: C.textSecond }}>All your completed assessments and performance history</p>
        </motion.div>

        {/* Summary Stats */}
        <div style={{ display: "flex", gap: 24 }}>
          <StatCard label="Tests Passed" value={stats?.passed_count || "0"} trend={`${stats?.pass_rate || 0}% pass rate`} />
          <StatCard label="Avg Score" value={`${stats?.avg_score || 0}%`} trend={stats?.trend_label || "Stable"} />
          <StatCard label="Total XP" value={stats?.total_xp || "0"} trend={stats?.rank_label || "Global"} />
        </div>

        {/* Charts Row */}
        <div style={{ display: "flex", gap: 24 }}>
          <ScoreHistoryChart data={stats?.history_points} />
          <CategoryBreakdownChart data={stats?.categories} />
        </div>

        {/* Test History Table */}
        <motion.div variants={itemVariants} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: "24px 0" }}>
          <div style={{ padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
             <h3 style={{ fontSize: 15, fontWeight: 700, color: C.textPrimary }}>Test History</h3>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.01)" }}>
                {["Test Name", "Category", "Date", "Result"].map(h => (
                  <th key={h} style={{ textAlign: "left", fontSize: 10, textTransform: "uppercase", letterSpacing: "1.2px", color: C.textSecond, padding: "14px 24px", borderBottom: `1px solid ${C.border}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {history.map((t, i) => (
                <motion.tr 
                  key={i} 
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                  style={{ borderBottom: `1px solid ${C.border}` }}
                >
                  <td style={{ padding: "18px 24px", fontSize: 13, fontWeight: 600, color: C.textPrimary }}>{t.test_name}</td>
                  <td style={{ padding: "18px 24px" }}>
                    <span style={{ 
  fontSize: 10, 
  fontWeight: 700, 
  padding: "4px 10px", 
  borderRadius: 6, 
  // On garde le fond clair mais on fonce le texte
  background: "rgba(167, 139, 250, 0.15)", 
  color: "#7c3aed", // Un violet vibrant et foncé (C.accent ou C.accentBright)
  border: `1px solid rgba(167,139,250,0.3)`,
  display: "inline-block"
}}>
  {t.cat || t.category}
</span>
                  </td>
                  <td style={{ padding: "18px 24px", fontSize: 12, color: C.textSecond }}>{t.date_completed}</td>
                  <td style={{ padding: "18px 24px" }}>
                    <span style={{ 
                      fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 6,
                      background: t.passed ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                      color: t.passed ? C.green : C.red,
                    }}>{t.passed ? "Passed" : "Failed"}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </motion.div>
    </div>
  );
}