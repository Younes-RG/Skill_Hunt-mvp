import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import candidateService from '../../../services/candidateApi'; // Importation de ton service propre
import Topbar from '../../Topbar';
import { useTheme } from '../../ThemeContext';
import useResponsive from '../ResponsiveHook';
import { useOutletContext } from 'react-router-dom';

// ── Animations ───────────────────
const containerVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

export default function TestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { C } = useTheme();
  const { isMobile } = useResponsive();
  const { onMenuClick } = useOutletContext();

  // ── États pour les données du test ──
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // ── États pour la soumission du Flag (1ère API) ──
  const [hasStarted, setHasStarted] = useState(false);
  const [flagInput, setFlagInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

 useEffect(() => {
  const fetchTestDetails = async () => {
    try {
      setLoading(true);
      
      // 1. On récupère la liste complète des tests disponibles
      // (Ajuste le nom si ta méthode dans candidateService s'appelle getTests ou getAllTests)
      const allTests = await candidateService.getTests?.() || [];
      
      // 2. On cherche le test par son ID unique
      let currentTest = allTests.find(t => String(t.id) === String(id));

      // 3. Si pas trouvé, on regarde par sécurité dans les sauvegardés (fallback)
      if (!currentTest) {
        const savedData = await candidateService.getSavedTests() || [];
        currentTest = savedData.find(t => String(t.id) === String(id) || String(t.test_id) === String(id));
      }
      
      if (currentTest) {
        setTest(currentTest);
      } else {
        // Si vraiment l'ID n'existe nulle part, on génère un affichage propre
        setTest({
          job_name: "Cybersecurity Assessment",
          company_name: "Production Environment",
          test_duration_min: 60,
          experience_level: "Advanced",
          description: "Mission-critical infrastructure simulation. Analyze network logs, find the flag and secure the parameters."
        });
      }
    } catch (err) {
      console.error("Error fetching test details:", err);
    } finally {
      setLoading(false);
    }
  };
  
  fetchTestDetails();
}, [id]);

  // ── Soumission du Flag via ton API dédiée ──
  const handleSubmitFlag = async (e) => {
    e.preventDefault();
    if (!flagInput.trim()) return;

    try {
      setSubmitting(true);
      setFeedback({ type: '', message: '' });

      // APPEL DE TA PREMIÈRE API (avec les arguments id et string du flag)
      await candidateService.submitTest(id, flagInput.trim());

      setFeedback({
        type: 'success',
        message: '🚀 Flag submitted successfully! Your score has been calculated and updated.'
      });
      
      // Redirection automatique vers l'historique après 2 secondes
      setTimeout(() => navigate('/dashboard/results'), 2000);

    } catch (err) {
      console.error("Submission error:", err);
      setFeedback({
        type: 'error',
        message: err.response?.data?.message || '❌ Invalid flag format or incorrect value. Check again!'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bgDeep, color: C.textSecond, height: "100vh" }}>
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>⏳</motion.div>
        <span style={{ marginLeft: 10 }}>Loading secure environment parameters...</span>
      </div>
    );
  }

  return (
    <div style={{ height: "100vh", flex: 1, display: "flex", flexDirection: "column", background: C.bgDeep, overflowY: "auto" }}>
      <Topbar title="Challenge Mode" onMenuClick={onMenuClick}/>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ padding: isMobile ? "20px 16px" : "34px 38px", maxWidth: 800, margin: "0 auto", width: "100%", paddingBottom: 60 }}
      >
        {/* Breadcrumb / Retour */}
        <button 
          onClick={() => navigate(-1)} 
          style={{ background: "none", border: "none", color: C.accentBright, fontSize: 13, cursor: "pointer", fontWeight: 600, marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}
        >
          ← Back to Dashboard
        </button>

        {/* Card des détails du test */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24, marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 700, color: C.textPrimary, marginBottom: 4 }}>{test?.job_name}</h1>
              <p style={{ fontSize: 14, color: C.textSecond }}>{test?.company_name}</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6, background: C.accentDim, color: C.accentBright, border: `1px solid rgba(167,139,250,0.2)` }}>
                ⏱ {test?.test_duration_min} MIN
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6, background: "rgba(124, 58, 237, 0.1)", color: "#7c3aed", border: "1px solid rgba(124, 58, 237, 0.2)" }}>
                {test?.experience_level?.toUpperCase()}
              </span>
            </div>
          </div>

          <hr style={{ border: "none", borderTop: `1px solid ${C.border}`, margin: "16px 0" }} />

          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, marginBottom: 8 }}>Challenge Description</h3>
          <p style={{ fontSize: 13.5, color: C.textSecond, lineHeight: "1.6", marginBottom: 20 }}>
            {test?.description || "No description provided for this test. Use your engineering skills to solve the requirements mentioned in the module parameters."}
          </p>
        </div>

        {/* Card d'action interactive (Lancement & Formulaire API) */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, marginBottom: 8 }}>Mission Instructions</h2>
          <p style={{ color: C.textSecond, fontSize: 13, lineHeight: "1.6", marginBottom: 24 }}>
            Once you launch the sandbox environment, analyze the assets carefully. When you capture the verification secret, submit it using the formal flag layout: <code style={{ fontFamily: "'Space Mono', monospace", color: C.accentBright, background: "rgba(255,255,255,0.03)", padding: "2px 6px", borderRadius: 4, border: `1px solid ${C.border}` }}>SH{"{secret_flag_value}"}</code>.
          </p>

          {!hasStarted ? (
            /* Étape 1 : Bouton d'activation de session */
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setHasStarted(true)}
              style={{
                background: C.gradMain, color: "#fff", border: "none", padding: "14px 28px",
                borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer", width: isMobile ? "100%" : "auto"
              }}
            >
              🎯 Start Challenge & View Target
            </motion.button>
          ) : (
            /* Étape 2 : Formulaire d'envoi vers ton API POST */
            <form onSubmit={handleSubmitFlag} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: C.textSecond, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Enter Captured Flag
              </label>
              
              <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 10 }}>
                <input
                  type="text"
                  placeholder="SH{your_extracted_flag_here}"
                  value={flagInput}
                  onChange={(e) => setFlagInput(e.target.value)}
                  disabled={submitting}
                  autoFocus
                  style={{
                    flex: 1, background: C.bgDeep, border: `1px solid ${C.border}`,
                    color: C.textPrimary, padding: "12px 16px", borderRadius: 8,
                    fontFamily: "'Space Mono', monospace", fontSize: 14, outline: "none",
                    transition: "border-color 0.2s"
                  }}
                  onFocus={e => e.target.style.borderColor = C.accent}
                  onBlur={e => e.target.style.borderColor = C.border}
                />
                <motion.button
                  type="submit"
                  disabled={submitting || !flagInput.trim()}
                  whileHover={{ scale: flagInput.trim() ? 1.02 : 1 }}
                  whileTap={{ scale: flagInput.trim() ? 0.98 : 1 }}
                  style={{
                    background: submitting ? C.border : (!flagInput.trim() ? "rgba(255,255,255,0.05)" : C.accent), 
                    color: !flagInput.trim() ? C.textMuted : "#fff", border: "none",
                    padding: "0 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, 
                    cursor: flagInput.trim() && !submitting ? "pointer" : "not-allowed",
                    height: isMobile ? 46 : "auto"
                  }}
                >
                  {submitting ? "Verifying Flag..." : "Submit Flag"}
                </motion.button>
              </div>

              {/* Toast / Notification de feedback API */}
              {feedback.message && (
                <motion.div 
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    padding: "12px 14px", borderRadius: 6, fontSize: 13, fontWeight: 500, marginTop: 6,
                    background: feedback.type === 'success' ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
                    color: feedback.type === 'success' ? C.green : C.red,
                    border: `1px solid ${feedback.type === 'success' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`
                  }}
                >
                  {feedback.message}
                </motion.div>
              )}
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}