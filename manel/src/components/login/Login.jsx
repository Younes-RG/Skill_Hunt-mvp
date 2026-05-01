import { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

export default function LoginPage() {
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
      setActivationData({
        email: fromState.email,
        role: fromState.role,
      });
      setCredentials((prev) => ({ ...prev, email: fromState.email || '' }));
    }
  }, [fromState]);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(credentials.email, credentials.password);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Invalid email or password');
    }

    setLoading(false);
  };

  const handleGoogleAuth = () => {
    window.location.href = 'http://localhost:8000/api/auth/google/initiate/';
  };

  return (
    <div className="container">
      <div className="card-login">
        <div className="logo-login">
          <div className="logo-box"></div>
          <h1>SkillHunt</h1>
        </div>

        <p className="subtitle">Login to your account</p>

        {activationData && (
          <div className="success-banner">
            Account activated! Please login with your credentials.
          </div>
        )}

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

          {error && <p className="error-message">{error}</p>}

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
          />
          Continue with Google
        </button>

        <p className="signup">
          Don't have an account? <Link to="/register" className="signup-link">Register</Link>
        </p>
      </div>
    </div>
  );
}
