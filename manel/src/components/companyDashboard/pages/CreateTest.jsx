import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCompanyTest } from '../../../services/api'; // Ajuste le chemin d'import selon ton arborescence
import './CreateTest.css';

const allSkills = ['React', 'Node.js', 'TypeScript', 'Python', 'System Design', 'SQL', 'AWS', 'Docker', 'GraphQL', 'Vue.js', 'TailwindCSS', 'Kubernetes', 'Rust', 'Go', 'Figma', 'D3.js', 'Next.js', 'Redis', 'CI/CD', 'TensorFlow'];

// Dictionnaire de mapping pour transformer les chaînes de texte en IDs requis par l'API
const skillMap = {
  'React': 1, 'Node.js': 2, 'TypeScript': 3, 'Python': 4, 'System Design': 5,
  'SQL': 6, 'AWS': 7, 'Docker': 8, 'GraphQL': 9, 'Vue.js': 10,
  'TailwindCSS': 11, 'Kubernetes': 12, 'Rust': 13, 'Go': 14, 'Figma': 15,
  'D3.js': 16, 'Next.js': 17, 'Redis': 18, 'CI/CD': 19, 'TensorFlow': 20
};

// Énumérations requises par le backend
const experienceEnum = { 'Junior': 'ENTRY', 'Mid': 'MID', 'Senior': 'SENIOR', 'Lead': 'LEAD' };
const departmentEnum = { 'Engineering': 'ENGINEERING', 'Design': 'DESIGN', 'Marketing': 'MARKETING', 'Sales': 'SALES', 'Finance': 'FINANCE', 'HR': 'HR' };
const employmentEnum = { 'Full-time': 'FULL_TIME', 'Part-time': 'PART_TIME', 'Contract': 'CONTRACT' };
const challengeEnum = { 'Coding Challenge': 'CODING', 'System Design': 'SYSTEM_DESIGN', 'Case Study': 'CASE_STUDY', 'Portfolio Review': 'PORTFOLIO_REVIEW' };
const difficultyEnum = { 'Easy': 'EASY', 'Intermediate': 'MEDIUM', 'Hard': 'HARD', 'Expert': 'EXPERT' };

export default function CreateTest() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    jobTitle: '',
    department: 'Engineering',
    experienceLevel: 'Junior',
    employmentType: 'Full-time',
    jobDescription: '',
    challengeDescription: '',
    challengeType: 'Coding Challenge',
    difficulty: 'Intermediate',
    scoringCriteria: '',
    timeLimit: '2 hours',
  });

  const [selectedSkills, setSelectedSkills] = useState(['React', 'Node.js', 'TypeScript', 'Python', 'System Design']);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleSkill = (s) =>
    setSelectedSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const parseDuration = (timeString) => {
    if (timeString && timeString.includes('hour')) {
      return parseInt(timeString, 10) * 60;
    }
    return 60;
  };

  // Modified execution to accept raw action triggers safely
  const handleFormSubmit = async (e, isActive) => {
    if (e) e.preventDefault();

    if (!formData.challengeDescription) {
      setError('Please fill in the Challenge Description (*) field.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setLoading(true);
    setError(null);

    const mappedSkillIds = selectedSkills.map(skill => skillMap[skill] || 1);

    const payload = {
      job: 1, // Attendu par ton API (ID numérique d'un Job existant)
      description: formData.challengeDescription,
      test_link: "https://skillhunter.io/test/live-link",
      experience_level: experienceEnum[formData.experienceLevel] || 'MID',
      department: departmentEnum[formData.department] || 'ENGINEERING',
      employment_type: employmentEnum[formData.employmentType] || 'FULL_TIME',
      challenge_type: challengeEnum[formData.challengeType] || 'CODING',
      difficulty: difficultyEnum[formData.difficulty] || 'MEDIUM',
      test_duration_min: parseDuration(formData.timeLimit),
      skill_ids: mappedSkillIds,
      active: isActive,
      job_description: formData.jobDescription || undefined,
      scoring_criteria: formData.scoringCriteria || undefined
    };

    try {
      const data = await createCompanyTest(payload);

      if (data && data.status === false) {
        throw new Error(data.error || 'Failed to create the test.');
      }

      navigate('/dashboard');
    } catch (err) {
      const serverMessage = err.response?.data?.error || err.message;
      setError(serverMessage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page createtest">
      <div className="page-header">
        <div>
          <h1 className="page-title">Create Skill Test</h1>
          <p className="page-sub">Design a challenge-based assessment to surface talent beyond the CV</p>
        </div>
      </div>

      {error && (
        <div className="error-message" style={{ background: 'rgba(239,83,80,0.1)', color: '#ef5350', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid rgba(239,83,80,0.3)' }}>
          {error}
        </div>
      )}

      {/* Changed container wrapper from a generic div to a native structural HTML form component */}
      <form className="create-form" onSubmit={(e) => handleFormSubmit(e, true)}>
        {/* Step 1 */}
        <div className="form-step">
          <div className="step-header">
            <span className="step-num">STEP 01</span>
            <div className="step-title">Job Information</div>
            <div className="step-sub">Basic details about the role you're assessing for</div>
          </div>
          <div className="form-grid two">
            <div className="form-group">
              <label>Job Title *</label>
              <input 
                name="jobTitle"
                className="ahay" 
                type="text" 
                placeholder="e.g. Senior Frontend Engineer" 
                value={formData.jobTitle}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select name="department" className="ahay" value={formData.department} onChange={handleChange}>
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Finance">Finance</option>
                <option value="HR">HR</option>
              </select>
            </div>
            <div className="form-group">
              <label>Experience Level</label>
              <select name="experienceLevel" className="ahay" value={formData.experienceLevel} onChange={handleChange}>
                <option value="Junior">Junior</option>
                <option value="Mid">Mid</option>
                <option value="Senior">Senior</option>
                <option value="Lead">Lead</option>
              </select>
            </div>
            <div className="form-group">
              <label>Employment Type</label>
              <select name="employmentType" className="ahay" value={formData.employmentType} onChange={handleChange}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Job Description</label>
            <textarea 
              name="jobDescription"
              rows={4} 
              placeholder="Describe the role and what makes this position unique..." 
              value={formData.jobDescription}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Step 2 */}
        <div className="form-step">
          <div className="step-header">
            <span className="step-num">STEP 02</span>
            <div className="step-title">Skills to Evaluate</div>
            <div className="step-sub">Select competencies candidates will be assessed on</div>
          </div>
          <div className="skills-picker">
            {allSkills.map(s => (
              <button
                key={s}
                type="button"
                className={`skill-toggle${selectedSkills.includes(s) ? ' selected' : ''}`}
                onClick={() => toggleSkill(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3 */}
        <div className="form-step">
          <div className="step-header">
            <span className="step-num">STEP 03</span>
            <div className="step-title">Challenge Design</div>
            <div className="step-sub">Define the tasks and problems candidates will solve</div>
          </div>
          <div className="form-group">
            <label>Challenge Description *</label>
            <textarea 
              name="challengeDescription"
              rows={5} 
              placeholder="Describe the coding challenge, design brief, or problem statement..." 
              value={formData.challengeDescription}
              onChange={handleChange}
            />
          </div>
          <div className="form-grid two">
            <div className="form-group">
              <label>Challenge Type</label>
              <select name="challengeType" className="ahay" value={formData.challengeType} onChange={handleChange}>
                <option value="Coding Challenge">Coding Challenge</option>
                <option value="System Design">System Design</option>
                <option value="Case Study">Case Study</option>
                <option value="Portfolio Review">Portfolio Review</option>
              </select>
            </div>
            <div className="form-group">
              <label>Difficulty</label>
              <select name="difficulty" className="ahay" value={formData.difficulty} onChange={handleChange}>
                <option value="Easy">Easy</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Hard">Hard</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Scoring Criteria</label>
            <textarea 
              name="scoringCriteria"
              rows={3} 
              placeholder="e.g. code quality 30%, performance 30%, UX 20%, docs 20%..." 
              value={formData.scoringCriteria}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Step 4 */}
        <div className="form-step">
          <div className="step-header">
            <span className="step-num">STEP 04</span>
            <div className="step-title">Time & Access</div>
            <div className="step-sub">Configure duration windows and candidate limits</div>
          </div>
          <div className="form-grid two">
            <div className="form-group">
              <label>Time Limit</label>
              <select name="timeLimit" className="ahay" value={formData.timeLimit} onChange={handleChange}>
                <option value="1 hour">1 hour</option>
                <option value="2 hours">2 hours</option>
                <option value="3 hours">3 hours</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="form-actions">
          <button 
            type="button" 
            className="btn-outline" 
            disabled={loading} 
            onClick={(e) => handleFormSubmit(e, false)}
          >
            Save Draft
          </button>
          <button 
            type="submit" 
            className="btn-primary" 
            disabled={loading}
          >
            {loading ? 'Publishing...' : 'Publish Test'}
          </button>
        </div>
      </form>
    </div>
  );
}