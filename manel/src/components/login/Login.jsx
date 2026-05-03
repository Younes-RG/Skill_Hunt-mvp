import { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../ThemeContext'; 
import './Login.css';

export default function LoginPage() {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [activationData, setActivationData] = useState(null);

  const fromState = useMemo(() => location.state || {}, [location.state]);

  useEffect(() => {
    if (isAuthenticated) {
      const destination = fromState?.from?.pathname || '/dashboard';
      navigate(destination, { replace: true });
    }
  }, [isAuthenticated, navigate, fromState]);

  useEffect(() => {
    if (fromState?.fromActivation) {
      setActivationData({ email: fromState.email });
      setCredentials((prev) => ({ ...prev, email: fromState.email || '' }));
    }
  }, [fromState]);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(credentials.email, credentials.password);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error || 'Invalid email or password');
      }
    } catch (err) {
      setError('Connection to server failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = () => {
    window.location.href = 'https://zaki-app.hawiyat.cloud/api/auth/google/initiate/';
  };

  return (
    // On ajoute dynamiquement la classe 'light' si isDark est faux
    <div className={`container ${!isDark ? 'light' : ''}`}>
      {/* motion.div conserve TOUTE la structure et le style de ta card-login */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="card-login"
      >
        <div className="logo-login">
          <div className="logo-box"></div>
          <h1>SkillHunt</h1>
        </div>

        <p className="subtitle">Login to your account</p>

        <AnimatePresence>
          {activationData && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="success-banner"
            >
              Account activated! Please login.
            </motion.div>
          )}
        </AnimatePresence>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={credentials.email}
              onChange={handleChange}
              required
              className="input"
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              onChange={handleChange}
              required
              className="input"
            />
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.p 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="error-message"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <button
            type="submit"
            className="signin-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <button type="button" className="btn-google" onClick={handleGoogleAuth}>
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="google-icon"
          
            style={{ filter: isDark ? 'invert(1)' : 'none' }} 
          />
          Continue with Google
        </button>

        <p className="signup">
          Don't have an account? <Link to="/register" className="signup-link">Register</Link>
        </p>
      </motion.div>
    </div>
  );
}