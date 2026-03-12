import React, { useState } from 'react'
import { SiGoogle, SiGithub } from 'react-icons/si';
import "./Login.css";
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="container">
          <div className="card-login">
    
            <div className="logo-login">
              <div className="logo-box"></div>
              <h2>SkillHunt</h2>
            </div>
    
            <h1>Welcome Back</h1>
            <p className="subtitle">
              Sign in to your account to continue
            </p>
    
            <div className="input-group">
              <label>Email Address</label>
              <input className='input' type="email" placeholder="you@example.com" />
            </div>
    
            <div className="input-group">
              <div className="password-header">
                <label>Password</label>
                <span className="forgot">Forgot password?</span>
              </div>
    
              <div className="password-wrapper">
                <input
                className='input'
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                />
                <span
                  className="toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  👁
                </span>
              </div>
            </div>
    
            <button className="signin-btn">Sign In</button>
    
            <div className="divider">
              <span>Or continue with</span>
            </div>
    
        <div className="social-btn">
          <button className="btn">
            <SiGoogle className="icon" />  Google
          </button>
          <button className="btn">
            <SiGithub className="icon" />  GitHub
          </button>
        </div>
        
            <div className="signup">
              Don't have an account? <span>Sign up</span>
            </div>
    
          </div>
        </div>
  )
}

export default Login