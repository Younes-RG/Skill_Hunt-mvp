import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateTest.css';
import api from '../../../services/api';

const allSkills = ['React', 'Node.js', 'TypeScript', 'Python', 'System Design', 'SQL', 'AWS', 'Docker', 'GraphQL', 'Vue.js', 'TailwindCSS', 'Kubernetes', 'Rust', 'Go', 'Figma', 'D3.js', 'Next.js', 'Redis', 'CI/CD', 'TensorFlow'];

export default function CreateTest() {
  const navigate = useNavigate();
  const [selectedSkills, setSelectedSkills] = useState(['React', 'Node.js', 'TypeScript', 'Python', 'System Design']);
  const [copied, setCopied] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    department: 'Engineering',
    experience_level: 'Junior',
    employment_type: 'Full-time',
    description: '',
    challenge_description: '',
    challenge_type: 'Coding Challenge',
    difficulty: 'Intermediate',
    scoring_criteria: '',
    time_limit: '2 hours', // We will parse this to minutes automatically
    max_candidates: '',
    opens: '',
    closes: '',
    external_link: ''
  });

  const handleChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const toggleSkill = (s) =>
    setSelectedSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const handleCopy = () => {
    navigator.clipboard.writeText(formData.external_link || 'https://platform.skillhunt.io/test/...');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper function to translate frontend values to pure backend integer types
  const formatPayload = (statusType = 'Open') => {
    // We are stripping away any arrays, dates, or complex strings 
    // to test the absolute bare-minimum schema requirement.
    return {
      title: formData.title || "Test Position",
      description: formData.description || "Test description text",
      challenge_description: formData.challenge_description || "Test challenge instructions go here.",
      status: statusType
    };
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!formData.title) {
      alert("Please provide a Job Title.");
      return;
    }
    if (!formData.challenge_description) {
      alert("Please provide a Challenge Description.");
      return;
    }
    
    try {
      const payload = formatPayload('Open');
      const response = await api.post('company/test/create/', payload);
      alert("Test published successfully!");
      console.log("Success metrics:", response.data);
      navigate('/company/test-posts'); // Redirect back to show your new live test!
    } catch (err) {
      console.error("Network packet rejection payload context:", err.response?.data || err);
      const errorMsg = err.response?.data ? JSON.stringify(err.response.data) : err.message;
      alert("Failed to publish test. Field mismatch description:\n" + errorMsg);
    }
  };

  const handleSaveDraft = async (e) => {
    e.preventDefault();
    try {
      const payload = formatPayload('Draft');
      await api.post('company/test/create/', payload);
      alert("Draft saved successfully!");
      navigate('/company/test-posts');
    } catch (err) {
      console.error("Save draft error logs:", err.response?.data || err);
      const errorMsg = err.response?.data ? JSON.stringify(err.response.data) : err.message;
      alert("Failed to save draft: " + errorMsg);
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

      <div className="create-form">
        <div className="form-card">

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
                  className="ahay"
                  type="text"
                  placeholder="e.g. Senior Frontend Engineer"
                  value={formData.title}
                  onChange={e => handleChange('title', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Department</label>
                <input
                  className="ahay"
                  type="text"
                  value={formData.department}
                  onChange={e => handleChange('department', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Experience Level</label>
                <select
                  className="ahay"
                  value={formData.experience_level}
                  onChange={e => handleChange('experience_level', e.target.value)}
                >
                  <option>Junior</option>
                  <option>Mid</option>
                  <option>Senior</option>
                  <option>Lead</option>
                </select>
              </div>
              <div className="form-group">
                <label>Employment Type</label>
                <select
                  className="ahay"
                  value={formData.employment_type}
                  onChange={e => handleChange('employment_type', e.target.value)}
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Job Description</label>
              <textarea
                rows={4}
                placeholder="Describe the role and what makes this position unique..."
                value={formData.description}
                onChange={e => handleChange('description', e.target.value)}
              />
            </div>
          </div>

          <div className="step-divider" />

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

          <div className="step-divider" />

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
                rows={5}
                placeholder="Describe the coding challenge, design brief, or problem statement..."
                value={formData.challenge_description}
                onChange={e => handleChange('challenge_description', e.target.value)}
              />
            </div>
            <div className="form-grid two">
              <div className="form-group">
                <label>Challenge Type</label>
                <select
                  className="ahay"
                  value={formData.challenge_type}
                  onChange={e => handleChange('challenge_type', e.target.value)}
                >
                  <option>Coding Challenge</option>
                  <option>System Design</option>
                  <option>Case Study</option>
                  <option>Portfolio Review</option>
                </select>
              </div>
              <div className="form-group">
                <label>Difficulty</label>
                <select
                  className="ahay"
                  value={formData.difficulty}
                  onChange={e => handleChange('difficulty', e.target.value)}
                >
                  <option>Easy</option>
                  <option>Intermediate</option>
                  <option>Hard</option>
                  <option>Expert</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Scoring Criteria</label>
              <textarea
                rows={3}
                placeholder="e.g. code quality 30%, performance 30%, UX 20%, docs 20%..."
                value={formData.scoring_criteria}
                onChange={e => handleChange('scoring_criteria', e.target.value)}
              />
            </div>
          </div>

          <div className="step-divider" />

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
                <select
                  className="ahay"
                  value={formData.time_limit}
                  onChange={e => handleChange('time_limit', e.target.value)}
                >
                  <option>1 hour</option>
                  <option>2 hours</option>
                  <option>3 hours</option>
                  <option>Unlimited</option>
                </select>
              </div>
              <div className="form-group">
                <label>Max Candidates</label>
                <input
                  className="ahay"
                  type="number"
                  placeholder="Unlimited if blank"
                  value={formData.max_candidates}
                  onChange={e => handleChange('max_candidates', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Opens</label>
                <input
                  className="ahay"
                  type="date"
                  value={formData.opens}
                  onChange={e => handleChange('opens', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Closes</label>
                <input
                  className="ahay"
                  type="date"
                  value={formData.closes}
                  onChange={e => handleChange('closes', e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="step-divider" />

          {/* Step 5 — Test Link */}
          <div className="form-step">
            <div className="step-header">
              <div className="test-link-icon">🔗</div>
              <div className="step-title">Test Link</div>
              <div className="step-sub">
                Paste the URL of the external platform or challenge where candidates will complete this test.
                This link will be shared with invited candidates.
              </div>
            </div>
            <div className="link-row">
              <input
                className="ahay link-input"
                type="text"
                placeholder="https://platform.skillhunt.io/challenge/..."
                value={formData.external_link}
                onChange={e => handleChange('external_link', e.target.value)}
              />
              <button type="button" className="btn-copy" onClick={handleCopy}>
                {copied ? '✓ Copied' : '⧉ Copy Link'}
              </button>
            </div>
            <p className="link-hint">✦ Supported: HackerRank, CoderByte, Notion, Forms, and any public URL.</p>
          </div>

        </div>

        <div className="form-actions">
          <button type="button" className="btn-outline" onClick={handleSaveDraft}>Save Draft</button>
          <button type="button" className="btn-primary" onClick={handlePublish}>Publish Test</button>
        </div>
      </div>
    </div>
  );
}