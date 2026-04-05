import { NavLink } from 'react-router-dom';
import { NAV, UserIcon } from './userDashboard/theme';
import { useTheme } from './ThemeContext';

export default function Sidebar() {
  const { C } = useTheme();

  return (
    <aside style={{
      width: 220, minHeight: "100vh",
      background: C.bgCard,
      borderRight: `1px solid ${C.border}`,
      display: "flex", flexDirection: "column",
      position: "fixed", top: 0, left: 0, bottom: 0,
      zIndex: 50, overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: 2,
        background: `linear-gradient(180deg, transparent, ${C.accent} 35%, ${C.pink} 65%, transparent)`,
        opacity: 0.75,
      }} />

      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "22px 20px 18px",
        borderBottom: `1px solid ${C.border}`,
      }}>
        <div style={{
          width: 32, height: 32, background: C.gradMain,
          borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: "#fff", flexShrink: 0,
        }}>S</div>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 15, fontWeight: 700, color: C.textPrimary }}>
          <span style={{ color: C.accent }}>Skill</span>Hunt
        </span>
      </div>

      <nav style={{ flex: 1, overflowY: "auto" }}>
        {NAV.map(({ section, items }) => (
          <div key={section}>
            <div style={{
              fontSize: 9.5, fontWeight: 700, letterSpacing: "1.8px",
              textTransform: "uppercase", color: C.textMuted,
              padding: "18px 20px 8px",
            }}>{section}</div>

            {items.map(({ id, label, badge, badgeViolet, icon }) => {
              const path = id === "dashboard" ? "/dashboard" : `/dashboard/${id}`;
              return (
                <NavLink 
                  key={id} 
                  to={path}
                  end={id === "dashboard"}
                  style={({ isActive }) => ({
                    display: "flex", alignItems: "center", gap: 11,
                    padding: "10px 20px", width: "100%",
                    background: isActive ? C.accentDim : "transparent",
                    textDecoration: "none",
                    borderLeft: `2px solid ${isActive ? C.accent : "transparent"}`,
                    color: isActive ? C.accent : C.textSecond,
                    fontSize: 13.5, fontWeight: isActive ? 600 : 500,
                    cursor: "pointer", textAlign: "left", transition: "all 0.18s",
                  })}
                >
                  {({ isActive }) => (
                    <>
                      <span style={{ opacity: isActive ? 1 : 0.7, flexShrink: 0 }}>{icon}</span>
                      <span style={{ flex: 1 }}>{label}</span>
                      {badge && (
                        <span style={{
                          background: badgeViolet ? C.purple : C.accent,
                          color: "#fff", fontSize: 10, fontWeight: 700,
                          fontFamily: "'Space Mono', monospace",
                          padding: "2px 6px", borderRadius: 10, minWidth: 20, textAlign: "center",
                        }}>{badge}</span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <NavLink 
        to="/dashboard/profile"
        style={({ isActive }) => ({
          display: "flex", alignItems: "center", gap: 11,
          padding: "10px 20px", width: "100%",
          background: isActive ? C.accentDim : "transparent",
          textDecoration: "none",
          borderLeft: `2px solid ${isActive ? C.accent : "transparent"}`,
          color: isActive ? C.accent : C.textSecond,
          fontSize: 13.5, fontWeight: isActive ? 600 : 500, cursor: "pointer", textAlign: "left", marginBottom: 4,
          transition: "all 0.18s",
        })}
      >
        <span style={{ opacity: 0.7, flexShrink: 0 }}><UserIcon /></span>
        Profile
      </NavLink>

      <div style={{
        padding: "14px 20px", borderTop: `1px solid ${C.border}`,
        display: "flex", alignItems: "center", gap: 10, cursor: "pointer",
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: 8, flexShrink: 0,
          background: C.gradMain,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700, color: "#fff",
        }}>AJ</div>
        <div style={{ overflow: "hidden" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.textPrimary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Ahmed Jawad</div>
          <div style={{ fontSize: 11, color: C.accent, fontFamily: "'Space Mono', monospace" }}>Level 12 · Elite Dev</div>
        </div>
      </div>
    </aside>
  );
}