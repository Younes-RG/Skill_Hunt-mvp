import React from 'react'
import "./LandingPage.css"
import users from "../../assets/users.png";
import briefcase from "../../assets/briefcase.png";
const LandingPage = () => {
  return (
    <div className='page1'>
      <nav className='nav-bar'>
        <div className='logo'>
          SkillHunt
        </div>
      </nav>
      <div className='expression'>
        Skills over resumes. Talent over credentials.
      </div>
      <h1>Prove Your Skills,</h1>
        <h1> Get Hired</h1>
      <div className='description'>A revolutionnary platform where your abilities speak louder than your CV. Complete skill-based challenges, get noticed by top companies, and land your dream job</div>
      <div className='choices'>
          <button className='btn1'>Start Testing Your Skills</button>
          <button className='btn2'>For Companies</button>
      </div>
          <div className='stats'>
            <div className='stat-box'>
              <div className='stat1'>
                10K+
              </div>
              <div className='unity'>
                <p>Activate Candidates</p>
              </div>
            </div>
            <div className='stat-box'>
              <div className='stat2'>
                500+
              </div>
              <div className='unity'>
                <p>Partner Companies</p>
              </div>
            </div>
            <div className='stat-box'>
              <div className='stat3'>
                85%
              </div>
              <div className='unity'>
                <p>Success Rate</p>
              </div>
            </div>
          </div>
    <h1>How It Works</h1>
    <div className='works'>
      <div className='how-users'>
        <div className='how-title'>
          <div className='icon'>
            <img src={users} alt=''/>
          </div>
          For Users
        </div>
      </div>
      <div className='how-companies'>
        <div className='how-title'>
          <div className='icon'>
            <img src={briefcase} alt=''/>
          </div>
          For Companies
        </div>
      </div>
    </div>
    </div>
  )
}

export default LandingPage;