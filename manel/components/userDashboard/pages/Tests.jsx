import React, { useState } from 'react';
import Topbar from '../../Topbar';
import { SearchIcon, ClockIcon, EditIcon, DbIcon, ApiIcon, ShieldIcon, CodeIcon, LayersIcon } from '../theme';
import { useTheme } from '../../ThemeContext';

const COMPANY_TESTS = [
  {
    id: 1,
    company: "TechCorp Inc.",
    title: "Full Stack Development Challenge",
    description: "Build a task app with a React frontend and Node.js backend. Must support CRUD, auth, and real-time updates.",
    tags: ["React", "Node.js", "MongoDB"],
    time: "90 min",
    xp: "+500 XP",
    diff: "Hard",
    icon: <CodeIcon />,
    color: "#3B82F6"
  },
  {
    id: 2,
    company: "DataSystems Ltd.",
    title: "Database Optimization Task",
    description: "Analyze a slow SQL query and optimize it using indexing and query planning techniques to reduce execution time.",
    tags: ["PostgreSQL", "Performance", "SQL"],
    time: "60 min",
    xp: "+320 XP",
    diff: "Medium",
    icon: <DbIcon />,
    color: "#A855F7"
  },
  {
    id: 3,
    company: "CloudScale",
    title: "Cloud Architecture Design",
    description: "Design a scalable architecture for a web platform handling 1M+ daily requests using AWS services.",
    tags: ["AWS", "Docker", "Architecture"],
    time: "75 min",
    xp: "+450 XP",
    diff: "Hard",
    icon: <LayersIcon />,
    color: "#60A5FA"
  },
  {
    id: 4,
    company: "Finova Labs",
    title: "API Integration Challenge",
    description: "Build and document a public REST API returning structured JSON data with authentication and rate limiting.",
    tags: ["REST API", "JavaScript", "JSON"],
    time: "45 min",
    xp: "+280 XP",
    diff: "Medium",
    icon: <ApiIcon />,
    color: "#3B82F6"
  },
  {
    id: 5,
    company: "SecureOps",
    title: "Cybersecurity Vulnerability Challenge",
    description: "Identify XSS and SQL injection vulnerabilities in a login system and implement fixes using proper session handling.",
    tags: ["Security", "Authentication", "Node"],
    time: "80 min",
    xp: "+520 XP",
    diff: "Hard",
    icon: <ShieldIcon />,
    color: "#A855F7"
  },
  {
    id: 6,
    company: "PlayForge Studios",
    title: "Game Logic Development Challenge",
    description: "Implement the core game logic for a small browser game such as Snake or Tic-Tac-Toe.",
    tags: ["JavaScript", "Logic", "Canvas"],
    time: "60 min",
    xp: "+280 XP",
    diff: "Medium",
    icon: <CodeIcon />,
    color: "#60A5FA"
  }
];

const PLATFORM_TESTS = [
  {
    id: 7,
    title: "Authentication Implementation Challenge",
    description: "Implement a secure authentication system using JWT tokens. Build register, login, and protected resource endpoints.",
    tags: ["Security", "Authentication", "JWT"],
    time: "50 min",
    xp: "+240 XP",
    diff: "Medium",
    icon: <ShieldIcon />,
  },
  {
    id: 8,
    title: "Git Workflow Challenge",
    description: "Demonstrate proper git branching strategies, commit conventions, and maintaining a clean commit history.",
    tags: ["Git", "Version Control"],
    time: "30 min",
    xp: "+120 XP",
    diff: "Easy",
    icon: <LayersIcon />,
  },
  {
    id: 9,
    title: "Database Query Challenge",
    description: "Write complex SQL queries to extract useful information from a database: joins, groupings, and complex filters.",
    tags: ["PostgreSQL", "Queries", "SQL"],
    time: "45 min",
    xp: "+200 XP",
    diff: "Medium",
    icon: <DbIcon />,
  },
  {
    id: 10,
    title: "Backend API Development",
    description: "Build a REST API with endpoints for managing resources, including full validation, error handling, and basic auth.",
    tags: ["Node.js", "REST API", "Backend"],
    time: "70 min",
    xp: "+380 XP",
    diff: "Hard",
    icon: <ApiIcon />,
  },
  {
    id: 11,
    title: "Frontend UI Challenge",
    description: "Recreate a modern landing page using HTML and CSS. The result must be responsive and adapts across desktop and mobile screens.",
    tags: ["Responsive", "HTML", "CSS"],
    time: "40 min",
    xp: "+220 XP",
    diff: "Medium",
    icon: <CodeIcon />,
  },
  {
    id: 12,
    title: "System Design Fundamentals Challenge",
    description: "Design the architecture for a scalable web application, including data structures, caching plans, and infrastructure.",
    tags: ["Architecture", "Scalability", "Design"],
    time: "80 min",
    xp: "+450 XP",
    diff: "Hard",
    icon: <LayersIcon />,
  }
];

function DiffBadge({ diff }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 4,
      background: diff === "Hard" ? "rgba(239,68,68,0.1)" : diff === "Easy" ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)", 
      color: diff === "Hard" ? "#ef4444" : diff === "Easy" ? "#10b981" : "#f59e0b",
      border: `1px solid ${diff === "Hard" ? "rgba(239,68,68,0.2)" : diff === "Easy" ? "rgba(16,185,129,0.2)" : "rgba(245,158,11,0.2)"}`,
      fontFamily: "'Space Mono', monospace"
    }}>{diff}</span>
  );
}

function TestCard({ test }) {
  const { C } = useTheme();
  return (
    <div style={{
      background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12,
      padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14,
      position: "relative", transition: "all 0.2s ease", cursor: "pointer",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = C.accent;
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = `0 10px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(124, 58, 237, 0.1)`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = C.border;
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, background: test.color || C.accentDim,
            display: "flex", alignItems: "center", justifyContent: "center", color: test.color ? "#fff" : C.accent
          }}>
            {test.icon}
          </div>
          {test.company && <span style={{ fontSize: 11, color: C.textSecond, fontWeight: 500 }}>{test.company}</span>}
        </div>
        <DiffBadge diff={test.diff} />
      </div>

      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 8, lineHeight: 1.4 }}>{test.title}</h3>
        <p style={{ fontSize: 11.5, color: C.textSecond, lineHeight: 1.6, marginBottom: 12 }}>{test.description}</p>
        
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {test.tags.map(t => (
            <span key={t} style={{
              fontSize: 9.5, fontWeight: 500, padding: "2px 8px", borderRadius: 4,
              background: "rgba(59,130,246,0.1)", color: "#93c5fd", border: "1px solid rgba(59,130,246,0.2)"
            }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: C.textSecond }}>
            <ClockIcon color="currentColor" /> <span>{test.time}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: C.accentBright, fontWeight: 600 }}>
            <span>{test.xp}</span>
          </div>
        </div>
        <button style={{
          padding: "6px 16px", borderRadius: 6, border: "none",
          background: C.accentDim, color: C.accentBright, fontSize: 11, fontWeight: 600,
          cursor: "pointer", transition: "0.18s"
        }}
          onMouseEnter={e => { e.currentTarget.style.background = C.gradMain; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={e => { e.currentTarget.style.background = C.accentDim; e.currentTarget.style.color = C.accentBright; }}
        >
          Start Test
        </button>
      </div>
    </div>
  );
}

export default function Tests() {
  const { C } = useTheme();
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filterFn = (t) => {
    const matchesFilter = filter === "All" || t.diff === filter;
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (t.company && t.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          t.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  };

  const filteredCompanyTests = COMPANY_TESTS.filter(filterFn);
  const filteredPlatformTests = PLATFORM_TESTS.filter(filterFn);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", height: "100vh", overflowY: "auto", background: C.bgDeep }}>
      <Topbar  title="Tests & Challenges"/>
      
      <div style={{ padding: "34px 38px", display: "flex", flexDirection: "column", gap: 36 }}>
        
        {/* Header & Filter */}
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: C.textPrimary, marginBottom: 8, letterSpacing: "-0.5px" }}>Tests & Challenges</h1>
          <p style={{ fontSize: 13.5, color: C.textSecond, marginBottom: 32, maxWidth: 600 }}>Complete assessments to earn XP, level up, and get noticed by recruiters.</p>
          
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 10 }}>
            <div style={{ 
              flex: 1, minWidth: 280, maxWidth: 450, position: "relative",
              background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}`, borderRadius: 10,
              padding: "0 14px", display: "flex", alignItems: "center", gap: 12, height: 44,
              transition: "border-color 0.2s",
            }}
              onFocusCapture={e => e.currentTarget.style.borderColor = C.accent}
              onBlurCapture={e => e.currentTarget.style.borderColor = C.border}
            >
              <SearchIcon />
              <input 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tests by title or skill..." 
                style={{ 
                  background: "none", border: "none", height: "100%", width: "100%", 
                  fontSize: 13.5, color: C.textPrimary, outline: "none" 
                }} 
              />
              <span style={{ 
                fontSize: 10, color: C.textMuted, border: `1px solid ${C.border}`, 
                padding: "2px 6px", borderRadius: 5, fontFamily: "'Space Mono', monospace",
                background: "rgba(255,255,255,0.03)"
              }}>Kk</span>
            </div>
            
            <div style={{ display: "flex", gap: 8, background: "rgba(255,255,255,0.02)", padding: 4, borderRadius: 10, border: `1px solid ${C.border}` }}>
              {["All", "Easy", "Medium", "Hard"].map(f => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    padding: "7px 18px", borderRadius: 7, border: "none",
                    background: filter === f ? C.accentDim : "none",
                    color: filter === f ? C.accent : C.textSecond,
                    fontSize: 12.5, fontWeight: 600, cursor: "pointer", transition: "all 0.2s"
                  }}
                  onMouseEnter={e => { if (filter !== f) e.currentTarget.style.color = C.textPrimary; }}
                  onMouseLeave={e => { if (filter !== f) e.currentTarget.style.color = C.textSecond; }}
                >{f}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Company Tests Section */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
            <div style={{ 
              width: 38, height: 38, borderRadius: 10, background: "rgba(59,130,246,0.1)", 
              display: "flex", alignItems: "center", justifyContent: "center", color: "#3b82f6",
              border: "1px solid rgba(59,130,246,0.15)"
            }}>
              <EditIcon />
            </div>
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 2 }}>Company Tests</h2>
              <p style={{ fontSize: 11.5, color: C.textSecond }}>Tests attached to job offers from companies</p>
            </div>
          </div>
          
          {filteredCompanyTests.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
              {filteredCompanyTests.map(test => (
                <TestCard key={test.id} test={test} />
              ))}
            </div>
          ) : (
            <div style={{ padding: "40px 0", textAlign: "center", color: C.textMuted, fontSize: 14 }}>No company tests match your search.</div>
          )}
        </div>

        {/* Platform Tests Section */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
            <div style={{ 
              width: 38, height: 38, borderRadius: 10, background: "rgba(167,139,250,0.1)", 
              display: "flex", alignItems: "center", justifyContent: "center", color: C.accent,
              border: "1px solid rgba(167,139,250,0.15)"
            }}>
              <ShieldIcon />
            </div>
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 2 }}>Platform Tests</h2>
              <p style={{ fontSize: 11.5, color: C.textSecond }}>Tests created by SkillHunt to assess your skills</p>
            </div>
          </div>
          
          {filteredPlatformTests.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
              {filteredPlatformTests.map(test => (
                <TestCard key={test.id} test={test} />
              ))}
            </div>
          ) : (
            <div style={{ padding: "40px 0", textAlign: "center", color: C.textMuted, fontSize: 14 }}>No platform tests match your search.</div>
          )}
        </div>

      </div>
    </div>
  );
}
