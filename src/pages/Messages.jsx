import React, { useState } from 'react';
import './Messages.css';

const conversations = [
  { id: 1, initials: 'LS', name: 'Lamia Sayed', preview: 'Hi! I just completed the Senior...', time: '2m', unread: 3, color: '#6c63ff' },
  { id: 2, initials: 'AJ', name: 'Ahmed Jawad', preview: 'Looking forward to the next step...', time: '14m', unread: 0, color: '#4f9eff', active: true },
  { id: 3, initials: 'SK', name: 'Sara Kadri', preview: 'Thanks for reaching out...', time: '1h', unread: 0, color: '#22c55e' },
  { id: 4, initials: 'KM', name: 'Kofi Mensah', preview: 'Quick question about the role...', time: '2h', unread: 3, color: '#a855f7' },
  { id: 5, initials: 'FO', name: 'Fairouz Oweza', preview: 'Accepted the interview invite!', time: '3h', unread: 0, color: '#f59e0b' },
  { id: 6, initials: 'SA', name: 'Sofia Amrawi', preview: 'Looking forward to it!', time: '5h', unread: 0, color: '#06b6d4' },
  { id: 7, initials: 'CV', name: 'Celia Vaya', preview: 'Is the position still open?', time: '1d', unread: 0, color: '#ef4444' },
  { id: 8, initials: 'LF', name: 'Luca Ferrakh', preview: 'Sounds good! Thanks!', time: '2d', unread: 0, color: '#84cc16' },
];

const messages = [
  { id: 1, from: 'candidate', text: "Hi! I just completed the Senior Frontend Developer test. Looking forward to hearing back.", time: '10:32 AM' },
  { id: 2, from: 'company', text: "Hi Alex — your score of 96.2 was exceptional, one of the best we've seen this quarter.", time: '10:45 AM' },
  { id: 3, from: 'candidate', text: "That's great to hear! What are the next steps?", time: '10:46 AM' },
  { id: 4, from: 'company', text: "We'd love to schedule a technical interview. Are you available next week? Particularly impressed by your system design work.", time: '10:48 AM' },
  { id: 5, from: 'candidate', text: "Absolutely — Monday through Thursday after 10 AM works well for me.", time: '10:52 AM' },
];

export default function Messages() {
  const [active, setActive] = useState(2);
  const [input, setInput] = useState('');
  const activeCon = conversations.find(c => c.id === active);

  return (
    <div className="page messages">
      <div className="page-header">
        <div>
          <h1 className="page-title">Messages</h1>
          <p className="page-sub">Direct communication with candidates and your team</p>
        </div>
      </div>

      <div className="messages-layout">
        {/* Conversation list */}
        <div className="conv-list card">
          <div className="conv-search">
            <span>🔍</span>
            <input placeholder="Search messages..." />
          </div>
          {conversations.map(c => (
            <div
              key={c.id}
              className={`conv-item${active === c.id ? ' active' : ''}`}
              onClick={() => setActive(c.id)}
            >
              <div className="conv-avatar" style={{ background: c.color }}>{c.initials}</div>
              <div className="conv-content">
                <div className="conv-name">{c.name}</div>
                <div className="conv-preview">{c.preview}</div>
              </div>
              <div className="conv-meta">
                <span className="conv-time">{c.time}</span>
                {c.unread > 0 && <span className="conv-badge">{c.unread}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Chat window */}
        <div className="chat-window card">
          <div className="chat-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="conv-avatar" style={{ background: activeCon?.color }}>{activeCon?.initials}</div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13 }}>{activeCon?.name}</div>
                <div style={{ fontSize: 10, color: 'var(--green)' }}>● Online</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-outline" style={{ fontSize: 11 }}>View Profile</button>
              <button className="btn-primary" style={{ fontSize: 11 }}>Schedule Interview</button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map(m => (
              <div key={m.id} className={`msg ${m.from}`}>
                {m.from === 'candidate' && (
                  <div className="msg-avatar" style={{ background: activeCon?.color }}>{activeCon?.initials}</div>
                )}
                <div className="msg-bubble">{m.text}</div>
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={`Type a message to ${activeCon?.name?.split(' ')[0]}...`}
              onKeyDown={e => e.key === 'Enter' && setInput('')}
            />
            <button className="btn-primary" onClick={() => setInput('')}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}