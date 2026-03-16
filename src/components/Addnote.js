import React, { useState, useContext } from "react";
import notecontext from "../context/notes/noteContext";
import Spinner from "./Spinner";

const Addnote = (props) => {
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
    <div
      className="container my-3 p-4"
      style={{
        backgroundColor: props.mode === "dark" ? "white" : "#00002B",
        border: props.mode === "dark" ? "1px solid white" : "1px solid black",
        maxWidth: "600px",
        width: "100%",
        margin: "auto",
        borderRadius: "10px",
      }}
    >
      <h3
        className="my-3"
        style={{
          color: props.mode === "dark" ? "black" : "white",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        Add a Note
      </h3>
      <div className="mb-3">
        <label
          htmlFor="title"
          className="form-label"
          style={{
            color: props.mode === "dark" ? "black" : "white",
          }}
        >
          Title
        </label>
        <input
          style={{
            backgroundColor: props.mode === "dark" ? "black" : "white",
            color: props.mode === "dark" ? "white" : "black",
          }}
          type="text"
          className="form-control"
          id="title"
          name="title"
          placeholder="Title"
          onChange={onchange}
          value={note.title}
        />
      </div>
      <div className="mb-3">
        <label
          htmlFor="description"
          className="form-label"
          style={{
            color: props.mode === "dark" ? "black" : "white",
          }}
        >
          Description
        </label>
        <textarea
          style={{
            backgroundColor: props.mode === "dark" ? "black" : "white",
            color: props.mode === "dark" ? "white" : "black",
          }}
          value={note.description}
          type="text"
          className="form-control"
          id="description"
          name="description"
          placeholder="Description"
          onChange={HOC}
        />
      </div>
      <div className="mb-3">
        <label
          htmlFor="tag"
          className="form-label"
          style={{
            color: props.mode === "dark" ? "black" : "white",
          }}
        >
          Tag
        </label>
        <input
          style={{
            backgroundColor: props.mode === "dark" ? "black" : "white",
            color: props.mode === "dark" ? "white" : "black",
          }}
          type="text"
          className="form-control"
          id="tag"
          name="tag"
          placeholder="tag"
          onChange={onchange}
          value={note.tag}
        />
      </div>
      <div className="d-flex flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-primary d-flex align-items-center gap-2"
          onClick={handleclick}
          disabled={loading || note.title.length < 3 || note.description.length < 5}
        >
          {loading && <Spinner />}
          Add Note
        </button>
        <button type="button" className="btn btn-danger" onClick={refresh}>
          Clear
        </button>
        <button
          type="button"
          className="btn btn-success"
          onClick={handleCopyClick}
        >
          Copy
        </button>
      </div>
    </div>
  );
};

export default Addnote;
