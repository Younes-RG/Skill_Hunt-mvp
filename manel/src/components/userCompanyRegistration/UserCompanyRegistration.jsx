import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./UserCompanyRegistration.css";
import google from "../../assets/google.png"
import github from "../../assets/github.png"

export default function RegisterPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const type = params.get("type");

  const [isCompany, setIsCompany] = useState(type === "company");
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="page-bg">
      <div className="logo-box-register">
          <div className="logo-icon" />
          <div className="logo-text">SkillHunt</div>
        </div>
      <div className="card">
        

       
        <div className="title-create">Create Your Account</div>
        <p className="subtitle-register">Join thousands finding their perfect match</p>

       
        <div className="role-switch">
          <button
            className={`role ${!isCompany ? "active" : ""}`}
            onClick={() => setIsCompany(false)}
          >
            I'm a User
          </button>

          <button
            className={`role ${isCompany ? "active" : ""}`}
            onClick={() => setIsCompany(true)}
          >
            I'm a Company
          </button>
        </div>

      
        <form className="form">
          {!isCompany ? (
            <>
              <label>Full Name</label>
              <input type="text" placeholder="Chloe Doe" />

              <label>Email Address</label>
              <input type="email" placeholder="you@example.com" />

              <label>Password</label>
              <div className="input-icon" >
                <input type={showPassword ? "text" : "password"} placeholder="Create a strong password" />
                <span onClick={() => setShowPassword(!showPassword)}>👁</span>
              </div>

              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm your password" />
            </>
          ) : (
            <>
              <label>Company Name</label>
              <input type="text" placeholder="Enter the name" />

              <label>Contact Person Name</label>
              <input type="text" placeholder="Jane Smith" />

              <label>Company Email</label>
              <input type="email" placeholder="contact@company.com" />

                <label>Password</label>
              <div className="input-icon">
              <input type={showPassword ? "text" : "password"} placeholder="Create a strong password" />
              <span onClick={() => setShowPassword(!showPassword)}>👁</span>
              </div>
              
              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm your password" />
            </>
          )}

          <p className="tos">
            By creating an account, you agree to our{" "}
            <a href="#">Terms of Service</a> and{" "}
            <a href="#">Privacy Policy</a>.
          </p>

          <button type="submit" className="btn-primary">
            {isCompany ? "Create Company Account" : "Create User Account"}
          </button>
        </form>

     
        <div className="divider-register">
          <div></div>
          <p>Or continue with</p>
          <div></div>
        </div>

       
        <div className="oauth">
          <button>
            <div className="iconAndName">
              <img className="google-icon"src={google} alt=''/>
            Google
            </div>
             
            </button>
          <button>
            <div className="iconAndName">
              <img className="github-icon" src={github} alt=''/>
             GitHub
            </div>
               </button>
        </div>

      
        <p className="footer-text">
          Already have an account? <a href="#">Login</a>
        </p>

        
      </div>
      <Link to="/">
      <p className="back-home">← Back to home</p>
      </Link>
      
    </div>
  );
}