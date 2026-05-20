import React from 'react';
import Topbar from '../../Topbar';
import { SearchIcon } from '../theme';
import { useTheme } from '../../ThemeContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const JOBS_DATA = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    company: "TechCorp Inc.",
    location: "Remote",
    salary: "$120k–160k",
    tags: ["React", "Node.js", "AWS"],
    match: 92,
    initials: "TE",
    color: "#3b82f6"
  },
  {
    id: 2,
    title: "Frontend Engineer",
    company: "Startup.io",
    location: "Hybrid - Algiers",
    salary: "$100k–140k",
    tags: ["React", "TypeScript", "Next.js"],
    match: 88,
    initials: "ST",
    color: "#8b5cf6"
  },
  {
    id: 3,
    title: "React Developer",
    company: "DataSystems GmbH",
    location: "Remote",
    salary: "$90k–120k",
    tags: ["React", "GraphQL", "Redux"],
    match: 84,
    initials: "DA",
    color: "#06b6d4"
  },
  {
    id: 4,
    title: "Full Stack Engineer",
    company: "CloudBase",
    location: "Remote",
    salary: "$100k–130k",
    tags: ["Node.js", "PostgreSQL", "Docker"],
    match: 81,
    initials: "CL",
    color: "#3b82f6"
  },
  {
    id: 5,
    title: "Senior Frontend Developer",
    company: "NexaTech",
    location: "On-site - Dubai",
    salary: "$130k–160k",
    tags: ["Vue.js", "TypeScript", "CSS"],
    match: 79,
    initials: "NE",
    color: "#8b5cf6"
  },
  {
    id: 6,
    title: "Backend Engineer",
    company: "Finova Labs",
    location: "Remote",
    salary: "$110k–140k",
    tags: ["Node.js", "Kafka", "Redis"],
    match: 76,
    initials: "FI",
    color: "#10b981"
  }
];

const FilterButton = ({ label, active }) => {
  const { C } = useTheme();
  return (
    <button style={{
      padding: "8px 16px",
      borderRadius: 8,
      background: active ? C.accentDim : C.bgCard,
      border: `1px solid ${active ? C.accent : C.border}`,
      color: active ? C.textPrimary : C.textSecond,
      fontSize: 13,
      cursor: "pointer",
      transition: "all 0.2s"
    }}>
      {label}
    </button>
  );
};

const JobCard = ({ job }) => {
  const { C, isDark } = useTheme();
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/dashboard/test/${job.id}`)} // CORRECTION ICI : job.id au lieu de sub.id
      style={{
        background: isDark ? "rgba(93, 126, 160, 0.23)" : "rgba(221, 205, 248, 0.36)",
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        padding: "20px 24px",
        display: "flex",
        alignItems: "center",
        gap: 20,
        marginBottom: 16,
        transition: "transform 0.2s, border-color 0.2s",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = C.accent;
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = C.border;
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Company Logo Initials */}
      <div style={{
        width: 54, height: 54, borderRadius: 12,
        background: job.color,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, fontWeight: 700, color: "#fff",
        boxShadow: `0 8px 16px -4px ${job.color}44`
      }}>
        {job.initials}
      </div>

      {/* Job Info */}
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: 0, fontSize: 16, color: C.textPrimary }}>{job.title}</h3>
        <div style={{ fontSize: 13, color: C.textSecond, marginTop: 4 }}>
          {job.company} · {job.location} · {job.salary}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          {job.tags.map(tag => (
            <span key={tag} style={{
              fontSize: 11, padding: "4px 10px", borderRadius: 6,
              background: "rgba(185, 222, 244, 0.22)", color: C.accent,
              border: `1px solid rgba(139, 92, 246, 0.2)`
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right Side Info */}
      <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{
          fontSize: 12, fontWeight: 600, color: C.green,
          background: "rgba(52, 211, 153, 0.1)", padding: "4px 10px", borderRadius: 20,
          display: "inline-block", alignSelf: "flex-end", border: "1px solid rgba(52, 211, 153, 0.2)"
        }}>
          {job.match}% match
        </div>

        <motion.button
          whileHover={{
            backgroundColor: "rgba(194, 180, 236, 0.41)",
            borderColor: C.accent,
            scale: 1.02
          }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => {
            e.stopPropagation(); // Empêche de déclencher le onClick de la div parente
            navigate(`/dashboard/test/${job.id}`);
          }}
          style={{
            background: "rgba(194, 180, 236, 0.33)",
            border: `1px solid ${C.border}`,
            color: C.textPrimary,
            padding: "8px 16px",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            transition: "color 0.2s"
          }}
        >
          Apply Now
        </motion.button>
      </div>
    </div>
  );
};

export default function Jobs() {
  const { C } = useTheme();

  return (
    <div style={{ height: "100vh", flex: 1, display: "flex", flexDirection: "column", background: C.bgDeep }}>
      <Topbar title="Job Opportunities" />

      <div style={{ flex: 1, overflowY: "auto", padding: "40px 60px" }}>
        {/* Header Section */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: C.textPrimary, margin: "0 0 8px 0" }}>Job Opportunities</h1>
          <p style={{ fontSize: 15, color: C.textSecond, margin: 0 }}>
            Positions matched to your verified skill scores — no CV required
          </p>
        </div>

        {/* Filter Bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div style={{ position: "relative", flex: 1, maxWidth: 300, marginRight: "42px" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
              <SearchIcon color="gray" />
            </span>
            <input
              type="text"
              placeholder="Company or role..."
              style={{
                width: "100%", background: C.bgCard,
                border: `1px solid ${C.border}`, borderRadius: 8,
                color: C.textSecond, fontSize: 13,
                padding: "10px 14px 10px 36px", fontFamily: "inherit", outline: "none",
                marginBottom: "0"
              }}
            />
          </div>

          <FilterButton label="All Locations" />
          <FilterButton label="All Types" />
          <FilterButton label="Sort: Best Match" />
        </div>

        {/* Job List */}
        <div style={{ maxWidth: 1000 }}>
          {JOBS_DATA.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
}