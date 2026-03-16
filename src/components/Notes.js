import React, { useEffect, useRef, useState, useContext } from "react";
import notecontext from "../context/notes/noteContext";
import Noteitem from "./Noteitem";
import Addnote from "./Addnote";
import { useNavigate } from "react-router-dom";
import ViewNote from "./ViewNote";
import Spinner from "./Spinner";

const Notes = () => {
  const context = useContext(notecontext);
  const navigate = useNavigate();
  const { notes, getallnotes, editnote } = context;

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getallnotes();
    } else {
      navigate("/login");
    }
    // eslint-disable-next-line
  }, []);

  const [note, setnote] = useState({
    id: "",
    etitle: "",
    edescription: "",
    etag: "",
  });

  const ref = useRef(null);
  const refClose = useRef(null);
  const [loading, setLoading] = useState(false);

  const updatenote = (currentnote) => {
    ref.current.click();
    setnote({
      id: currentnote._id,
      etitle: currentnote.title,
      edescription: currentnote.description,
      etag: currentnote.tag,
    });
  };

  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  const viewnote = (currentnote) => {
    setSelectedNote(currentnote);
    setShowViewModal(true);
  };

  const handleclick = async () => {
    setLoading(true);
    await editnote(note.id, note.etitle, note.edescription, note.etag);
    setLoading(false);
    refClose.current.click();
  };

  const onchange = (e) => {
    setnote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Addnote />

      {showViewModal && selectedNote && (
        <ViewNote
          selectedNote={selectedNote}
          onClose={() => setShowViewModal(false)}
        />
      )}

      {/* Hidden trigger for Bootstrap modal */}
      <button
        ref={ref}
        type="button"
        className="d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Launch
      </button>

      {/* Edit Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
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
                id="exampleModalLabel"
                style={{ fontWeight: 700, color: "var(--text-primary)" }}
              >
                ✏️ Edit Note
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
            <div className="modal-body">
              <div className="neu-form-group">
                <label>Title</label>
                <input
                  type="text"
                  className="neu-input"
                  id="etitle"
                  name="etitle"
                  placeholder="Title"
                  onChange={onchange}
                  value={note.etitle}
                />
              </div>
              <div className="neu-form-group">
                <label>Description</label>
                <textarea
                  className="neu-textarea"
                  id="edescription"
                  name="edescription"
                  placeholder="Description"
                  onChange={onchange}
                  value={note.edescription}
                />
              </div>
              <div className="neu-form-group">
                <label>Tag</label>
                <input
                  type="text"
                  className="neu-input"
                  id="etag"
                  name="etag"
                  placeholder="Tag"
                  onChange={onchange}
                  value={note.etag}
                />
              </div>
            </div>
            <div
              className="modal-footer"
              style={{ border: "none", paddingTop: 0, gap: "10px" }}
            >
              <button
                ref={refClose}
                type="button"
                className="neu-btn"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                type="button"
                className="neu-btn neu-btn-primary"
                onClick={handleclick}
                disabled={
                  loading ||
                  note.etitle.length < 3 ||
                  note.edescription.length < 5
                }
              >
                {loading && <Spinner />}
                Update Note
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Notes Grid */}
      <div style={{ marginTop: "30px" }}>
        <h3 className="neu-section-title">📋 Your Notes</h3>
        {notes.length === 0 ? (
          <p style={{ color: "var(--text-muted)", textAlign: "center" }}>
            No notes to display. Add a note above!
          </p>
        ) : (
          <div className="notes-grid">
            {notes.map((n) => (
              <Noteitem
                key={n._id}
                updatenote={updatenote}
                viewnote={viewnote}
                notes={n}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Notes;
