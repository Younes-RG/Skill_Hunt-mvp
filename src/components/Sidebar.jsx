import React from "react";
import "./Sidebar.css";

import {ReactComponent as SettingsIcon} from "../assets/settings.svg";
import {ReactComponent as MessageIcon} from "../assets/message.svg";
import {ReactComponent as StarIcon} from "../assets/star.svg";
import {ReactComponent as CandidateIcon} from "../assets/candidates.svg";
import {ReactComponent as AddIcon} from "../assets/add.svg";
import {ReactComponent as TestsIcon} from "../assets/tests.svg";
import {ReactComponent as DashboardIcon} from "../assets/dashboard.svg";

const navItems = [
  { section: "MAIN", items: [
    { id: "dashboard", label: "Dashboard", icon: <DashboardIcon /> },
    { id: "testposts", label: "Test Posts", icon: <TestsIcon />, badge: 12 },
    { id: "createtest", label: "Create Test", icon: <AddIcon /> },
    { id: "candidates", label: "Candidates", icon: <CandidateIcon />, badge: 248 },
    { id: "rankings", label: "Rankings", icon: <StarIcon /> },
  ]},
  { section: "INSIGHTS", items: [
    { id: "messages", label: "Messages", icon: <MessageIcon />, badge: 5 },
  ]},
];

export default function Sidebar({ active, setActive }) {
  return (
    <aside className="sidebar">

      {/* LOGO */}
      <div className="sidebar-logo">
        <div className="logo-icon"></div>
        <h2>Skill<span>Hunt</span></h2>
      </div>

      {/* NAV */}
      <nav className="sidebar-nav">
        {navItems.map(({ section, items }) => (
          <div key={section} className="nav-section">

            <p className="nav-section-label">{section}</p>

            {items.map(item => (
              <button
                key={item.id}
                className={`nav-item ${active === item.id ? "active" : ""}`}
                onClick={() => setActive(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>

                {item.badge && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </button>
            ))}

          </div>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">

        <button
          className={`nav-item ${active === "settings" ? "active" : ""}`}
          onClick={() => setActive("settings")}
        >
          <span className="nav-icon">
            <SettingsIcon />
          </span>
          <span className="nav-label">Settings</span>
        </button>

        <div className="sidebar-profile">
          <div className="profile-avatar">AT</div>
          <div className="profile-info">
            <h3>Acme Tech</h3>
            <p>Pro Plan</p>
          </div>
        </div>

      </div>
    </aside>
  );
}