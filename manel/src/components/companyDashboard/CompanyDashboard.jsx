import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import { useTheme } from "../ThemeContext";
import useResponsive from "../userDashboard/ResponsiveHook.jsx";

export default function CompanyDashboard() {
  const { C } = useTheme();
  const { isMobile } = useResponsive();
  return (
    <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", minHeight: "100vh", background: C.bgBase, fontFamily: "'DM Sans', 'Inter', sans-serif" }}>
      {!isMobile && <Sidebar />}
      <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <main style={{ marginLeft: isMobile ? 0 : 220, flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Outlet />
      </main>
    </div>
  );
}