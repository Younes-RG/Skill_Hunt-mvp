import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCompanyTests } from "../../../services/api"; // Ajuste le chemin d'import selon ton arborescence
import "./Dashboard.css";
import { ReactComponent as ApplicantsIcon } from "../../../assets/user.svg";
import { ReactComponent as JobIcon } from "../../../assets/calender.svg";
import { ReactComponent as CheckIcon } from "../../../assets/check.svg";
import { ReactComponent as StarIcon } from "../../../assets/star.svg";

const initialStaticTests = [
  { id: "s1", job_title: "Senior Frontend Developer", skills: ["React", "TypeScript", "CSS"], participants: 248, avg_score: 74.2, active: true, status_label: "Open" },
  { id: "s2", job_title: "Backend Systems Engineer", skills: ["Node.js", "PostgreSQL", "Docker"], participants: 183, avg_score: 69.8, active: true, status_label: "Open" },
  { id: "s3", job_title: "Data Analysis Challenge", skills: ["Python", "SQL", "Pandas"], participants: 127, avg_score: 78.4, active: true, status_label: "Open" },
  { id: "s4", job_title: "Cloud Architecture", skills: ["AWS", "Kubernetes"], participants: 94, avg_score: 71.1, active: false, isDraft: true, status_label: "Draft" },
  { id: "s5", job_title: "UX Design Sprint", skills: ["Figma", "Research"], participants: 211, avg_score: 80.6, active: false, status_label: "Closed" },
  { id: "s6", job_title: "ML Engineering", skills: ["Python", "TensorFlow"], participants: 76, avg_score: 66.3, active: true, status_label: "Open" }
];

// Re-reverse lookup map to turn skill IDs back into readable names if the API returns raw numeric IDs
const skillIdToNameMap = {
  1: 'React', 2: 'Node.js', 3: 'TypeScript', 4: 'Python', 5: 'System Design',
  6: 'SQL', 7: 'AWS', 8: 'Docker', 9: 'GraphQL', 10: 'Vue.js',
  11: 'TailwindCSS', 12: 'Kubernetes', 13: 'Rust', 14: 'Go', 15: 'Figma',
  16: 'D3.js', 17: 'Next.js', 18: 'Redis', 19: 'CI/CD', 20: 'TensorFlow'
};

function Dashboard() {
  const navigate = useNavigate();
  const [apiTests, setApiTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCompanyTests()
      .then((payload) => {
        // Checking variations of API configurations safely
        if (payload && payload.status && Array.isArray(payload.data)) {
          setApiTests(payload.data);
        } else if (payload && Array.isArray(payload)) {
          setApiTests(payload); // Fallback for raw arrays
        }
      })
      .catch((err) => console.error("Error fetching recent tests via Axios:", err))
      .finally(() => setLoading(false));
  }, []);

  const mappedApiTests = apiTests.map((test) => {
    // 1. Resolve Job Title fields from multiple possible payload keys
    let resolvedTitle = "Engineering Assessment";
    if (test.job_title) {
      resolvedTitle = test.job_title;
    } else if (test.job_description && test.job_description.length < 50) {
      resolvedTitle = test.job_description;
    } else if (test.department) {
      // Capitalize department name smoothly
      const dept = test.department.toLowerCase();
      resolvedTitle = `${dept.charAt(0).toUpperCase() + dept.slice(1)} Assessment`;
    }

    // 2. Resolve skill data shapes (Objects, raw strings, or numeric database IDs)
    let resolvedSkills = ["General Skills"];
    if (Array.isArray(test.skills) && test.skills.length > 0) {
      resolvedSkills = test.skills.map(s => typeof s === 'object' ? s.name : s);
    } else if (Array.isArray(test.skill_ids) && test.skill_ids.length > 0) {
      resolvedSkills = test.skill_ids.map(id => skillIdToNameMap[id] || `Skill #${id}`);
    }

    return {
      id: test.id || Math.random().toString(),
      job_title: resolvedTitle,
      skills: resolvedSkills,
      participants: test.participants_count || test.participants || 0,
      avg_score: test.average_score ? parseFloat(test.average_score).toFixed(1) : "0.0",
      active: test.active ?? true,
      status_label: test.active ? "Open" : "Draft"
    };
  });

  // Displays newly created database entries at the top of the table list
  const allTests = [...mappedApiTests, ...initialStaticTests];

  return (
    <div className="all">
      <div className="overview-container">
        <div className="overview">
          <h2>Overview</h2>
          <p>
            Hiring pipeline at glance
            <span className="status-dot"></span>
            <span className="status-text">Live</span>
          </p>
        </div>
        <div className="stats-container">
          <div className="stat-card">
            <div className="icon-box bleu">
              <ApplicantsIcon className="icon-user" />
            </div>
            <p className="label">Total Applicants</p>
            <p className="number">2,847</p>
            <p className="up">🠕 18% vs last month</p>
          </div>
          <div className="stat-card">
            <div className="icon-box green">
              <JobIcon className="icon-calender" />
            </div>
            <p className="label">Active Job Offers</p>
            <p className="number">{12 + mappedApiTests.length}</p> {/* Dynamic addition */}
            <p className="up">🠕 {3 + mappedApiTests.length} new this week</p>
          </div>
          <div className="stat-card">
            <div className="icon-box purple">
              <CheckIcon className="sah" />
            </div>
            <p className="label">Completed Test</p>
            <p className="number">1,423</p>
            <p className="up">🠕 241 this week</p>
          </div>
          <div className="stat-card">
            <div className="icon-box star">
              <StarIcon className="star-icon" />
            </div>
            <p className="label">Top Candidate Score</p>
            <p className="number">98.4</p>
            <p className="label">out of 100 pts</p>
          </div>
        </div>
      </div>

      <div className="charts-part">
        <div className="chart-card large">
          <div className="chart-above">
            <div>
              <h3>Test Completion Trend</h3>
              <p>Daily completions — last 30 days</p>
            </div>
            <div className="key">
              <span className="key-item">
                <span className="dot mavi"></span>Tests
              </span>
              <span className="key-item">
                <span className="dot vers"></span>Hires
              </span>
            </div>
          </div>
        </div>
        <div className="chart-card small">
          <div className="chart-above">
            <div>
              <h3>Score Distribution</h3>
              <p>All candidates</p>
            </div>
          </div>
        </div>
      </div>

      <div className="candidates-part">
        <div className="candidates-header">
          <div>
            <h3>Top Candidates</h3>
            <p>Highest scoring — scroll to explore</p>
          </div>
          <button className="view-all">View all</button>
        </div>
        <div className="candidates">
          <div className="candidates-card">
            <div className="candidates-profile L">LS</div>
            <h4>Lamia Sayed</h4>
            <p className="skill">Backend Systems</p>
            <p className="score">99.5</p>
            <p className="score-label">SCORE</p>
            <span className="match">87% match</span>
            <button className="candidates-profile-btn">View Profile</button>
          </div>
          <div className="candidates-card">
            <div className="candidates-profile E">EP</div>
            <h4>Elana Petrov</h4>
            <p className="skill">ML Engineering</p>
            <p className="score">96.2</p>
            <p className="score-label">SCORE</p>
            <span className="match">91% match</span>
            <button className="candidates-profile-btn">View Profile</button>
          </div>
          <div className="candidates-card">
            <div className="candidates-profile C">CV</div>
            <h4>Carlos Vega</h4>
            <p className="skill">Cloud Architecture</p>
            <p className="score">90.3</p>
            <p className="score-label">SCORE</p>
            <span className="match">94% match</span>
            <button className="candidates-profile-btn">View Profile</button>
          </div>
          <div className="candidates-card">
            <div className="candidates-profile S">SK</div>
            <h4>Sara Kader</h4>
            <p className="skill">UX design</p>
            <p className="score">90.2</p>
            <p className="score-label">SCORE</p>
            <span className="match">80% match</span>
            <button className="candidates-profile-btn">View Profile</button>
          </div>
        </div>
      </div>

      <div className="recent-tests-part">
        <div className="tests-header">
          <div>
            <h3>Recent Job Tests</h3>
            <p>Active skill challenges</p>
          </div>
          <button className="new-test" onClick={() => navigate("/createtest")}>
            + New Test
          </button>
        </div>
        <div className="tests">
          <div className="titles">
            <span>JOB TITLE</span>
            <span>SKILLS</span>
            <span>PARTICIPANTS</span>
            <span>AVG SCORE</span>
            <span>STATUS</span>
          </div>

          {loading ? (
            <div className="row" style={{ justifyContent: "center", color: "var(--muted)", padding: "20px 0" }}>
              <span>Loading tests from pipeline...</span>
            </div>
          ) : allTests.length === 0 ? (
            <div className="row" style={{ justifyContent: "center", color: "var(--muted)", padding: "20px 0" }}>
              <span>No tests found. Click "+ New Test" to get started!</span>
            </div>
          ) : (
            allTests.map((test) => (
              <div className="row" key={test.id}>
                <span>{test.job_title}</span>
                <div className="test-skills">
                  {test.skills.slice(0, 3).map((skill, index) => (
                    <span key={index} className={`tag${(index % 3) + 1}`}>
                      {skill}
                    </span>
                  ))}
                </div>
                <span>{test.participants}</span>
                <span>{test.avg_score}</span>
                <span
                  className={`status ${
                    test.status_label.toLowerCase() === "open"
                      ? "open"
                      : test.status_label.toLowerCase() === "draft"
                      ? "draft"
                      : "closed"
                  }`}
                >
                  ● {test.status_label}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;