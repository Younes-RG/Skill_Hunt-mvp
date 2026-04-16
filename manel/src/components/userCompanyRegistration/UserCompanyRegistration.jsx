import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./UserCompanyRegistration.css";
import google from "../../assets/google.png";
import github from "../../assets/github.png";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [isCompany, setIsCompany] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "", email: "", password: "", confirmPassword: "",
    companyName: "", contactName: ""
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);


const parts = formData.fullName.trim().split(/\s+/); // Sépare par les espaces
const firstName = parts[0] || ""; // Le premier mot
const lastName = parts.slice(1).join(" ") || ""; // Tout le reste (pour les noms composés)

const payload = {
  email: formData.email,
  password: formData.password,
  first_name: firstName,   // Envoie "Ahmed"
  last_name: lastName,     // Envoie "Jawad"
  role: isCompany ? "COMPANY" : "CANDIDATE",
  company_name: isCompany ? formData.companyName : "",
  contact_name: isCompany ? formData.contactName : "",
};
    try {
      
      const response = await fetch("http://localhost:8000/api/registration/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials:"include",
      });
      const data = await response.json();
      if (data.status === true) {
        navigate("/dashboard");
      } else {
        setError(data.details || "Registration failed");
      }
    } catch (err) {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-bg">
      <div className="logo-box-register">
        <div className="logo-icon" />
        <div className="logo-text">SkillHunt</div>
      </div>
      
      <div className="card">
        <div className="title-create">Create Your Account</div>
        
        <div className="role-switch">
          <button
            type="button"
            className={`role ${!isCompany ? "active" : ""}`}
            onClick={() => setIsCompany(false)}
          >
            User
          </button>
          <button
            type="button"
            className={`role ${isCompany ? "active" : ""}`}
            onClick={() => setIsCompany(true)}
          >
            Company
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {!isCompany ? (
            <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} required />
          ) : (
            <>
              <input type="text" name="companyName" placeholder="Company Name" onChange={handleChange} required />
              <input type="text" name="contactName" placeholder="Contact Name" onChange={handleChange} required />
            </>
          )}

          <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} required />

          {error && <p className="error-message" style={{ color: '#ff4d4d', fontSize: '14px', marginBottom: '10px' }}>{error}</p>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Processing..." : "Register"}
          </button>
        </form>

        {/* --- SECTION OAUTH RESTAURÉE --- */}
        <div className="oauth">
          <button type="button">
            <img className="google-icon" src={google} alt="Google" /> Google
          </button>
          <button type="button">
            <img className="github-icon" src={github} alt="GitHub" /> GitHub
          </button>
        </div>

        <p className="footer-text">
          Already have an account? <Link to="/login" style={{color: '#a855f7'}}>Login</Link>
        </p>
      </div>
    </div>
  );
}