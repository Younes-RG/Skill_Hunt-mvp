<<<<<<< HEAD
import React from 'react'
import LandingPage from './components/landingpage/LandingPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserCompanyRegistration from "./components/userCompanyRegistration/UserCompanyRegistration.jsx"
import Login from './components/login/Login.jsx'
import UserDashboard from './components/userDashboard/UserDashboard.jsx'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<UserCompanyRegistration/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/dashboard" element={<UserDashboard/>} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

=======
import React from 'react'
import LandingPage from './components/landingpage/LandingPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserCompanyRegistration from "./components/userCompanyRegistration/UserCompanyRegistration.jsx"
import Login from './components/login/Login.jsx'
import UserDashboard from './components/userDashboard/UserDashboard.jsx'
import DashboardPage from './components/userDashboard/pages/Dashboard.jsx'
import TestsPage from './components/userDashboard/pages/Tests.jsx'
import ResultsPage from './components/userDashboard/pages/Results.jsx'
import JobsPage from './components/userDashboard/pages/Jobs.jsx'
import LeaderboardPage from './components/userDashboard/pages/Leaderboard.jsx'
import AchievementsPage from './components/userDashboard/pages/Achievements.jsx'
import MessagesPage from './components/userDashboard/pages/Messages.jsx'
import ProfilePage from './components/userDashboard/pages/Profile.jsx'
import { ThemeProvider } from './components/ThemeContext.js'

const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<UserCompanyRegistration/>} />
        <Route path="/login" element={<Login/>} />
        
        <Route path="/dashboard" element={<UserDashboard/>}>
          <Route index element={<DashboardPage />} />
          <Route path="tests" element={<TestsPage />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="jobs" element={<JobsPage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </ThemeProvider>
  )
}

>>>>>>> 840495d0b628d0d18826d603cd95663eafb75a1e
export default App