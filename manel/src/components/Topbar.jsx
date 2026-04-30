import React from 'react';
import { SearchIcon, BellIcon, SunIcon, MoonIcon } from './userDashboard/theme';
import { useTheme } from './ThemeContext';

export default function Topbar({ title = "Dashboard" }) {
    const { C, isDark, toggleTheme } = useTheme();

    return (
      <header style={{
        display: "flex", alignItems: "center",justifyContent:"space-between",gap:"16px",
        padding: "14px 28px",
        borderBottom: `1px solid ${C.border}`,
        background: C.bgDeep, // Switched to theme based background
        position: "sticky", top: 0, zIndex: 40,
      }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 15, fontWeight: 700, color: C.textPrimary }}>{title}</span>
  
        <div style={{display:"flex",alignItems:"center", maxWidth: 340, position: "relative",marginBottom:"0",}}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
            <SearchIcon color={C.textSecond} />
          </span>
          <input type="text" placeholder="Search tests, jobs, companies…" style={{
            width: "100%", background: C.bgCard,
            maxWidth:"300px",
            border: `1px solid ${C.border}`, borderRadius: 8,
            color: C.textSecond, fontSize: 13,
            padding: "8px 14px 8px 36px", fontFamily: "inherit", outline: "none", marginBottom:"0",
          }} />
        </div>
  
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button style={{
            width: 36, height: 36, background: C.bgCard,
            border: `1px solid ${C.border}`, borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: C.textSecond,
          }}>
            <BellIcon />
          </button>
          
          <button onClick={toggleTheme} style={{
            width: 36, height: 36, background: C.bgCard,
            border: `1px solid ${C.border}`, borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: C.amber,
          }}>
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <div style={{
            width: 36, height: 36, borderRadius: 8, background: C.gradMain,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, fontSize: 13, color: "#fff",
            fontFamily: "'Space Mono', monospace", cursor: "pointer",
          }}>AJ</div>
        </div>
      </header>
    );
  }
