import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BACKEND_URL from "../config";
import Spinner from "./Spinner";
import { useGoogleLogin } from "@react-oauth/google";

const AuthPage = ({ defaultTab = "login" }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [loading, setLoading] = useState(false);

  // Login state
  const [loginCreds, setLoginCreds] = useState({ email: "", password: "" });

  // Register state
  const [registerCreds, setRegisterCreds] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLoginChange = (e) => {
    setLoginCreds({ ...loginCreds, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterCreds({ ...registerCreds, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: loginCreds.email,
          password: loginCreds.password,
        }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const json = await response.json();
      if (json.success) {
        localStorage.setItem("token", json.authtoken);
        navigate("/");
      } else {
        alert(json.error || "Invalid Credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert(
        "Failed to connect to server. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (registerCreds.password !== registerCreds.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/auth/createuser`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name: registerCreds.name,
          email: registerCreds.email,
          password: registerCreds.password,
        }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const json = await response.json();
      if (json.success) {
        localStorage.setItem("token", json.authtoken);
        navigate("/");
      } else {
        alert(json.error || "Some Error Occurred");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert(
        "Failed to connect to server. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Google OAuth — implicit flow gives access_token, backend fetches user profile
  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        const response = await fetch(`${BACKEND_URL}/api/auth/google`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ accessToken: tokenResponse.access_token }),
        });
        const json = await response.json();
        if (json.success) {
          localStorage.setItem("token", json.authtoken);
          navigate("/");
        } else {
          alert(json.error || "Google sign-in failed. Please try again.");
        }
      } catch (error) {
        console.error("Google auth error:", error);
        alert("Failed to sign in with Google. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    onError: () => alert("Google sign-in failed. Please try again."),
  });

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="neu-card">
          <h1 className="auth-heading">Welcome Back!</h1>
          <p className="auth-subheading">
            Please login or register to continue!
          </p>

          {/* Tabs */}
          <div className="neu-tabs">
            <button
              type="button"
              className={`neu-tab ${activeTab === "login" ? "active" : ""}`}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              type="button"
              className={`neu-tab ${activeTab === "register" ? "active" : ""}`}
              onClick={() => setActiveTab("register")}
            >
              Register
            </button>
          </div>

          {/* Login Form */}
          {activeTab === "login" && (
            <form onSubmit={handleLogin}>
              <div className="neu-form-group">
                <input
                  type="email"
                  className="neu-input"
                  placeholder="Email"
                  name="email"
                  value={loginCreds.email}
                  onChange={handleLoginChange}
                  required
                />
              </div>
              <div className="neu-form-group">
                <input
                  type="password"
                  className="neu-input"
                  placeholder="Password"
                  name="password"
                  value={loginCreds.password}
                  onChange={handleLoginChange}
                  required
                />
              </div>
              <button
                type="submit"
                className="neu-btn"
                style={{ width: "100%" }}
                disabled={loading}
              >
                {loading && <Spinner />}
                Login
              </button>
            </form>
          )}

          {/* Register Form */}
          {activeTab === "register" && (
            <form onSubmit={handleRegister}>
              <div className="neu-form-group">
                <input
                  type="text"
                  className="neu-input"
                  placeholder="Full Name"
                  name="name"
                  value={registerCreds.name}
                  onChange={handleRegisterChange}
                  required
                  minLength={3}
                />
              </div>
              <div className="neu-form-group">
                <input
                  type="email"
                  className="neu-input"
                  placeholder="Email"
                  name="email"
                  value={registerCreds.email}
                  onChange={handleRegisterChange}
                  required
                />
              </div>
              <div className="neu-form-group">
                <input
                  type="password"
                  className="neu-input"
                  placeholder="Password"
                  name="password"
                  value={registerCreds.password}
                  onChange={handleRegisterChange}
                  required
                  minLength={5}
                />
              </div>
              <div className="neu-form-group">
                <input
                  type="password"
                  className="neu-input"
                  placeholder="Confirm Password"
                  name="confirmPassword"
                  value={registerCreds.confirmPassword}
                  onChange={handleRegisterChange}
                  required
                  minLength={5}
                />
              </div>
              <button
                type="submit"
                className="neu-btn"
                style={{ width: "100%" }}
                disabled={loading}
              >
                {loading && <Spinner />}
                Register
              </button>
            </form>
          )}

          {/* Social Sign-In — works for both login and signup (upsert) */}
          <div className="google-divider">
            <span>or continue with</span>
          </div>
          <div className="social-btn-row">
            <button
              type="button"
              className="social-icon-btn"
              onClick={() => loginWithGoogle()}
              disabled={loading}
              title="Sign in with Google"
            >
              <svg width="20" height="20" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path fill="#EA4335" d="M24 9.5c3.14 0 5.95 1.08 8.17 2.85l6.09-6.09C34.46 3.19 29.52 1 24 1 14.82 1 7.07 6.48 3.69 14.22l7.1 5.52C12.45 13.67 17.77 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.52 24.5c0-1.64-.15-3.22-.42-4.75H24v9h12.7c-.55 2.96-2.2 5.47-4.68 7.16l7.19 5.59C43.35 37.1 46.52 31.27 46.52 24.5z"/>
                <path fill="#FBBC05" d="M10.79 28.26A14.6 14.6 0 0 1 9.5 24c0-1.48.26-2.91.72-4.26l-7.1-5.52A23.94 23.94 0 0 0 0 24c0 3.87.93 7.52 2.57 10.74l8.22-6.48z"/>
                <path fill="#34A853" d="M24 47c5.52 0 10.16-1.83 13.54-4.97l-7.19-5.59c-1.83 1.23-4.17 1.96-6.35 1.96-6.23 0-11.55-4.17-13.21-9.74l-8.22 6.48C7.07 41.52 14.82 47 24 47z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
