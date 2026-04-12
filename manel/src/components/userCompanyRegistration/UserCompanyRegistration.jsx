import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./UserCompanyRegistration.css";
import google from "../../assets/google.png";
import github from "../../assets/github.png";

export default function RegisterPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const type = params.get("type");

  const [isCompany, setIsCompany] = useState(type === "company");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    companyName: "",
    contactName: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // 1. Validations de base
    if (!formData.email || !formData.password) {
      setError("Please fill all required fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
  const response = await fetch("http://127.0.0.1:8000/api/register/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: formData.email,
      password: formData.password,
      role: isCompany ? "company" : "user",
      full_name: formData.fullName,
      company_name: formData.companyName,
      contact_name: formData.contactName,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  console.log("User created:", data);

  // 👉 Optionnel : stocker token si ton backend en renvoie
  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  navigate("/dashboard");

} catch (err) {
  setError(err.message);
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
        <p className="subtitle-register">
          Join thousands finding their perfect match
        </p>

        <div className="role-switch">
          <button
            type="button"
            className={`role ${!isCompany ? "active" : ""}`}
            onClick={() => setIsCompany(false)}
          >
            I'm a User
          </button>

          <button
            type="button"
            className={`role ${isCompany ? "active" : ""}`}
            onClick={() => setIsCompany(true)}
          >
            I'm a Company
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {!isCompany ? (
            <>
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                placeholder="Chloe Doe"
                onChange={handleChange}
              />

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />

              <label>Password</label>
              <div className="input-icon">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <span 
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ cursor: "pointer" }}
                >
                  {showPassword ? "🙈" : "👁"}
                </span>
              </div>

              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </>
          ) : (
            <>
              <label>Company Name</label>
              <input
                type="text"
                name="companyName"
                placeholder="Enter the name"
                value={formData.companyName}
                onChange={handleChange}
              />

              <label>Contact Person Name</label>
              <input
                type="text"
                name="contactName"
                placeholder="Jane Smith"
                value={formData.contactName}
                onChange={handleChange}
              />

              <label>Company Email</label>
              <input
                type="email"
                name="email"
                placeholder="contact@company.com"
                value={formData.email}
                onChange={handleChange}
              />

              <label>Password</label>
              <div className="input-icon">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <span 
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ cursor: "pointer" }}
                >
                  {showPassword ? "🙈" : "👁"}
                </span>
              </div>

              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </>
          )}

          {error && <p className="error">{error}</p>}

          <p className="tos">
            By creating an account, you agree to our{" "}
            <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
          </p>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading
              ? "Creating account..."
              : isCompany
              ? "Create Company Account"
              : "Create User Account"}
          </button>
        </form>

        <div className="divider-register">
          <div></div>
          <p>Or continue with</p>
          <div></div>
        </div>

        <div className="oauth">
          <button type="button">
            <div className="iconAndName">
              <img className="google-icon" src={google} alt="" />
              Google
            </div>
          </button>
          <button type="button">
            <div className="iconAndName">
              <img className="github-icon" src={github} alt="" />
              GitHub
            </div>
          </button>
        </div>

        <p className="footer-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

      <Link to="/">
        <p className="back-home">← Back to home</p>
      </Link>
    </div>
  );
}