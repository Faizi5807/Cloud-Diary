import React, { useContext, useState } from "react";
import notecontext from "../context/notes/noteContext";
import Spinner from "./Spinner";

const Noteitem = ({ notes, updatenote, viewnote }) => {
  const context = useContext(notecontext);
  const { deletenote } = context;
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    await deletenote(notes._id);
    setLoading(false);
  };

  return (
    <div className="neu-card-sm">
      <h5
        style={{
          color: "var(--text-primary)",
          fontWeight: 600,
          marginBottom: "8px",
          fontSize: "1.05rem",
        }}
      >
        {notes.title}
      </h5>
      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: "0.9rem",
          marginBottom: "12px",
          lineHeight: 1.5,
        }}
      >
        {notes.description && notes.description.length > 80
          ? notes.description.substring(0, 80) + "..."
          : notes.description}
      </p>
      {notes.tag && (
        <span
          style={{
            display: "inline-block",
            padding: "3px 10px",
            background: "var(--bg-btn-hover)",
            borderRadius: "var(--radius-sm)",
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            marginBottom: "12px",
            boxShadow: "var(--shadow-inset-sm)",
          }}
        >
          #{notes.tag}
        </span>
      )}
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <button
          className="neu-btn-icon"
          onClick={handleDelete}
          disabled={loading}
          title="Delete"
        >
          {loading ? <Spinner /> : <i className="fa-solid fa-trash" style={{ fontSize: "0.8rem" }} />}
        </button>
        <button
          className="neu-btn-icon"
          data-bs-toggle="modal"
          data-bs-target="#exampleModal"
          onClick={() => updatenote(notes)}
          title="Edit"
        >
          <i className="fa-solid fa-pen-to-square" style={{ fontSize: "0.8rem" }} />
        </button>
        <button
          className="neu-btn-icon"
          data-bs-toggle="modal"
          data-bs-target="#exampleModal_2"
          onClick={() => viewnote(notes)}
          title="View"
        >
          <i className="fa-solid fa-eye" style={{ fontSize: "0.8rem" }} />
        </button>
      </div>
    </div>
  );
};

export default Noteitem;
