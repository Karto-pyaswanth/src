import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../assets/css/Login.css";

// --- UPDATED IMPORTS ---
import ariseLogo from "../../assets/images/ariselogo1.svg";
// This is your single image that includes the illustration AND the blue footer
import loginVisualWithFooter from "../../assets/images/illustrator.svg";
import footer from '../../assets/images/footer.svg'
import emailIcon from "../../assets/images/email.svg";
import lockIcon from "../../assets/images/LockIcon.svg";
import eyeVisibleIcon from "../../assets/images/OpenEyeIcon.svg";
import eyeHiddenIcon from "../../assets/images/CloseEyeIcon.svg"; // Make sure this is a different icon

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock API call
    setTimeout(() => {
      if (email === "admin@gmail.com" && password === "admin") {
        toast.success("Login successful!");
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } else {
        toast.error("Invalid credentials. Please try again.");
        setIsSubmitting(false);
      }
    }, 1000);
  };

  return (
    <>
      <div className="login-page-container">
        {/* Left Panel */}
        <div className="login-left-panel">
          <header className="left-panel-header">
            <img src={ariseLogo} alt="Arise4U Logo" className="arise-logo" />
          </header>
          <main className="left-panel-main">
            {/* The single image with the footer is displayed here */}
            <img src={loginVisualWithFooter} alt="Login Illustration with footer logos" className="login-illustration" />
          </main>
          <img src={footer} alt="Login Illustration with footer logos" className="footer-illustration" />
        </div>

        {/* Right Panel */}
        <div className="login-right-panel">
          {/* --- THIS IS THE CHANGE --- */}
          {/* The h2 is now a direct child of login-right-panel, outside the form wrapper */}
          <h2 className="main-heading">Sign in to continue your journey</h2>

          <div className="login-form-wrapper">
            {/* The h2 has been moved from here */}
            <h3 className="welcome-heading">
            <span> Welcome to ARISE</span>
            </h3>

            <form onSubmit={handleLogin} className="login-form">
              <div className="input-group">
                <label htmlFor="email">Email</label>
                <div className="input-container">
                  <img src={emailIcon} alt="Email" className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter Your Email ID"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="password">Password</label>
                <div className="input-container">
                  <img src={lockIcon} alt="Password" className="input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    placeholder="Enter Your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <img
                    src={showPassword ? eyeVisibleIcon : eyeHiddenIcon}
                    alt="Toggle password visibility"
                    className="toggle-password-icon"
                    onClick={togglePasswordVisibility}
                  />
                </div>
              </div>

              <div className="forgot-password-container">
                <a href="/forgot-password">Forgot Password ?</a>
              </div>

              <button type="submit" className="signin-btn" disabled={isSubmitting}>
                {isSubmitting ? "Signing In..." : "Sign In"}
              </button>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </>
  );
};

export default Login;