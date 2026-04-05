import React from 'react';
import Topbar from '../../Topbar';
import { TrendingUpIcon } from '../theme';
import { useTheme } from '../../ThemeContext';

// ── Custom Components ──────────────────────────────────────
function StatCard({ label, value, trend, color }) {
  const { C } = useTheme();
  const appliedColor = color || C.accent;
  return (
    <div style={{
      flex: 1, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 24px"
    }}>
      <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "1.2px", color: C.textSecond, marginBottom: 8, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 700, color: C.textPrimary, marginBottom: 10 }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.green }}>
        <TrendingUpIcon size={14} color="currentColor" />
        <span style={{ fontWeight: 600 }}>{trend}</span>
      </div>
    </div>
  );
}

function ScoreHistoryChart() {
  const { C, isDark } = useTheme();
  
  const points = [
    { x: 0,   y: 80, label: "Oct" },
    { x: 20,  y: 72, label: "Nov" },
    { x: 40,  y: 65, label: "Dec" },
    { x: 60,  y: 55, label: "Jan" },
    { x: 80,  y: 50, label: "Feb" },
    { x: 100, y: 45, label: "Mar" },
  ];

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${(p.x / 100) * 440 + 30} ${p.y * 2 + 20}`).join(' ');
  const areaD = `${pathD} L 470 230 L 30 230 Z`;
  const gridLineColor = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";
  const gradAlpha = isDark ? "0.3" : "0.15";

  return (
    <div style={{ flex: 1, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>Score History</h3>
        <p style={{ fontSize: 11, color: C.textSecond }}>Performance over time</p>
      </div>
      
      <div style={{ position: "relative", height: 210 }}>
        <svg width="100%" height="100%" viewBox="0 0 500 250" preserveAspectRatio="none">
          {/* Grid lines */}
          {[100, 90, 80, 70, 60].map(val => (
            <React.Fragment key={val}>
              <line x1="30" y1={(100 - val) * 2 + 20} x2="470" y2={(100 - val) * 2 + 20} stroke={gridLineColor} strokeWidth="1" />
              <text x="0" y={(100 - val) * 2 + 25} fontSize="9" fill={C.textMuted}>{val}</text>
            </React.Fragment>
          ))}
          
          {/* Gradient Area */}
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={`rgba(124,58,237,${gradAlpha})`} />
              <stop offset="100%" stopColor="rgba(124,58,237,0)" />
            </linearGradient>
          </defs>
          <path d={areaD} fill="url(#chartGrad)" />
          
          {/* Line */}
          <path d={pathD} fill="none" stroke={C.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Data Points */}
          {points.map((p, i) => (
            <circle key={i} cx={(p.x / 100) * 440 + 30} cy={p.y * 2 + 20} r="4" fill={C.bgDeep} stroke={C.accent} strokeWidth="2" />
          ))}

          {/* X Axis Labels */}
          {points.map((p, i) => (
            <text key={i} x={(p.x / 100) * 440 + 30} y="245" textAnchor="middle" fontSize="10" fill={C.textSecond}>{p.label}</text>
          ))}
        </svg>
      </div>
    </div>
  );
}

function CategoryBreakdownChart() {
  const { C } = useTheme();
  const data = [
    { label: "Frontend", score: 92, height: 160 },
    { label: "Backend",  score: 85, height: 140 },
    { label: "Data",     score: 78, height: 130 },
    { label: "DevOps",   score: 72, height: 120 },
    { label: "Arch",     score: 65, height: 110 },
  ];

  return (
    <div style={{ flex: 1, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>Category Breakdown</h3>
        <p style={{ fontSize: 11, color: C.textSecond }}>Avg score by skill area</p>
      </div>
      
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 180, padding: "0 10px" }}>
        {data.map(item => (
          <div key={item.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, flex: 1 }}>
            <div style={{ 
              width: "44%", height: item.height, 
              background: `linear-gradient(180deg, ${C.accent} 0%, rgba(124,58,237,0.2) 100%)`,
              borderRadius: "6px 6px 4px 4px", position: "relative",
              border: `1px solid rgba(167,139,250,0.1)`
            }}>
              <div style={{ 
                position: "absolute", top: -20, width: "100%", textAlign: "center", 
                fontSize: 10, fontWeight: 700, color: C.textPrimary 
              }}>{item.score}%</div>
            </div>
            <span style={{ fontSize: 10, color: C.textSecond, fontWeight: 500 }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────
export default function Results() {
  const { C, isDark } = useTheme();
  
  const history = [
    { name: "Advanced React Patterns",   cat: "Frontend", score: 94, xp: "+230 XP", date: "Mar 12", passed: true },
    { name: "Node.js Architecture",      cat: "Backend",  score: 88, xp: "+320 XP", date: "Mar 10", passed: true },
    { name: "SQL Optimization",          cat: "Backend",  score: 76, xp: "+160 XP", date: "Mar 8",  passed: true },
    { name: "System Design Basics",      cat: "Architecture", score: 41, xp: "--",    date: "Mar 5",  passed: false },
    { name: "TypeScript Generics",       cat: "Frontend", score: 91, xp: "+280 XP", date: "Mar 2",  passed: true },
    { name: "CSS Layout Mastery",        cat: "Frontend", score: 97, xp: "+150 XP", date: "Feb 28", passed: true },
    { name: "Docker Fundamentals",       cat: "DevOps",   score: 83, xp: "+240 XP", date: "Feb 25", passed: true },
    { name: "Python Data Basics",        cat: "Data",     score: 72, xp: "+180 XP", date: "Feb 20", passed: true },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh", overflowY: "auto", background: C.bgDeep }}>
      <Topbar title="Results"/>
      
      <div style={{ padding: "34px 38px", display: "flex", flexDirection: "column", gap: 32 }}>
        {/* Header */}
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: C.textPrimary, marginBottom: 6 }}>My Results</h1>
          <p style={{ fontSize: 13, color: C.textSecond }}>All your completed assessments and performance history</p>
        </div>

        {/* Summary Stats */}
        <div style={{ display: "flex", gap: 24 }}>
          <StatCard label="Tests Passed" value="41" trend="87% pass rate" />
          <StatCard label="Avg Score" value="89%" trend="+4pts this month" />
          <StatCard label="Total XP Earned" value="8,450" trend="Top 8% globally" />
        </div>

        {/* Charts Row */}
        <div style={{ display: "flex", gap: 24 }}>
          <ScoreHistoryChart />
          <CategoryBreakdownChart />
        </div>

        {/* Test History */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: "24px 0" }}>
          <div style={{ padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: C.textPrimary, marginBottom: 4 }}>Test History</h3>
              <p style={{ fontSize: 11.5, color: C.textSecond }}>All completed assessments</p>
            </div>
            <button style={{ 
              background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}`, 
              borderRadius: 8, padding: "7px 16px", color: C.textSecond, fontSize: 12, 
              fontWeight: 600, cursor: "pointer" 
            }}>All Tests</button>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.01)" }}>
                {["Test Name", "Category", "Score", "XP Earned", "Date", "Result"].map((h, i) => (
                  <th key={h} style={{ 
                    textAlign: "left", fontSize: 10, textTransform: "uppercase", 
                    letterSpacing: "1.2px", color: C.textMuted, padding: "14px 24px", 
                    fontWeight: 700, borderBottom: `1px solid ${C.border}` 
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {history.map((t, i) => (
                <tr key={i} style={{ borderBottom: i < history.length - 1 ? `1px solid ${C.border}` : "none", transition: "0.2s" }} 
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "18px 24px", fontSize: 13, fontWeight: 600, color: C.textPrimary }}>{t.name}</td>
                  <td style={{ padding: "18px 24px" }}>
                    <span style={{ 
                      fontSize: 10, fontWeight: 700, padding: "4px 10px", borderRadius: 6, 
                      background: "rgba(167,139,250,0.08)", color: C.accentDim, border: `1px solid rgba(167,139,250,0.15)`
                    }}>{t.cat}</span>
                  </td>
                  <td style={{ padding: "18px 24px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 4, background: "rgba(255,255,255,0.05)", borderRadius: 2 }}>
                        <div style={{ width: `${t.score}%`, height: "100%", background: C.accent, borderRadius: 2 }} />
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, fontFamily: "'Space Mono', monospace" }}>{t.score}</span>
                    </div>
                  </td>
                  <td style={{ padding: "18px 24px", fontSize: 12, fontWeight: 600, color: C.accentBright }}>{t.xp}</td>
                  <td style={{ padding: "18px 24px", fontSize: 12, color: C.textSecond }}>{t.date}</td>
                  <td style={{ padding: "18px 24px" }}>
                    <span style={{ 
                      display: "inline-flex", alignItems: "center", gap: 6, 
                      fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 6,
                      background: t.passed ? "rgba(52,211,153,0.08)" : "rgba(248,113,113,0.08)",
                      color: t.passed ? C.green : C.red,
                      border: `1px solid ${t.passed ? "rgba(52,211,153,0.15)" : "rgba(248,113,113,0.15)"}`
                    }}>
                      <div style={{ width: 5, height: 5, borderRadius: "50%", background: "currentColor" }} />
                      {t.passed ? "Passed" : "Failed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
