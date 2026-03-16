// src/config.js
// Universal backend URL config

const BACKEND_URL =
  process.env.REACT_APP_BACKEND_URL ||
  "https://cloud-diary-t7tj.onrender.com" ||
  "http://localhost:5000";

export default BACKEND_URL;
