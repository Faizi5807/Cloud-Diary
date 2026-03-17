import React from "react";

const ViewNote = ({ selectedNote, onClose }) => {
  const handleCopyClick = () => {
    if (!selectedNote) return;
    navigator.clipboard.writeText(
      selectedNote.title + "\n" + selectedNote.description
    );
  };

  const textToSpeech = () => {
    if (!selectedNote) return;
    const Speech = new SpeechSynthesisUtterance();
    const message = selectedNote.title + " " + selectedNote.description;
    Speech.lang = "en";
    Speech.text = message;
    window.speechSynthesis.speak(Speech);
  };

  return (
    <>
      {/* Bootstrap Modal for view note */}
      <div
        className="modal fade"
        id="exampleModal_2"
        tabIndex={-1}
        aria-labelledby="viewNoteModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div
            className="modal-content"
            style={{
              background: "var(--bg-card)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-raised-lg)",
              border: "none",
            }}
          >
            <div
              className="modal-header"
              style={{ border: "none", paddingBottom: 0 }}
            >
              <h5
                className="modal-title"
                id="viewNoteModalLabel"
                style={{ fontWeight: 700, color: "var(--text-primary)" }}
              >
                👁️ Your Note
              </h5>
              <button
                type="button"
                className="neu-btn-icon"
                data-bs-dismiss="modal"
                aria-label="Close"
                style={{ width: "30px", height: "30px", fontSize: "0.7rem" }}
              >
                ✕
              </button>
            </div>
            <div className="modal-body neu-modal-body">
              <div
                style={{
                  background: "var(--bg-input)",
                  boxShadow: "var(--shadow-inset)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px",
                  marginBottom: "12px",
                  maxHeight: "400px",
                  overflowY: "auto",
                }}
              >
                <h5
                  style={{
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginBottom: "10px",
                    overflowWrap: "break-word",
                    wordBreak: "break-word",
                  }}
                >
                  {selectedNote?.title}
                </h5>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    margin: 0,
                    whiteSpace: "pre-wrap",
                    overflowWrap: "break-word",
                    wordBreak: "break-word",
                  }}
                >
                  {selectedNote?.description}
                </p>
              </div>
              {selectedNote?.tag && (
                <span
                  style={{
                    display: "inline-block",
                    padding: "3px 10px",
                    background: "var(--bg-btn-hover)",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                    boxShadow: "var(--shadow-inset-sm)",
                  }}
                >
                  #{selectedNote.tag}
                </span>
              )}
            </div>
            <div
              className="modal-footer"
              style={{
                border: "none",
                paddingTop: 0,
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                className="neu-btn neu-btn-success"
                data-bs-dismiss="modal"
                onClick={handleCopyClick}
              >
                📋 Copy
              </button>
              <button
                type="button"
                className="neu-btn neu-btn-warning"
                data-bs-dismiss="modal"
                onClick={textToSpeech}
              >
                🔊 Speak
              </button>
              <button
                type="button"
                className="neu-btn"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewNote;
