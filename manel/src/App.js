import React from 'react'
import LandingPage from './components/landingpage/LandingPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserCompanyRegistration from "./components/userCompanyRegistration/UserCompanyRegistration.jsx"
import Login from './components/login/Login.jsx'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<UserCompanyRegistration/>} />
        <Route path="/login" element={<Login/>} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App