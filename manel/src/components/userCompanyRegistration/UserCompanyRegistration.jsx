import { useState } from 'react';
import { Link } from 'react-router-dom';
import { register } from '../../services/api';
import { useTheme } from '../ThemeContext'; // Import du hook de thème
import './UserCompanyRegistration.css';

export default function RegisterPage() {
  const { isDark } = useTheme(); // Récupération du mode actuel
  const [isCompany, setIsCompany] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    secondName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    loading(true);

    const payload = {
      email: formData.email,
      password: formData.password,
      role: isCompany ? 'COMPANY' : 'CANDIDATE',
      firstName: formData.firstName,
      secondName: formData.secondName,
      companyName: isCompany ? formData.companyName : '',
    };

    try {
      const response = await register(payload);

      if (response.status === true) {
        setSuccess(true);
        setRegisteredEmail(formData.email);
      } else {
        setError(response.details || 'Registration failed');
      }
    } catch (err) {
      const errorDetails = err.response?.data?.details || err.response?.data?.error;

      if (err.response?.status === 409) {
        setError('An account with this email already exists. Please login instead.');
      } else {
        setError(errorDetails || 'Server error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    const role = isCompany ? 'COMPANY' : 'CANDIDATE';
    window.location.href = `http://localhost:8000/api/auth/google/initiate/?role=${role}`;
  };

  if (success) {
    return (
      <div className={`page-bg ${!isDark ? 'light' : ''}`}>
        <div className="card-register success-card">
          <div className="success-icon">&#10003;</div>
          <h2 className="title-create">Registration Successful!</h2>
          <p className="success-message">
            We've sent an activation link to <strong>{registeredEmail}</strong>.
            Please check your email and click the link to activate your account.
          </p>
          <div className="success-actions">
            <Link to="/login" className="btn-register-primary">
              Go to Login
            </Link>
            <button
              type="button"
              className="btn-register-secondary"
              onClick={() => {
                setSuccess(false);
                setFormData({
                  firstName: '',
                  secondName: '',
                  email: '',
                  password: '',
                  confirmPassword: '',
                  companyName: '',
                });
              }}
            >
              Register Another Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`page-bg ${!isDark ? 'light' : ''}`}>
      <div className="card-register">
        <div className="logo-box-register">
          <div className="logo-icon" />
          <div className="logo-text">SkillHunt</div>
        </div>

        <div className="title-create">Create Your Account</div>

        <div className="role-switch">
          <button
            type="button"
            className={`role ${!isCompany ? 'active' : ''}`}
            onClick={() => setIsCompany(false)}
          >
            Candidate
          </button>
          <button
            type="button"
            className={`role ${isCompany ? 'active' : ''}`}
            onClick={() => setIsCompany(true)}
          >
            Company
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {!isCompany ? (
            <>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="secondName"
                placeholder="Second Name"
                onChange={handleChange}
                required
              />
            </>
          ) : (
            <input
              type="text"
              name="companyName"
              placeholder="Company Name"
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password (min. 8 characters)"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />

          {error && (
            <p className="error-message" style={{ color: !isDark ? '#dc2626' : '#ff4d4d', fontSize: '14px', marginBottom: '10px' }}>
              {error}
            </p>
          )}

          <button type="submit" className="btn-register-primary" disabled={loading}>
            {loading ? 'Processing...' : 'Register'}
          </button>
        </form>

        <div className="divider-register">
          <p>or</p>
        </div>

        <button type="button" className="btn-register-secondary" onClick={handleGoogleRegister} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="google-icon"
            style={{ filter: 'none' }}
          />
          Continue with Google
        </button>

        <p className="footer-text">
          Already have an account? <Link to="/login" style={{ color: !isDark ? '#2563EB' : '#a855f7' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}