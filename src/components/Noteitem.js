import React, { useContext } from "react";
import notecontext from "../context/notes/noteContext";
const Noteitem = (props) => {
  const context = useContext(notecontext);
  const { deletenote } = context;

  const { notes, updatenote, viewnote } = props;
  return (
    <div className="col-md-3 my-2">
      <div className="card" style={{ border: "20px", borderRadius: "50px" }}>
        <div
          className="card-body"
          style={{ backgroundColor: "black", color: "white", borderRadius: "12px" }}
        >
          <h5 className="card-title">{notes.title}</h5>
          <p className="card-text">{notes.description}</p>
          <i
            className="fa-solid fa-trash note-action-btn"
            onClick={() => {
              deletenote(notes._id);
            }}
          ></i>
          <i
            className="fa-solid fa-pen-to-square mx-2 note-action-btn"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            onClick={() => {
              updatenote(notes);
            }}
          ></i>
          <i
            className="fa-solid fa-eye mx-2 note-action-btn"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal_2"
            onClick={() => {
              viewnote(notes);
            }}
          ></i>
        </div>
      </div>
    </div>
  );
};

export default Noteitem;
