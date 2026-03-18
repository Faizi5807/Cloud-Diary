import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BACKEND_URL from "../config";
import Spinner from "./Spinner";
import { GoogleLogin } from "@react-oauth/google";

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

  // Google OAuth — verify credential (ID token) on backend
  const handleGoogleSuccess = async (authResponse) => {
    const { credential } = authResponse;
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential }),
      });
      const json = await response.json();
      console.log("this is json", json);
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
  };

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
                className="neu-btn neu-btn-primary"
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
                className="neu-btn neu-btn-primary"
                style={{ width: "100%" }}
                disabled={loading}
              >
                {loading && <Spinner />}
                Register
              </button>
            </form>
          )}

          {/* Google Sign-In — works for both login and signup (upsert) */}
          <div className="google-divider">
            <span>or continue with</span>
          </div>
          <div className="google-btn-wrapper">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => alert("Google sign-in failed. Please try again.")}
              useOneTap={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
