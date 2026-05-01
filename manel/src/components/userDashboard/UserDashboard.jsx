import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar";
import { useTheme } from "../ThemeContext";
import useResponsive from "./ResponsiveHook";

export default function SkillHuntDashboard() {
  const { C } = useTheme();
  const { isMobile } = useResponsive();
  return (
    <div style={{ 
      display: "flex", 
      flexDirection: isMobile ? "column" : "row", 
      height: "100vh", 
      background: C.bgBase, 
      fontFamily: "'DM Sans', 'Inter', sans-serif",
      overflow: "hidden" 
    }}>
       {!isMobile && <Sidebar />}
      <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <main style={{ 
        marginLeft: isMobile ? 0 : 220, 
        flex: 1, 
        display: "flex", 
        flexDirection: "column", 
        height: "100vh",
        position: "relative"
      }}>
        <Outlet />
      </main>
    </div>
  );
}
