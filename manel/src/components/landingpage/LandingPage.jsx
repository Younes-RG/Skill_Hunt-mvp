import React from 'react'
import { motion } from "framer-motion";
import "./LandingPage.css"
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import { useAuth } from '../../context/AuthContext';
import {
  SunIcon,
  MoonIcon,
  UserIcon,
  BriefcaseIcon,
  TrophyIcon,
  ShieldIcon,
  SearchIcon,
  ClockIcon
} from '../userDashboard/theme';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const LandingPage = () => {
  const { C, isDark, toggleTheme } = useTheme();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDashboard = () => {
    if (user?.role === 'company') {
      navigate('/company');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className='landing-wrapper' style={{ background: C.bgDeep, color: C.textPrimary }}>

      {/* Navigation */}
      <nav className='lp-navbar' style={{
        background: isDark ? 'rgba(6, 0, 22, 0.8)' : 'rgba(255, 255, 255, 0.8)',
        borderBottom: `1px solid ${C.border}`
      }}>
        <div className='lp-nav-container'>
          <div className='lp-nav-left'>
            <div className='lp-logo-box' />
            <span className='lp-logo-text'>SkillHunt</span>
          </div>

          <div className='lp-nav-links'>
            <a href="#how-it-works" className='lp-nav-link' style={{ color: C.textPrimary }}>How it Works</a>
            <a href="#features" className='lp-nav-link' style={{ color: C.textPrimary }}>Features</a>
            <a href="#pricing" className='lp-nav-link' style={{ color: C.textPrimary }}>Pricing</a>
          </div>

          <div className='lp-nav-right'>
             <button
              onClick={toggleTheme}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: isDark ? '#fbbf24' : '#6366f1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px',
                borderRadius: '50%',
                transition: '0.3s'
              }}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>

            {isAuthenticated ? (
              <>
                <button
                  onClick={handleDashboard}
                  className='lp-login-btn'
                  style={{ color: C.textPrimary }}
                >
                  Dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className='lp-get-started-btn'
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <button className='lp-login-btn' style={{ color: C.textPrimary }}>Login</button>
                </Link>
                <Link to="/register?type=user">
                  <button className='lp-get-started-btn'>Get Started</button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className='lp-hero'>
        <img 
          src="/Professional team collaborating on a project.svg" 
          alt="Collaboration" 
          className='lp-hero-bg'
        />
        <motion.div 
          className='lp-hero-content'
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <div className='lp-hero-badge'>
            Trusted by 500+ companies worldwide
          </div>
          <h1 className='lp-hero-title'>
            <span>Prove Your Skills,</span>
            <span className='lp-gradient-text'>Get Hired.</span>
          </h1>
          <p className='lp-hero-description'>
            Skip the resume black hole. Showcase your real abilities through skill tests and challenges. 
            Companies hire based on proven talent, not just credentials.
          </p>
          <div className='lp-hero-actions'>
            <Link to="/register?type=user">
              <button className='lp-btn-primary'>Start Testing Your Skills</button>
            </Link>
            <Link to="/register?type=company">
              <button className='lp-btn-secondary' style={{ color: C.textPrimary }}>
                <BriefcaseIcon /> For Companies
              </button>
            </Link>
          </div>
        </motion.div>
      </header>

      {/* Stats Section */}
      <motion.div 
        className='lp-stats-row'
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <StatCard 
          icon={<UserIcon />} 
          value="10K+" 
          label="Active Users" 
          C={C}
          iconColor="#6366f1"
          iconBg="rgba(99, 102, 241, 0.1)"
        />
        <StatCard 
          icon={<BriefcaseIcon />} 
          value="500" 
          label="Partner Companies" 
          C={C}
          iconColor="#2dd4bf"
          iconBg="rgba(45, 212, 191, 0.1)"
        />
        <StatCard 
          icon={<TrophyIcon />} 
          value="85%" 
          label="Success Rate" 
          C={C}
          iconColor="#a855f7"
          iconBg="rgba(168, 85, 247, 0.1)"
        />
      </motion.div>

      {/* How it Works */}
      <section id="how-it-works" className='lp-section-linear'>
  <span className='lp-section-tag'>How it Works</span>
  <h2 className='lp-section-title' style={{ color: C.textPrimary }}>
    Simple Process, <span className='lp-gradient-text'>Powerful Results</span>
  </h2>
  <p className='lp-section-subtitle' style={{ color: C.textSecond }}>
    Whether you're a job seeker or a hiring company, our platform makes skill-based hiring effortless.
  </p>

  {/* La grande carte unique horizontale contenant les étapes */}
  <motion.div 
    className='lp-linear-process-card'
    style={{ background: C.bgCard }}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <div className='lp-linear-steps-container'>
      
      {/* Étape 1 */}
      <div className='lp-linear-step'>
        <div className='lp-step-icon-wrapper wrapper-blue'>
          <span className='lp-step-icon-badge'>1</span>
          <UserIcon /> {/* Ou une icône de profil */}
        </div>
        <h3 className='lp-step-linear-title' style={{ color: C.textPrimary }}>1. Create Profile</h3>
        <p className='lp-step-linear-desc' style={{ color: C.textSecond }}>Sign up and showcase your skills or company goals.</p>
      </div>

      {/* Étape 2 */}
      <div className='lp-linear-step'>
        <div className='lp-step-icon-wrapper wrapper-orange'>
          <span className='lp-step-icon-badge'>2</span>
          <BriefcaseIcon /> {/* Ou une icône de défi/test */}
        </div>
        <h3 className='lp-step-linear-title' style={{ color: C.textPrimary }}>2. Custom Challenges</h3>
        <p className='lp-step-linear-desc' style={{ color: C.textSecond }}>Take verified skill tests or build custom assessments.</p>
      </div>

      {/* Étape 3 */}
      <div className='lp-linear-step'>
        <div className='lp-step-icon-wrapper wrapper-yellow'>
          <span className='lp-step-icon-badge'>3</span>
          {/* Tu peux mettre une autre icône ici */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>
        </div>
        <h3 className='lp-step-linear-title' style={{ color: C.textPrimary }}>3. Review & Match</h3>
        <p className='lp-step-linear-desc' style={{ color: C.textSecond }}>Access real-time skill insights and detailed metrics.</p>
      </div>

      {/* Étape 4 */}
      <div className='lp-linear-step'>
        <div className='lp-step-icon-wrapper wrapper-purple'>
          <span className='lp-step-icon-badge'>4</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <h3 className='lp-step-linear-title' style={{ color: C.textPrimary }}>4. Hire & Land Job</h3>
        <p className='lp-step-linear-desc' style={{ color: C.textSecond }}>Connect directly based on data-driven matching.</p>
      </div>

    </div>
  </motion.div>
</section>

      {/* Built for the future */}
      <section id="features" className='lp-section' style={{ background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }}>
        <span className='lp-section-tag'>Why SkillHunt</span>
        <h2 className='lp-section-title' style={{ color: C.textPrimary }}>Built for the Future <span className='lp-gradient-text'>of Hiring</span></h2>
        <p className='lp-section-subtitle' style={{ color: C.textSecond }}>
          We're revolutionizing how talent meets opportunity with a platform built on fairness and transparency.
        </p>

        <div className='lp-features-grid'>
          <FeatureCard 
            icon={<SearchIcon color="#6366f1" size={24} />}
            title="Skill-Based Hiring"
            desc="Move beyond resume screening. Our platform evaluates real abilities through practical tests and challenges."
            items={["Practical assessments", "Real-world scenarios", "Verified skill badges"]}
            C={C}
            iconBg="rgba(99, 102, 241, 0.1)"
          />
          <FeatureCard 
            icon={<ShieldIcon color="#2dd4bf" />}
            title="Fair Opportunity"
            desc="Every candidate gets an equal chance to shine. No more bias from fancy degrees or company names."
            items={["Blind assessments", "Equal playing field", "Merit-based matching"]}
            C={C}
            iconBg="rgba(45, 212, 191, 0.1)"
          />
          <FeatureCard 
            icon={<ClockIcon color="#a855f7" />}
            title="Streamlined Process"
            desc="Cut hiring time in half. Our intelligent matching system connects the right candidates with the right roles."
            items={["AI-powered matching", "Instant notifications", "One-click scheduling"]}
            C={C}
            iconBg="rgba(168, 85, 247, 0.1)"
          />
        </div>
      </section>

      {/* Final CTA */}
      <motion.div 
        className='lp-cta-block' 
        style={{ background: isDark ? C.bgCard : '#fff', border: `1px solid ${C.border}` }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <h2 className='lp-cta-title' style={{ color: C.textPrimary }}>Ready to Get Started?</h2>
        <p className='lp-cta-desc' style={{ color: C.textSecond }}>
          Join thousands of candidates and companies transforming the way hiring works. Create your free account today.
        </p>
        <Link to="/register?type=user">
          <button className='lp-cta-btn'>Create Your Free Account</button>
        </Link>
        <p className='lp-cta-note' style={{ color: C.textMuted }}>No credit card required. Free forever for candidates.</p>
      </motion.div>

      <footer className='lp-footer' style={{ color: C.textMuted }}>
        &copy; 2026 SkillHunt — All rights reserved.
      </footer>
    </div>
  )
}

const StatCard = ({ icon, value, label, C, iconColor, iconBg }) => (
  <motion.div className='lp-stat-card' style={{ background: C.bgCard }} variants={fadeUp}>
    <div className='lp-stat-icon' style={{ background: iconBg, color: iconColor }}>
      {icon}
    </div>
    <div className='lp-stat-value' style={{ color: C.accent }}>{value}</div>
    <div className='lp-stat-label' style={{ color: C.textSecond }}>{label}</div>
  </motion.div>
);

const ProcessStep = ({ num, title, desc, C }) => (
  <div className='lp-step'>
    <div className='lp-step-number'>{num}</div>
    <div className='lp-step-content'>
      <h4 style={{ color: C.textPrimary }}>{title}</h4>
      <p style={{ color: C.textSecond }}>{desc}</p>
    </div>
  </div>
);

const FeatureCard = ({ icon, title, desc, items, C, iconBg }) => (
  <motion.div className='lp-feature-card' style={{ background: C.bgCard }} variants={fadeUp}>
    <div className='lp-feature-icon' style={{ background: iconBg }}>
      {icon}
    </div>
    <h3 style={{ color: C.textPrimary }}>{title}</h3>
    <p style={{ color: C.textSecond }}>{desc}</p>
    <div className='lp-feature-list'>
      {items.map(item => (
        <div key={item} className='lp-feature-item' style={{ color: C.textPrimary }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#6366f1' }} />
          {item}
        </div>
      ))}
    </div>
  </motion.div>
);

export default LandingPage;