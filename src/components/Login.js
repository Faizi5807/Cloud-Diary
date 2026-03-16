import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PersonFill } from "react-bootstrap-icons";
import BACKEND_URL from "../config";
import Spinner from "./Spinner";

const Login = (props) => {
  let navigate = useNavigate();
  const [Credentials, setCredentials] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: Credentials.email,
          password: Credentials.password,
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
        "Failed to connect to server. Please check your internet connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  const onchange = (e) => {
    setCredentials({ ...Credentials, [e.target.name]: e.target.value });
  };
  return (
    <div
      className="container my-5 p-4"
      style={{
        backgroundColor: props.mode === "dark" ? "white" : "black",
        border: props.mode === "dark" ? "1px solid white" : "1px solid black",
        maxWidth: "500px",
        width: "95%",
        margin: "auto",
        borderRadius: "10px",
      }}
    >
      <div className="d-flex justify-content-center">
        <PersonFill
          style={{
            color: props.mode === "dark" ? "black" : "white",
            width: "70px",
            height: "70px",
            paddingTop: "5px",
          }}
        />
      </div>
      <div className="signup-heading text-center">
        <h2
          className="my-4"
          style={{
            color: props.mode === "dark" ? "black" : "white",
          }}
        >
          Login to Continue
        </h2>
      </div>

      <form onSubmit={handlesubmit}>
        <div className="mb-3">
          <label
            htmlFor="email"
            className="form-label"
            style={{
              color: props.mode === "dark" ? "black" : "white",
            }}
          >
            Email address
          </label>
          <input
            style={{
              backgroundColor: props.mode === "dark" ? "black" : "white",
              color: props.mode === "dark" ? "white" : "black",
            }}
            type="text"
            className="form-control"
            id="email"
            name="email"
            value={Credentials.email}
            aria-describedby="emailHelp"
            onChange={onchange}
          />
        </div>
        <div className="mb-3">
          <label
            htmlFor="password"
            className="form-label"
            style={{
              color: props.mode === "dark" ? "black" : "white",
            }}
          >
            Password
          </label>
          <input
            style={{
              backgroundColor: props.mode === "dark" ? "black" : "white",
              color: props.mode === "dark" ? "white" : "black",
            }}
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={Credentials.password}
            onChange={onchange}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button type="submit" className="btn btn-primary d-flex align-items-center gap-2" disabled={loading}>
            {loading && <Spinner />}
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;

