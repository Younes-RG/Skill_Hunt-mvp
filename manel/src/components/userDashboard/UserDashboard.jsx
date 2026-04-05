<<<<<<< HEAD
import React from 'react';
import { 
  LayoutDashboard, Search, Bell, Sun, 
  Trophy, MessageSquare, User, List, 
  Briefcase, ChevronRight 
} from 'lucide-react';
import './UserDashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-wrapper">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon"></div>
          <span>SkillHunt</span>
        </div>

        <div className="nav-section">
          <span className="nav-label">Overview</span>
          <div className="nav-item active"><LayoutDashboard size={18} /> Dashboard</div>
          <div className="nav-item"><List size={18} /> Tests & Challenges <span style={{marginLeft:'auto', fontSize:'0.7rem', background:'#4f46e5', padding:'2px 6px', borderRadius:'10px'}}>8</span></div>
          <div className="nav-item"><Trophy size={18} /> My Results</div>
          <div className="nav-item"><Briefcase size={18} /> Job Opportunities</div>
        </div>

        <div className="nav-section">
          <span className="nav-label">Progress</span>
          <div className="nav-item"><Trophy size={18} /> Leaderboard</div>
          <div className="nav-item"><MessageSquare size={18} /> Messages <span style={{marginLeft:'auto', fontSize:'0.7rem', background:'#4f46e5', padding:'2px 6px', borderRadius:'10px'}}>3</span></div>
        </div>

        <div className="nav-section" style={{marginTop: 'auto'}}>
          <div className="nav-item"><User size={18} /> Profile</div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <header className="top-bar">
          <div>
            <h2 style={{fontSize: '1.5rem', marginBottom: '4px'}}>Welcome back, Ahmed</h2>
            <p style={{color: '#94a3b8', fontSize: '0.85rem'}}>You're on a 4-day streak • 3 new opportunities matched</p>
          </div>
          
          <div style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
            <div className="search-container">
              <Search size={16} color="#94a3b8" />
              <input type="text" placeholder="Search tests, jobs..." />
            </div>
            <Bell size={20} color="#94a3b8" />
            <Sun size={20} color="#94a3b8" />
            <div style={{width: '35px', height: '35px', borderRadius: '50%', background: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem'}}>AJ</div>
          </div>
        </header>

        {/* PROFILE CARD */}
        <section className="user-profile-card">
          <div className="avatar-large">AJ</div>
          <div style={{flex: 1}}>
            <h2 style={{fontSize: '1.8rem'}}>Ahmed Jawad</h2>
            <p style={{color: '#94a3b8'}}>Full Stack Developer • Bejaia, Algeria</p>
            <div className="tags">
              <span className="tag">React</span>
              <span className="tag">Node.js</span>
              <span className="tag">TypeScript</span>
              <span className="tag">PostgreSQL</span>
            </div>
            
            <div style={{marginTop: '20px'}}>
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.8rem'}}>
                <span style={{color: '#94a3b8'}}>Experience Points</span>
                <span>8,450 / 10,000 XP</span>
              </div>
              <div className="xp-bar-container">
                <div className="xp-bar-fill" style={{width: '84%'}}></div>
              </div>
            </div>
          </div>
          <div style={{textAlign: 'right'}}>
            <p style={{color: '#94a3b8', fontSize: '0.7rem', textTransform: 'uppercase'}}>Level</p>
            <h2 style={{fontSize: '2.5rem', lineHeight: '1'}}>12</h2>
            <p style={{color: '#818cf8', fontSize: '0.8rem'}}>Elite Developer</p>
          </div>
        </section>

        {/* STATS GRID */}
        <section className="stats-grid">
          <div className="stat-box">
            <h3>47</h3>
            <p>Tests Completed</p>
          </div>
          <div className="stat-box">
            <h3>89%</h3>
            <p>Average Score</p>
          </div>
          <div className="stat-box">
            <h3>23</h3>
            <p>Achievements</p>
          </div>
          <div className="stat-box">
            <h3>#42</h3>
            <p>Global Rank</p>
          </div>
        </section>

        {/* RECOMMENDED SECTION */}
        <section>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem'}}>
            <h3>Recommended Tests</h3>
            <span style={{color: '#818cf8', cursor: 'pointer', fontSize: '0.9rem'}}>View all</span>
          </div>
          <div style={{background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--border-color)'}}>
            <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
              <div style={{padding: '10px', background: 'rgba(99,102,241,0.1)', borderRadius: '8px'}}><Briefcase color="#818cf8"/></div>
              <div>
                <h4 style={{margin: 0}}>Full Stack Development Challenge</h4>
                <p style={{margin: 0, fontSize: '0.8rem', color: '#94a3b8'}}>TechCorp Inc. • 90 min • +500 XP</p>
              </div>
            </div>
            <span style={{background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '4px 10px', borderRadius: '6px', fontSize: '0.7rem'}}>Hard</span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
=======
import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar";
import { useTheme } from "../ThemeContext";

export default function SkillHuntDashboard() {
  const { C } = useTheme();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bgBase, fontFamily: "'DM Sans', 'Inter', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <Sidebar />
      <main style={{ marginLeft: 220, flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Outlet />
      </main>
    </div>
  );
}
>>>>>>> 840495d0b628d0d18826d603cd95663eafb75a1e
