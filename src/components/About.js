import React from "react";

const About = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "calc(100vh - 140px)",
        padding: "20px",
      }}
    >
      <div className="neu-card" style={{ maxWidth: "600px", width: "100%" }}>
        <h2
          style={{
            color: "var(--text-primary)",
            fontWeight: 700,
            marginBottom: "16px",
          }}
        >
          ☁️ About CloudDiary
        </h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "12px", lineHeight: 1.7 }}>
          Welcome to CloudDiary, your secure cloud-based note-taking app!
        </p>
        <p style={{ color: "var(--text-secondary)", marginBottom: "16px", lineHeight: 1.7 }}>
          With CloudDiary, you can:
        </p>
        <ul style={{ marginLeft: "20px", marginBottom: "16px" }}>
          <li style={{ color: "var(--text-muted)", marginBottom: "8px" }}>
            📝 Take and save your notes securely
          </li>
          <li style={{ color: "var(--text-muted)", marginBottom: "8px" }}>
            🏷️ Organize your notes with tags
          </li>
          <li style={{ color: "var(--text-muted)", marginBottom: "8px" }}>
            🌍 Access your notes from any device
          </li>
          <li style={{ color: "var(--text-muted)", marginBottom: "8px" }}>
            🔊 Listen to your notes with text-to-speech
          </li>
        </ul>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
          Start organizing your thoughts and ideas today with CloudDiary!
        </p>
      </div>
    </div>
  );
};

export default About;
