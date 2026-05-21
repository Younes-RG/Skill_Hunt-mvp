import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../services/api'; 
import { useTheme } from '../../ThemeContext'; 
import Topbar from '../../Topbar';

export default function TestDetail() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { C } = useTheme(); 

  // Données par défaut (Maquette)
  const [testDetails, setTestDetails] = useState({
    id: testId || 1,
    job_name: "Senior Frontend Developer",
    company_name: "TechCorp Inc.",
    test_duration_min: 120,
    experience_level: "Senior",
    description: "Build a task management application with a React frontend and Node.js backend. The app must support full CRUD operations, JWT-based authentication, and real-time updates via WebSockets.",
    skills: [{ name: "React" }, { name: "TypeScript" }, { name: "CSS" }, { name: "Node.js" }, { name: "System Design" }, { name: "Next.js" }],
    xp: "+500 XP"
  });

  const [skills, setSkills] = useState(["React", "TypeScript", "CSS", "Node.js", "System Design", "Next.js"]);
  const [flagInput, setFlagInput] = useState('');
  
  // Compteur initialisé à 2 heures (120 minutes * 60 secondes)
  const [timeLeft, setTimeLeft] = useState(120 * 60);

  // useEffect pour récupérer les données du test
  useEffect(() => {
    const fetchTestData = async () => {
      if (!testId) return;
      try {
        const response = await api.get('/candidates/saved-tests/', { timeout: 2500 });
        let remoteTests = [];
        if (response.data) {
          if (Array.isArray(response.data)) remoteTests = response.data;
          else if (Array.isArray(response.data.data)) remoteTests = response.data.data;
        }
        const currentTest = remoteTests.find(t => String(t.id) === String(testId));
        if (currentTest) {
          setTestDetails(currentTest);
          
          // Si le test distant a une durée spécifique, on met à jour le compteur
          if (currentTest.test_duration_min) {
            setTimeLeft(currentTest.test_duration_min * 60);
          }

          const mappedSkills = (currentTest.skills || []).map(s => {
            if (!s) return '';
            return typeof s === 'string' ? s : (s.name || '');
          }).filter(Boolean);
          setSkills(mappedSkills);
        }
      } catch (err) {
        console.warn("Le serveur n'a pas répondu à temps, conservation des données locales.", err);
      }
    };
    fetchTestData();
  }, [testId]);

  // useEffect pour gérer le compte à rebours actif
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    // Nettoyage de l'intervalle si le composant est démonté
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Fonction pour formater les secondes restantes en HH:MM:SS
  const formatTime = (seconds) => {
    if (seconds <= 0) return "00:00:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return [
      hrs.toString().padStart(2, '0'),
      mins.toString().padStart(2, '0'),
      secs.toString().padStart(2, '0')
    ].join(':');
  };

  // On garde les variables master de ton thème qui s'adaptent bien
  const backgroundColor = C?.bgDeep || '#060814'; 
  const cardColor = C?.bgCard || '#0b0f19'; 
  const borderColor = C?.border || '#1e293b';
  const textColor = C?.textPrimary || '#ffffff'; 
  const textSecondary = C?.textSecond || '#64748b'; 

  // Style des inputs hérité et transparent (Zéro-bug de couleur)
  const inputStyle = {
    width: "100%",
    background: "rgba(0, 0, 0, 0.03)", 
    border: `1px solid ${borderColor}`,
    padding: "10px",
    borderRadius: "6px",
    color: "inherit", 
    fontSize: "13px",
    outline: "none",
    boxSizing: "border-box"
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", height: "100vh", overflowY: "auto", background: backgroundColor, color: textColor, fontFamily: 'sans-serif' }}>
      <Topbar title={testDetails?.job_name || "Test Details"} />

      <div style={{ padding: "24px", maxWidth: "1100px", margin: "0 auto", width: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>
        
        {/* TITRE PRINCIPAL */}
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "4px" }}>{testDetails?.job_name}</h1>
          <p style={{ fontSize: "12px", color: textSecondary }}>Read the full brief below, open the challenge platform, then submit your flag when done.</p>
        </div>

        {/* EN-TÊTE DU CHALLENGE & COMPTE À REBOURS INTEGRÉ */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: cardColor, border: `1px solid ${borderColor}`, borderRadius: "12px", padding: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "8px", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "16px", color: "#fff" }}>TC</div>
            <div>
              <h2 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "4px" }}>Full Stack Development Challenge</h2>
              <div style={{ display: "flex", gap: "12px", fontSize: "12px", color: textSecondary }}>
                <span>🏢 {testDetails?.company_name || "TechCorp Inc."}</span>
                <span>⏱️ {testDetails?.test_duration_min || 120} min</span>
                <span style={{ color: "#f59e0b" }}>⭐ {testDetails?.xp || "+500 XP"}</span>
                <span style={{ background: "#ef4444", color: "#fff", padding: "1px 6px", borderRadius: "4px", fontSize: "10px", fontWeight: "700" }}>
                  {typeof testDetails?.experience_level === 'string' ? testDetails.experience_level.toUpperCase() : "SENIOR"}
                </span>
              </div>
            </div>
          </div>
          <div style={{ background: backgroundColor, border: `1px solid ${borderColor}`, padding: "10px 18px", borderRadius: "8px", textAlign: "right" }}>
            {/* ICI LE COMPTEUR AUTOMATIQUE ET DYNAMIQUE */}
            <div style={{ fontSize: "20px", fontWeight: "700", fontFamily: "monospace", color: timeLeft < 600 ? "#ef4444" : "#f87171" }}>
              {formatTime(timeLeft)}
            </div>
            <div style={{ fontSize: "10px", color: textSecondary, textTransform: "uppercase" }}>Time Remaining</div>
          </div>
        </div>

        {/* STEP 01: JOB INFORMATION */}
        <div style={{ background: cardColor, border: `1px solid ${borderColor}`, borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <span style={{ fontSize: "10px", color: "#2563eb", fontWeight: "700", textTransform: "uppercase" }}>Step 01</span>
            <h3 style={{ fontSize: "14px", fontWeight: "600" }}>Job Information</h3>
            <p style={{ fontSize: "11px", color: textSecondary }}>This assessment is for the role described below. Read carefully before starting the challenge.</p>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Job Title</label>
              <input type="text" readOnly value={testDetails?.job_name || "Senior Frontend Engineer"} style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Department</label>
              <input type="text" readOnly value="Engineering" style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Experience Level</label>
              <input type="text" readOnly value={testDetails?.experience_level || "Senior"} style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Employment Type</label>
              <input type="text" readOnly value="Full-time" style={inputStyle} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Job Description</label>
            <div style={{ ...inputStyle, lineHeight: "1.5" }}>
              We are looking for a seasoned Senior Frontend Engineer to join TechCorp's product team. You will build scalable, performant React applications that serve millions of users. The ideal candidate is deeply familiar with component architecture, state management, and the full modern JavaScript ecosystem.
            </div>
          </div>
        </div>

        {/* STEP 02: SKILLS BEING EVALUATED */}
        <div style={{ background: cardColor, border: `1px solid ${borderColor}`, borderRadius: "12px", padding: "20px" }}>
          <span style={{ fontSize: "10px", color: "#2563eb", fontWeight: "700", textTransform: "uppercase" }}>Step 02</span>
          <h3 style={{ fontSize: "14px", fontWeight: "600", marginBottom: "2px" }}>Skills Being Evaluated</h3>
          <p style={{ fontSize: "11px", color: textSecondary, marginBottom: "14px" }}>Your performance on the highlighted competencies will be scored and reported to TechCorp.</p>
          
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {skills.map((skill, idx) => (
              <span key={idx} style={{ background: "rgba(37, 99, 235, 0.1)", color: "#2563eb", border: "1px solid rgba(37, 99, 235, 0.25)", padding: "6px 14px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* STEP 03: CHALLENGE DESIGN */}
        <div style={{ background: cardColor, border: `1px solid ${borderColor}`, borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <span style={{ fontSize: "10px", color: "#2563eb", fontWeight: "700", textTransform: "uppercase" }}>Step 03</span>
            <h3 style={{ fontSize: "14px", fontWeight: "600" }}>Challenge Design</h3>
            <p style={{ fontSize: "11px", color: textSecondary }}>Read the challenge description and scoring criteria carefully before opening the external platform.</p>
          </div>

          <div>
            <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Challenge Description</label>
            <div style={{ ...inputStyle, lineHeight: "1.6" }}>
              {testDetails?.description}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Challenge Type</label>
              <input type="text" readOnly value="Coding Challenge" style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Difficulty</label>
              <div style={{ ...inputStyle, display: "flex", alignItems: "center" }}>
                <span style={{ background: "rgba(239,68,68,0.15)", color: "#ef4444", padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontWeight: "700" }}>
                  {testDetails?.experience_level || "Senior"}
                </span>
              </div>
            </div>
          </div>

          <div>
            <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Scoring Criteria</label>
            <input type="text" readOnly value="Code quality & structure 30%  ·  Performance & optimization 30%  ·  UX & design fidelity 20%  ·  Documentation & tests 20%" style={{ ...inputStyle, color: textSecondary, fontSize: "12px" }} />
          </div>
        </div>

        {/* STEP 04: TIME & ACCESS */}
        <div style={{ background: cardColor, border: `1px solid ${borderColor}`, borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <span style={{ fontSize: "10px", color: "#2563eb", fontWeight: "700", textTransform: "uppercase" }}>Step 04</span>
            <h3 style={{ fontSize: "14px", fontWeight: "600" }}>Time & Access</h3>
            <p style={{ fontSize: "11px", color: textSecondary }}>Challenge window and access details. Click "Open Challenge" to begin on the external platform.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Time Limit</label>
              <input type="text" readOnly value="2 hours" style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Max Candidates</label>
              <input type="text" readOnly value="500" style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Opens</label>
              <input type="text" readOnly value="2026-05-21" style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: "11px", color: textSecondary, display: "block", marginBottom: "6px" }}>Closes</label>
              <input type="text" readOnly value="2026-06-30" style={inputStyle} />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: backgroundColor, border: `1px solid ${borderColor}`, padding: "12px", borderRadius: "8px", marginTop: "8px" }}>
            <span style={{ fontSize: "13px", color: "#2563eb", fontFamily: "monospace", wordBreak: 'break-all' }}>platform.io/challenge/techcorp-senior-frontend-2026</span>
            <button style={{ background: "#2563eb", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>Open Challenge</button>
          </div>
        </div>

        {/* SUBMIT YOUR FLAG */}
        <div style={{ background: cardColor, border: `1px solid ${borderColor}`, borderRadius: "12px", padding: "20px" }}>
          <h3 style={{ fontSize: "14px", fontWeight: "600", marginBottom: "4px", display: "flex", alignItems: "center", gap: "8px" }}>💬 Submit Your Flag</h3>
          <p style={{ fontSize: "11px", color: textSecondary, marginBottom: "16px" }}>After completing the challenge on the external platform, enter the Flag it provides to record your result.</p>
          
          <div style={{ display: "flex", gap: "12px" }}>
            <input 
              type="text" 
              placeholder="FLAG{your_challenge_flag_here}" 
              value={flagInput}
              onChange={(e) => setFlagInput(e.target.value)}
              style={{ ...inputStyle, background: "transparent" }} 
            />
            <button style={{ background: "#059669", color: "#fff", border: "none", padding: "0 24px", borderRadius: "6px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>✓ Submit Flag</button>
          </div>
          <span style={{ fontSize: "11px", color: textSecondary, display: "block", marginTop: "8px" }}>
            Flags are case-sensitive. Expected format: <strong style={{ color: "#2563eb" }}>FLAG{'{ ... }'}</strong>
          </span>
        </div>

      </div>
    </div>
  );
}