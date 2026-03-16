import React, { useState, useContext } from "react";
import notecontext from "../context/notes/noteContext";
import Spinner from "./Spinner";

const Addnote = () => {
  const context = useContext(notecontext);
  const { addnote } = context;
  const [text, setText] = useState("");
  const [note, setnote] = useState({ title: "", description: "", tag: "" });
  const [loading, setLoading] = useState(false);

  const refresh = () => {
    setText("");
  };

  const resetNote = () => {
    setnote({ title: "", description: "", tag: "" });
    refresh();
  };

  const handleclick = async () => {
    setLoading(true);
    await addnote(note.title, note.description, note.tag);
    resetNote();
    setLoading(false);
  };

  const onchange = (e) => {
    setnote({ ...note, [e.target.name]: e.target.value });
  };

  const handleCopyClick = () => {
    navigator.clipboard.writeText(text);
  };

  const HOC = (e) => {
    setText(e.target.value);
    setnote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <div className="neu-card" style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h3 className="neu-section-title">📝 Add a Note</h3>

      <div className="neu-form-group">
        <label>Title</label>
        <input
          type="text"
          className="neu-input"
          name="title"
          placeholder="Enter title..."
          onChange={onchange}
          value={note.title}
        />
      </div>

      <div className="neu-form-group">
        <label>Description</label>
        <textarea
          className="neu-textarea"
          name="description"
          placeholder="Enter description..."
          onChange={HOC}
          value={note.description}
        />
      </div>

      <div className="neu-form-group">
        <label>Tag</label>
        <input
          type="text"
          className="neu-input"
          name="tag"
          placeholder="Enter tag..."
          onChange={onchange}
          value={note.tag}
        />
      </div>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button
          type="button"
          className="neu-btn neu-btn-primary"
          onClick={handleclick}
          disabled={loading || note.title.length < 3 || note.description.length < 5}
        >
          {loading && <Spinner />}
          Add Note
        </button>
        <button type="button" className="neu-btn neu-btn-danger" onClick={refresh}>
          Clear
        </button>
        <button type="button" className="neu-btn neu-btn-success" onClick={handleCopyClick}>
          Copy
        </button>
      </div>
    </div>
  );
};

export default Addnote;
