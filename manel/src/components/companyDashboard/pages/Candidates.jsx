import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './Candidates.css';
import api from '../../../services/api';

const statusColor = { Reviewed: 'blue', New: 'purple', Hired: 'green', Rejected: 'red', Shortlisted: 'yellow' };

export default function Candidates() {
  const { testId } = useParams();
  const currentTestId = testId || '1';

  const [candidatesList, setCandidatesList] = useState([
    { id: 1, initials: 'LS', name: 'Lamia Sayed', role: 'Senior Frontend Dev', score: 99.2, skills: ['React', 'TypeScript'], rank: 1, appliedFor: 'Senior Frontend Developer', status: 'Reviewed', color: '#4A90D9' },
    { id: 2, initials: 'AJ', name: 'Ahmed Jawad', role: 'Frontend Engineer', score: 98.8, skills: ['React', 'Next.js'], rank: 2, appliedFor: 'Senior Frontend Developer', status: 'New', color: '#6B52E0' },
    { id: 3, initials: 'SK', name: 'Sara Kader', role: 'UI Developer', score: 97.2, skills: ['Vue.js', 'TailwindCSS'], rank: 3, appliedFor: 'Senior Frontend Developer', status: 'Hired', color: '#4A90D9' },
    { id: 4, initials: 'KM', name: 'Kofi Mensah', role: 'Frontend Developer', score: 96.3, skills: ['TypeScript', 'GraphQL'], rank: 4, appliedFor: 'Senior Frontend Developer', status: 'Rejected', color: '#6B52E0' },
    { id: 5, initials: 'FO', name: 'Fairouz Oweza', role: 'React Developer', score: 95.1, skills: ['React', 'CSS'], rank: 5, appliedFor: 'Senior Frontend Developer', status: 'Reviewed', color: '#6B52E0' },
    { id: 6, initials: 'SA', name: 'Sofia Amrawi', role: 'Frontend Engineer', score: 86.9, skills: ['Next.js', 'TailwindCSS'], rank: 6, appliedFor: 'Senior Frontend Developer', status: 'New', color: '#7B6EF6' },
    { id: 7, initials: 'CV', name: 'Celia Vaya', role: 'UI/UX Engineer', score: 81.4, skills: ['TypeScript', 'Vue.js'], rank: 7, appliedFor: 'Senior Frontend Developer', status: 'Rejected', color: '#6B52E0' },
    { id: 8, initials: 'LF', name: 'Luca Ferrakh', role: 'Frontend Developer', score: 80.4, skills: ['React', 'GraphQL'], rank: 8, appliedFor: 'Senior Frontend Developer', status: 'New', color: '#7B6EF6' },
    { id: 9, initials: 'NO', name: 'Nela Okfado', role: 'Vue.js Developer', score: 79.1, skills: ['CSS', 'TailwindCSS'], rank: 9, appliedFor: 'Senior Frontend Developer', status: 'Shortlisted', color: '#7B6EF6' },
    { id: 10, initials: 'AD', name: 'Amara Dima', role: 'Frontend Engineer', score: 76.6, skills: ['Vue.js', 'Next.js'], rank: 10, appliedFor: 'Senior Frontend Developer', status: 'Reviewed', color: '#30B8C8' },
    { id: 11, initials: 'ML', name: 'Mei Lin', role: 'React Developer', score: 72.8, skills: ['TypeScript', 'React'], rank: 11, appliedFor: 'Senior Frontend Developer', status: 'New', color: '#3ECF7A' },
    { id: 12, initials: 'HK', name: 'Hana Kobayashi', role: 'Frontend Developer', score: 72.2, skills: ['Vue.js', 'GraphQL'], rank: 12, appliedFor: 'Senior Frontend Developer', status: 'Rejected', color: '#4A90D9' },
    { id: 13, initials: 'JL', name: 'Jordan Lee', role: 'UI Developer', score: 71.7, skills: ['TypeScript', 'CSS'], rank: 13, appliedFor: 'Senior Frontend Developer', status: 'Shortlisted', color: '#4A90D9' },
    { id: 14, initials: 'DR', name: 'Diego Reyes', role: 'Frontend Engineer', score: 71.6, skills: ['React', 'TailwindCSS'], rank: 14, appliedFor: 'Senior Frontend Developer', status: 'Shortlisted', color: '#6B52E0' },
    { id: 15, initials: 'EP', name: 'Elena Petrov', role: 'Next.js Developer', score: 71.4, skills: ['Next.js', 'GraphQL'], rank: 15, appliedFor: 'Senior Frontend Developer', status: 'Hired', color: '#3ECF7A' },
    { id: 16, initials: 'YA', name: 'Yusuf Al-Rashid', role: 'Frontend Developer', score: 63.4, skills: ['React', 'TypeScript'], rank: 16, appliedFor: 'Senior Frontend Developer', status: 'Hired', color: '#6B52E0' },
  ]);

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        const res = await api.get(`company/test/${currentTestId}/submissions/`);
        const data = res.data?.data || res.data;
        if (data && Array.isArray(data)) {
          setCandidatesList(data.map((item, index) => ({
            id: item.id || item.submission_id || item.submissionId || index + 1,
            initials: item.initials || `${item.name?.[0] || ''}${item.name?.split(' ')[1]?.[0] || ''}`.toUpperCase(),
            name: item.name || `${item.first_name || ''} ${item.last_name || ''}`.trim() || 'Candidate',
            role: item.role || item.applied_for || 'Frontend Developer',
            score: item.score || 0,
            skills: item.skills || [],
            rank: item.rank || index + 1,
            appliedFor: item.appliedFor || item.applied_for || 'Senior Frontend Developer',
            status: item.status || 'New',
            color: item.color || ['#4A90D9', '#6B52E0', '#7B6EF6', '#30B8C8', '#3ECF7A'][index % 5]
          })));
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching submissions:", err);
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [currentTestId]);

  const handleStatusChange = async (submissionId, newStatus) => {
    setCandidatesList(prev => prev.map(c => c.id === submissionId ? { ...c, status: newStatus } : c));
    try {
      await api.put(`company/submission/${submissionId}/status/`, { status: newStatus });
      console.log(`Successfully updated submission ${submissionId} status to ${newStatus}`);
    } catch (err) {
      console.error(`Failed to update status for submission ${submissionId}:`, err);
      alert(`Failed to update status on the server: ` + (err.response?.data?.message || err.message));
    }
  };

  const filtered = candidatesList.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.role.toLowerCase().includes(search.toLowerCase()) ||
    c.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="page candidates" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div>Loading submissions data...</div>
      </div>
    );
  }

  return (
    <div className="page candidates">
      <div className="page-header">
        <div>
          <h1 className="page-title">Candidates</h1>
          <p className="page-sub">All applicants who have completed skill assessments</p>
        </div>
      </div>

      <div className='haha'>
        <div className="candidates-filters">
          <div className="search-input">
            <span>🔍</span>
            <input
              placeholder="Name or skill..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          {['Frontend Dev', '90–100', 'All Status', 'Score ↓'].map(f => (
            <button key={f} className="filter-btn">{f}</button>
          ))}
        </div>

        <div className="card">
          <table className="data-table">
            <thead>
              <tr>
                <th>CANDIDATE</th>
                <th>SCORE</th>
                <th>SKILLS</th>
                <th>RANK</th>
                <th>APPLIED FOR</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id || i}>
                  <td>
                    <div className="cand-row">
                      <div className="cand-avatar-sm" style={{ background: c.color }}>{c.initials}</div>
                      <div>
                        <div style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: 12.5 }}>{c.name}</div>
                        <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{c.role}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.score}</td>
                  <td>
                    <div className="skill-tags">
                      {c.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>#{c.rank}</td>
                  <td>{c.appliedFor}</td>
                  <td>
                    <select
                      className={`status-badge ${statusColor[c.status] || ''}`}
                      value={c.status}
                      onChange={(e) => handleStatusChange(c.id, e.target.value)}
                      style={{
                        border: '1px solid currentColor',
                        outline: 'none',
                        cursor: 'pointer',
                        background: 'transparent',
                        fontFamily: 'inherit',
                        fontWeight: 600,
                        borderRadius: '5px',
                        padding: '3px 10px',
                        color: 'inherit'
                      }}
                    >
                      <option value="New" style={{ background: '#1e2535', color: '#c084fc' }}>New</option>
                      <option value="Reviewed" style={{ background: '#1e2535', color: '#60a5fa' }}>Reviewed</option>
                      <option value="Shortlisted" style={{ background: '#1e2535', color: '#fbbf24' }}>Shortlisted</option>
                      <option value="Hired" style={{ background: '#1e2535', color: '#4ade80' }}>Hired</option>
                      <option value="Rejected" style={{ background: '#1e2535', color: '#f87171' }}>Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}