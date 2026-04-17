import React, { useState } from 'react';
import './styles/globals.css';
import './App.css';

import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';

import Dashboard from './pages/Dashboard';
import TestPosts from './pages/TestPosts';
import CreateTest from './pages/CreateTest';
import Candidates from './pages/Candidates';
import Rankings from './pages/Rankings';
import Messages from './pages/Messages';
import Settings from './pages/Settings';

const pages = {
  dashboard: Dashboard,
  testposts: TestPosts,
  createtest: CreateTest,
  candidates: Candidates,
  rankings: Rankings,
  messages: Messages,
  settings: Settings,
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const PageComponent = pages[activePage] || Dashboard;

  return (
    <div className="app-layout">
      <Sidebar active={activePage} setActive={setActivePage} />
      <div className="app-main">
        <TopBar page={activePage} />
        <PageComponent />
      </div>
    </div>
  );
}
