import React from 'react'
import { motion } from "framer-motion";
import "./LandingPage.css"
import users from "../../assets/users.png";
import briefcase from "../../assets/briefcase.png";
import check from "../../assets/check.svg"
import arrow from "../../assets/arrow.svg"
import reward from "../../assets/reward.png"
import { Link } from 'react-router-dom';
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};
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
     <div
  className='expression'
  >
        Skills over resumes. Talent over credentials.
      </div>
      <div className='title'
  
>
  Prove Your Skills,
</div>

<div className='title'
>
  Get Hired
</div>
     <div
  className='description'
 
>
  A revolutionnary platform where your abilities speak louder than your CV...
</div>
      <div className='choices'>
        <Link to="/register?type=user">
         <motion.button
  className='btn1'
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Start Testing Your Skills
</motion.button>
        </Link>
         <Link to="/register?type=company">
         <motion.button
  className='btn2'
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  For Companies
</motion.button>
         </Link>   
      </div> 
      <motion.div
  className='stats'
  variants={stagger}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>    
          
          <motion.div className='stat-box' variants={fadeUp}>
              <div className='stat1'>
                10K+
              </div>
              <div className='unity'>
                <p>Activate Users</p>
              </div>
          </motion.div>
            <motion.div className='stat-box' variants={fadeUp}>
              <div className='stat2'>
                500+
              </div>
              <div className='unity'>
                <p>Partner Companies</p>
              </div>
            </motion.div>
            <motion.div className='stat-box' variants={fadeUp}>
              <div className='stat3'>
                85%
              </div>
              <div className='unity'>
                <p>Success Rate</p>
              </div>
            </motion.div>
          </motion.div>
    <div className='how-it-works'>How It Works</div>
    <div className='works'>
      <motion.div className='how-users' variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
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
      </motion.div>
      <motion.div className='how-companies'variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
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
      </motion.div>
      </div>
      
    </div>
    <div className='page2'>
      <h2>Why choose SkillHunt</h2>
      <div className='reasons'>
        <motion.div className='reason' variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className='reason-icon'>
            <img src={reward} alt=''/>
          </div>
          <div className='reason-title'>
            Skill-Based Hiring
          </div>
          <div className='reason-description'>
              Move beyond traditional CVs, Demonstrate your real abilities through practical challenges.
          </div>
        </motion.div>
        <motion.div className='reason' variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className='reason-icon'>
           <img src={arrow} alt=''/>
          </div>
          <div className='reason-title'>
            Fair Opportunity
          </div>
          <div className='reason-description'>
            Everyone gets an equal chance to shine, regardless of backgrounds and credentials.
          </div>
        </motion.div>
        <motion.div className='reason' variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className='reason-icon'>
            <img src={check} alt=''/>
          </div>
          <div className='reason-title'>
            Stream-Lined Process
          </div>
          <div className='reason-description'>
            Save time for both candidates and HR. Find the right match faster and more efficiently.
          </div>
        </motion.div>
      </div>
    </div>
    <div className='page3'>
      <motion.div className="box" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
>         <div>
   <div className='ready-title'>
          Ready To Get Started?
        </div>
        <div className='ready-description'>
          <p>Join thousands of individuals finding their perfect matches through skills, not just resumes.</p>
        </div>
</div>
       
        <Link to="/register?type=user">
          <button type='button' className='btn-create'>Create Your Free Account</button>
        </Link>
        
      </motion.div>
    </div>
    <footer>
     <p>&copy;2026 SkillHunt. All rights reserved.</p> 
    </footer>
  </div>  
  )
}

export default LandingPage;