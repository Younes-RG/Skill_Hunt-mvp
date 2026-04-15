import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"; // Réutilise le même CSS pour la cohérence

export default function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const handleChange = (e) => setCredentials({ ...credentials, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/token/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (data.status === true) {
        // Connexion réussie ! Les cookies sont déjà gérés par le navigateur
        console.log("Login successful");
        navigate("/dashboard"); // Remplace par ta page d'accueil après login
      } else {
        // Affiche "Authentication failed" ou les détails du crash
        setError(data.details || "Invalid email or password");
      }
    } catch (err) {
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-bg">
      <div className="card">
        <div className="title-create">Login to SkillHunt</div>
        <form className="form" onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input type="email" name="email" placeholder="example@gmail.com" onChange={handleChange} required />
          
          <label>Password</label>
          <input type="password" name="password" placeholder="••••••••" onChange={handleChange} required />

          {error && <p className="error-message" style={{color: 'red'}}>{error}</p>}

          <button type="submit" className="btn-primary" disabled={loading} style={{marginTop: '20px'}}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="footer-text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}