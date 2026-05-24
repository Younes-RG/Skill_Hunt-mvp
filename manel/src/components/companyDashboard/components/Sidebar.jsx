import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

// IMPORT DE TA VRAIE FONCTION DE DÉCONNEXION API
import { logout } from "../../../services/api"; // Ajuste le chemin vers ton fichier api.js si nécessaire

import { ReactComponent as SettingsIcon } from "../../../assets/settings.svg";
import { ReactComponent as MessageIcon } from "../../../assets/message.svg";
import { ReactComponent as StarIcon } from "../../../assets/star.svg";
import { ReactComponent as CandidateIcon } from "../../../assets/candidates.svg";
import { ReactComponent as AddIcon } from "../../../assets/add.svg";
import { ReactComponent as TestsIcon } from "../../../assets/tests.svg";
import { ReactComponent as DashboardIcon } from "../../../assets/dashboard.svg";

const navItems = [
  { section: "MAIN", items: [
    { path: "/company", label: "Dashboard", icon: <DashboardIcon /> },
    { path: "/company/testposts", label: "Test Posts", icon: <TestsIcon />, badge: 12 },
    { path: "/company/createtest", label: "Create Test", icon: <AddIcon /> },
    { path: "/company/candidates", label: "Candidates", icon: <CandidateIcon />, badge: 248 },
    { path: "/company/rankings", label: "Rankings", icon: <StarIcon /> },
  ]},
  { section: "INSIGHTS", items: [
    { path: "/company/messages", label: "Messages", icon: <MessageIcon />, badge: 5 },
  ]},
];

export default function Sidebar() {

  const handleLogout = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("Envoi de la demande de déconnexion au serveur sécurisé...");

    try {
      // 1. APPEL DU BACKEND pour détruire le cookie HttpOnly sur zaki-app.hawiyat.cloud
      await logout(); 
      console.log("Session détruite côté serveur avec succès.");

    } catch (error) {
      console.error("Le serveur a renvoyé une erreur lors du logout, nettoyage forcé :", error);
    } finally {
      // 2. NETTOYAGE LOCAL (Sécurité en cas de persistance d'anciennes clés)
      localStorage.removeItem("user");
      localStorage.clear();
      sessionStorage.clear();

      // 3. REDIRECTION ET RECHARGEMENT TOTAL VERS LA LANDING PAGE
      window.location.href = "/";
    }
  };

  return (
    <aside className="sidebar">

      {/* EN-TÊTE : LOGO */}
      <div className="sidebar-logo">
        <div className="logo-icon"></div>
        <h2>Skill<span>Hunt</span></h2>
      </div>

      {/* CORPS : NAVIGATION DÉFILABLE (Anti-coupure d'écran) */}
      <nav className="sidebar-nav">
        {navItems.map(({ section, items }) => (
          <div key={section} className="nav-section">

            <p className="nav-section-label">{section}</p>

            {items.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/company"}
                className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>

                {item.badge && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </NavLink>
            ))}

          </div>
        ))}
      </nav>

      {/* PIED DE PAGE : PROFILE, SETTINGS & LOGOUT */}
      <div className="sidebar-footer">

        <NavLink
          to="/company/settings"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span className="nav-icon">
            <SettingsIcon />
          </span>
          <span className="nav-label">Settings</span>
        </NavLink>

        <div className="sidebar-profile">
          <div className="profile-avatar">AT</div>
          <div className="profile-info">
            <h3>Acme Tech</h3>
            <p>Pro Plan</p>
          </div>
        </div>

        {/* VRAI BOUTON LOG OUT CONNECTÉ AU BACKEND */}
        <button 
          type="button" 
          className="nav-item btn-logout" 
          onClick={handleLogout}
        >
          <span className="nav-icon">🚪</span>
          <span className="nav-label">Log out</span>
        </button>

      </div>
    </aside>
  );
}