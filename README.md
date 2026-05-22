# ☁️ CloudDiary — Secure MERN Note-Taking Web Application

CloudDiary is a feature-rich, secure, and modern cloud-based note-taking application built on the MERN (MongoDB, Express, React, Node) stack. It features a stunning Neumorphic design interface, advanced token-based user authentication, integration with Google OAuth, clipboard helpers, and built-in text-to-speech capabilities.

## 🚀 Live Demo

Access the deployed application here: **[CloudDiary Live](https://cloud-diary-gbwj.vercel.app/login)**
*   **Frontend Hosting:** Vercel
*   **Backend Hosting:** Render
*   **Database:** MongoDB Atlas (Cloud)

---

## ✨ Key Features & Functionality

### 1. 🔒 Advanced Authentication & Authorization
*   **Traditional Auth:** Register and log in securely using your name, email, and password. Inputs are validated on both client and server sides.
*   **Google OAuth 2.0 Integration:** Quick sign-in using Google accounts (OAuth implicit flow). Syncs user profile pictures and details seamlessly.
*   **Advanced Token Management:**
    *   Uses short-lived JSON Web Tokens (JWT) for API request authorization.
    *   Generates secure, long-lived refresh tokens stored in MongoDB and delivered via **`httpOnly` secure cookies**.
    *   An automated silent-refresh interceptor (`authFetch` API wrapper) automatically obtains new access tokens before they expire, ensuring a seamless user session without requiring re-login.
*   **Password Hashing:** Implemented with `bcryptjs` for secure password storage in MongoDB.

### 2. 📝 Full-Featured Notes CRUD Management
*   **Create:** Instantly add new notes with a Title, Description, and Tags (defaults to `#general`).
*   **Read:** Fetch and display notes in a clean grid, sorted in real-time by the most recently updated.
*   **Update:** Edit existing notes within a modern modal interface.
*   **Delete:** Instantly remove notes with server-side validation ensuring users can only delete their own data.

### 3. 🔊 Accessibility & Utilities
*   **Text-to-Speech (TTS):** Features a built-in **"Speak"** utility that reads your notes aloud using the native HTML5 Web Speech API (`speechSynthesis`).
*   **One-Click Copy:** Quickly copy the note title and content to your clipboard with a single click.
*   **Text Utility Helpers:** Clear input states instantly or copy input drafts in one click.

### 4. 🎨 Modern Neumorphic Styling (Soft UI)
*   Clean, premium neumorphic visual theme with realistic shadows, inset input styles, custom tabs, interactive buttons, and soft color palettes.
*   Fully responsive grid layouts optimized for mobile, tablet, and desktop views.

---

## 🛠️ Technology Stack

| Layer | Technology | Key Libraries / Utilities |
| :--- | :--- | :--- |
| **Frontend** | React (v18) | React Router DOM (v6), `@react-oauth/google` for social sign-in, Bootstrap CSS (modals & structures), Bootstrap Icons. |
| **Backend** | Node.js, Express.js | `express` (v5), `cors`, `cookie-parser` for secure cookies, `dotenv` for environment configuration. |
| **Database** | MongoDB | `mongoose` for object data modeling, index/query management. |
| **Security** | JWT & OAuth | `jsonwebtoken` for access tokens, `google-auth-library` for Google authentication token verification, `bcryptjs` for password hashing. |
# Credentials
Here are the credentials of an already registered user Email:"mesimom@gmail.com" Password: "123456"
