<<<<<<< HEAD
import React, { useState } from 'react'
import { SiGoogle, SiGithub } from 'react-icons/si';
import "./Login.css";
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill all fields.");
      return;
    }

    setLoading(true);

     try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Login failed");

      
      console.log("Login successful");
      navigate("/dashboard"); 
    } catch (err) {
      setError("Invalid email or password");
    }

      setLoading(false);
  };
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
    
    <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email Address</label>
              <input 
              className='input'
              type="email" 
              name='email'
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com" 
              />
            </div>
    
            <div className="input-group">
              <div className="password-header">
                <label>Password</label>
                <Link to="/forgot-password" className="forgot">Forgot password?</Link>
              </div>
    
              <div className="password-wrapper">
                <input
                className='input'
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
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
    
              {error && <p className="error">{error}</p>}

            <button type='submit' className="signin-btn" disabled={loading}>
               {loading ? "Signing In..." : "Sign In"}
              </button>
    
    </form>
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
              Don't have an account? <Link to="/register" className='signup-link'>Sign up</Link>
            </div>
    
          </div>
        </div>
  )
}

=======
import React, { useState } from 'react'
import { SiGoogle, SiGithub } from 'react-icons/si';
import "./Login.css";
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill all fields.");
      return;
    }

    setLoading(true);

     try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Login failed");

      
      console.log("Login successful");
      navigate("/dashboard"); 
    } catch (err) {
      setError("Invalid email or password");
    }

      setLoading(false);
  };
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
    
    <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email Address</label>
              <input 
              className='input'
              type="email" 
              name='email'
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com" 
              />
            </div>
    
            <div className="input-group">
              <div className="password-header">
                <label>Password</label>
                <Link to="/forgot-password" className="forgot">Forgot password?</Link>
              </div>
    
              <div className="password-wrapper">
                <input
                className='input'
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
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
    
              {error && <p className="error">{error}</p>}

            <button type='submit' className="signin-btn" disabled={loading}>
               {loading ? "Signing In..." : "Sign In"}
              </button>
    
    </form>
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
              Don't have an account? <Link to="/register" className='signup-link'>Sign up</Link>
            </div>
    
          </div>
        </div>
  )
}

>>>>>>> 840495d0b628d0d18826d603cd95663eafb75a1e
export default Login