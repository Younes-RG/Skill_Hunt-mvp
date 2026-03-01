import React from 'react'
import "./LandingPage.css"
import users from "../../assets/users.png";
import briefcase from "../../assets/briefcase.png";
import check from "../../assets/check.svg"
import arrow from "../../assets/arrow.svg"
import reward from "../../assets/reward.png"
import { Link } from 'react-router-dom';
const LandingPage = () => {
  return (
  <div className='main-container'>
    <div className='page1'>
      <nav className='nav-bar'>
        <div className='nav-left'>
          <div className='app-logo'>

          </div>
          <div className='app-title'>
            SkillHunt
          </div>
        </div>
        <div className='nav-right'>
          <Link to="/login">
            <button type='button' className='login'>Login</button>
          </Link>
          <Link to="/register?type=user">
            <button type='button' className='get-started'>Get Started</button>
          </Link>
        </div>
      </nav>
      <div className='expression'>
        Skills over resumes. Talent over credentials.
      </div>
      <div className='title'>Prove Your Skills,</div>
        <div className='title'> Get Hired</div>
      <div className='description'>A revolutionnary platform where your abilities speak louder than your CV. Complete skill-based challenges, get noticed by top companies, and land your dream job.</div>
      <div className='choices'>
        <Link to="/register?type=user">
          <button className='btn1'>Start Testing Your Skills</button>
        </Link>
         <Link to="/register?type=company">
           <button className='btn2'>For Companies</button>
         </Link>   
      </div>
          <div className='stats'>
            <div className='stat-box'>
              <div className='stat1'>
                10K+
              </div>
              <div className='unity'>
                <p>Activate Users</p>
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
        <div className='steps'>
          <div className='step'>
            <div className='step-num'>
              1
            </div>
            <div className='not-step-num'>
              <div className='step-title'>
                Create Your Profile
              </div>
              <div className='step-description'>
                Sign up and tell us about your skills and interests.
              </div>
            </div>  
          </div>
        <div className='step'>
            <div className='step-num'>
              2
            </div>
            <div className='not-step-num'>
              
              <div className='step-title'>
                Take Skill Tests
              </div>
              <div className='step-description'>
                Complete challenges designed by companies to showcase your abilities.
              </div>
            </div>  
          </div>
          <div className='step'>
            <div className='step-num'>
              3
            </div>
            <div className='not-step-num'>
              <div className='step-title'>
                Get Noticed
              </div>
              <div className='step-description'>
                High scores get you directly in front of hiring managers.
              </div>
            </div>  
          </div>
          <div className='step'>
            <div className='step-num'>
              4
            </div>
            <div className='not-step-num'>
              <div className='step-title'>
                Land Your Dream Job
              </div>
              <div className='step-description'>
                Connect with companies and start your new career.
              </div>
            </div>  
          </div>
        </div>
      </div>
      <div className='how-companies'>
        <div className='how-title'>
          <div className='icon'>
            <img src={briefcase} alt=''/>
          </div>
          For Companies
        </div>
             <div className='steps'>
          <div className='step'>
            <div className='step-num'>
              1
            </div>
            <div className='not-step-num'>
              <div className='step-title'>
                Create Skill Tests
              </div>
              <div className='step-description'>
                Design challenges that test the exact skills you need.
              </div>
            </div>  
          </div>
        <div className='step'>
            <div className='step-num'>
              2
            </div>
            <div className='not-step-num'>
              <div className='step-title'>
                Post Your Jobs
              </div>
              <div className='step-description'>
                Integrate tests with job listings on our platform.
              </div>
            </div>  
          </div>
          <div className='step'>
            <div className='step-num'>
              3
            </div>
            <div className='not-step-num'>
              <div className='step-title'>
                Review Top Performers
              </div>
              <div className='step-description'>
                Get a curated list of candidates ranked by performance.
              </div>
            </div>  
          </div>
          <div className='step'>
            <div className='step-num'>
              4
            </div>
            <div className='not-step-num'>
              <div className='step-title'>
                Hire With Confidence
              </div>
              <div className='step-description'>
                Make data-driven hiring decisions based on proven skills.
              </div>
            </div>  
          </div>
        </div>
      </div>
      </div>
      
    </div>
    <div className='page2'>
      <h2>Why choose SkillHunt</h2>
      <div className='reasons'>
        <div className='reason'>
          <div className='reason-icon'>
            <img src={reward} alt=''/>
          </div>
          <div className='reason-title'>
            Skill-Based Hiring
          </div>
          <div className='reason-description'>
              Move beyond traditional CVs, Demonstrate your real abilities through practical challenges.
          </div>
        </div>
        <div className='reason'>
          <div className='reason-icon'>
           <img src={arrow} alt=''/>
          </div>
          <div className='reason-title'>
            Fair Opportunity
          </div>
          <div className='reason-description'>
            Everyone gets an equal chance to shine, regardless of backgrounds and credentials.
          </div>
        </div>
        <div className='reason'>
          <div className='reason-icon'>
            <img src={check} alt=''/>
          </div>
          <div className='reason-title'>
            Stream-Lined Process
          </div>
          <div className='reason-description'>
            Save time for both candidates and HR. Find the right match faster and more efficiently.
          </div>
        </div>
      </div>
    </div>
    <div className='page3'>
      <div className='box'>
        <div className='ready-title'>
          Ready To Get Started?
        </div>
        <div className='ready-description'>
          <p>Join thousands of individuals finding their perfect matches through skills, not just resumes.</p>
        </div>
        <Link to="/register?type=user">
          <button type='button' className='btn-create'>Create Your Free Account</button>
        </Link>
        
      </div>
    </div>
    <footer>
     <p>&copy;2026 SkillHunt. All rights reserved.</p> 
    </footer>
  </div>  
  )
}

export default LandingPage;