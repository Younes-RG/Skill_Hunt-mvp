import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api'; // Corrected path to go back 3 levels
import './TestPosts.css';
import { ReactComponent as CalenderIcon } from "../../../assets/calender.svg";
import { ReactComponent as UserIcon } from "../../../assets/user.svg";
import { ReactComponent as CheckIcon } from "../../../assets/check.svg";
import { ReactComponent as StarIcon } from "../../../assets/star.svg";
import { ReactComponent as StatIcon } from "../../../assets/analysis.svg";
import { ReactComponent as DesignIcon } from "../../../assets/layout.svg";
import { ReactComponent as MlIcon } from "../../../assets/layers.svg";
import { ReactComponent as IosIcon } from "../../../assets/cell-phone.svg";
import { ReactComponent as ClockIcon } from "../../../assets/clock.svg";
import { ReactComponent as ReactIcon } from "../../../assets/physics.svg";
import { ReactComponent as BackIcon } from "../../../assets/backend.svg";
import { ReactComponent as CloudIcon } from "../../../assets/cloud.svg";
import { ReactComponent as ShieldIcon } from "../../../assets/trusted.svg";

const tagColors = {
  React: { bg: '#4A90D917', color: '#7EB8ED' },
  TypeScript: { bg: '#7B6EF617', color: '#A49DF5' },
  CSS: { bg: '#30B8C814', color: '#6DD4E0' },
  'Node.js': { bg: '#7B6EF617', color: '#A49DF5' },
  PostgreSQL: { bg: '#4A90D917', color: '#7EB8ED' },
  Docker: { bg: '#30B8C814', color: '#6DD4E0' },
  Python: { bg: '#30B8C814', color: '#6DD4E0' },
  SQL: { bg: '#4A90D917', color: '#7EB8ED' },
  Pandas: { bg: '#3ECF7A12', color: '#6DE09E' },
  'Perf. Opt.': { bg: '#30B8C814', color: '#6DD4E0' },
  'System Design': { bg: '#E8A83A14', color: '#E8C475' },
};

const getIconComponent = (title = '') => {
  const lower = title.toLowerCase();
  if (lower.includes('frontend') || lower.includes('react')) return ReactIcon;
  if (lower.includes('backend') || lower.includes('node')) return BackIcon;
  if (lower.includes('data') || lower.includes('analysis')) return StatIcon;
  if (lower.includes('cloud') || lower.includes('devops')) return CloudIcon;
  if (lower.includes('design') || lower.includes('ux')) return DesignIcon;
  if (lower.includes('security') || lower.includes('sec')) return ShieldIcon;
  if (lower.includes('ml') || lower.includes('machine')) return MlIcon;
  if (lower.includes('ios') || lower.includes('swift')) return IosIcon;
  return ClockIcon;
};

const diffColor = { HARD: 'red', EXPERT: 'purple', MEDIUM: 'yellow', EASY: 'green' };
const statusColor = { Open: 'green', Draft: 'yellow', Closed: 'red' };

export default function TestPosts() {
  const [filter, setFilter] = useState('All Status');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Mock data backup so the page renders instantly even if the server throws a 401
  const [testsList, setTestsList] = useState([
    { id: 1, title: "Senior React Developer", sub: "Engineering · Full-Time", difficulty: "HARD", status: "Open", tags: ["React", "TypeScript", "CSS"], time_limit: 90, score: "84.2", attempted: 142, passed: 76, completion: 88, color: "#4a8fd9" },
    { id: 2, title: "Data Analyst Challenge", sub: "Data Science · Mid-Level", difficulty: "MEDIUM", status: "Open", tags: ["Python", "Pandas", "SQL"], time_limit: 120, score: "71.5", attempted: 389, passed: 62, completion: 94, color: "#3ecf7b" },
    { id: 3, title: "DevOps Engineer Assessment", sub: "Infrastructure", difficulty: "EXPERT", status: "Draft", tags: ["Docker", "CloudIcon", "System Design"], time_limit: 60, score: "0.0", attempted: 0, passed: 0, completion: 0, color: "#7c6ef6" }
  ]);

  const [stats, setStats] = useState([
    { value: '2', label: 'Active Tests', change: 'Live track', up: true, icon: CalenderIcon, color: '#4a8fd9' },
    { value: '531', label: 'Completed', change: 'Total runs', up: true, icon: UserIcon, color: '#7c6ef6' },
    { value: '91%', label: 'Completion Rate', change: 'Average', up: true, icon: CheckIcon, color: '#30b9c8' },
    { value: '77.8', label: 'Average Score', change: 'Baseline', up: true, icon: StarIcon, color: '#3ecf7b' },
  ]);

  useEffect(() => {
    const fetchTests = async () => {
      try {
        setLoading(true);
        // Catch 401/network errors right here so it doesn't interrupt the user interface
        const response = await api.get('company/test/').catch(() => null);
        
        if (response && response.data) {
          let data = [];
          if (Array.isArray(response.data)) {
            data = response.data;
          } else if (response.data && Array.isArray(response.data.results)) {
            data = response.data.results;
          } else if (response.data && Array.isArray(response.data.data)) {
            data = response.data.data;
          }

          if (data.length > 0) {
            setTestsList(data);

            // Re-calculate aggregations dynamically from the database rows
            const activeCount = data.filter(t => t.status === 'Open').length;
            const totalAttempts = data.reduce((acc, t) => acc + (parseInt(t.attempted) || 0), 0);
            const avgScoreSum = data.reduce((acc, t) => acc + (parseFloat(t.score) || 0), 0);
            const collectiveAvg = data.length ? (avgScoreSum / data.length).toFixed(1) : '0';
            const avgCompletion = data.length ? Math.round(data.reduce((acc, t) => acc + (parseInt(t.completion) || 0), 0) / data.length) : 0;

            setStats([
              { value: String(activeCount), label: 'Active Tests', change: 'Live metrics', up: true, icon: CalenderIcon, color: '#4a8fd9' },
              { value: totalAttempts.toLocaleString(), label: 'Completed', change: 'Total attempts', up: true, icon: UserIcon, color: '#7c6ef6' },
              { value: `${avgCompletion}%`, label: 'Completion Rate', change: 'Avg progress', up: true, icon: CheckIcon, color: '#30b9c8' },
              { value: String(collectiveAvg), label: 'Average Score', change: 'Global score', up: true, icon: StarIcon, color: '#3ecf7b' },
            ]);
          }
        }
      } catch (err) {
        console.error("Test posts server sync bypassed smoothly:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, []);

  if (loading) return <div className="page" style={{ padding: 40, color: 'var(--text-muted)' }}>Loading technical challenges...</div>;

  return (
    <div className="page testposts">
      <div className="page-header">
        <div>
          <h1 className="page-title">Test Posts</h1>
          <p className="page-sub">Manage and publish skill-based technical assessments for open roles</p>
        </div>
      </div>

      <div className="stat-grid four">
        {stats.map((s, i) => (
          <div key={i} className="stat-card1">
            <div className="stat-icon" style={{ background: s.color + '22', color: s.color, boxShadow: `0 10px 30px ${s.color}22` }}>
              <s.icon />
            </div>
            <div className='stat-card2'>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className={`stat-change ${s.up ? 'up' : 'down'}`}>{s.change}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="filter-bar">
        {['All Status', 'All Domains', 'All Difficulty', 'Most Attempted'].map(f => (
          <button key={f} className={`filter-btn${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
        <button className="btn-primary" style={{ marginLeft: 'auto' }} onClick={() => navigate('/company/create-test')}>+ Create Test</button>
      </div>

      <div className="test-grid">
        {testsList.map((t, i) => {
          const Icon = getIconComponent(t.title);
          const currentDifficulty = (t.difficulty || 'MEDIUM').toUpperCase();
          const currentStatus = t.status || 'Open';
          const cardColor = t.color || '#6c63ff';

          return (
            <div
              key={t.id || i}
              className="test-card"
              onClick={() => navigate(`/company/candidates?testId=${t.id || 1}`)}
              style={{ cursor: 'pointer' }}
            >
              <div className="test-card-head">
                <span className="test-icon" style={{ background: cardColor + '22', color: cardColor }}><Icon /></span>
                <div className="test-badges">
                  <span className={`diff-badge ${diffColor[currentDifficulty] || 'yellow'}`}>{currentDifficulty}</span>
                  <span className={`status-badge ${statusColor[currentStatus] || 'green'}`}>● {currentStatus}</span>
                </div>
              </div>
              <div className="test-title">{t.title}</div>
              <div className="test-sub">{t.sub || `${t.department || 'Engineering'} · Assessment`}</div>
              
              <div className="skill-tags">
                {(t.tags || []).map((tag, idx) => {
                  const tagName = typeof tag === 'object' && tag !== null ? tag.name : tag;
                  const tagUniqueKey = typeof tag === 'object' && tag !== null && tag.id ? tag.id : idx;
                  return (
                    <span
                      key={tagUniqueKey}
                      className="skill-tag"
                      style={{
                        background: tagColors[tagName]?.bg || '#1e2535',
                        color: tagColors[tagName]?.color || '#94a3b8'
                      }}
                    >
                      {tagName}
                    </span>
                  );
                })}
              </div>

              <div className="test-stats">
                <div className="test-stat"><span className='haka'>{t.time || t.time_limit || 120} <span>min</span></span></div>
                <div className="test-stat"><span className='haka'>{t.score || '0.0'} <span>avg score</span></span></div>
                <div className="test-stat"><span className='haka'>{t.attempted || 0} <span>attempted</span></span></div>
                <div className="test-stat"><span className='haka'>{t.passed || 0}% <span>passed</span></span></div>
              </div>
              <div className="progress-row">
                <span>Completion rate</span>
                <span>{t.completion || 0}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${t.completion || 0}%`, background: cardColor }} />
              </div>
              <div className="test-actions">
                <button className="btn-outline" onClick={e => e.stopPropagation()}>Preview</button>
                <button className="btn-primary" onClick={e => { e.stopPropagation(); navigate(`/company/candidates?testId=${t.id || 1}`); }}>→ Manage</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}