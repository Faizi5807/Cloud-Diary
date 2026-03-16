import { React, useEffect, useRef, useState } from "react";
import notecontext from "../context/notes/noteContext";
import { useContext } from "react";
import Noteitem from "./Noteitem";
import Addnote from "./Addnote";
import { useNavigate } from "react-router-dom";
import ViewNote from "./ViewNote";
import Spinner from "./Spinner";

const Notes = (props) => {
  const context = useContext(notecontext);
  let navigate = useNavigate();
  const { notes, getallnotes, editnote } = context;
  useEffect(() => {
    if (localStorage.getItem("token")) {
      getallnotes();
    } else {
      navigate("/login");
    }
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
  const [showViewModal, setShowViewModal] = useState(false); // State to control modal visibility
  const [selectedNote, setSelectedNote] = useState(note);
  const viewnote = (currentnote) => {
    setSelectedNote(currentnote); // Store the selected note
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

      {showViewModal && (
        <ViewNote
          selectedNote={selectedNote}
          onClose={() => setShowViewModal(false)}
        />
      )}
      <>
        {/* Modal */}
        <div
          className="modal fade "
          id="exampleModal"
          tabIndex={-1}
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          {/* Button to trigger modal - using ref to click this programmatically */}
          <button
            ref={ref}
            type="button"
            className="btn btn-primary d-none"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
          >
            Launch demo modal
          </button>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="exampleModalLabel">
                  Edit Note
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body">
                <div className="conatiner my-3">
                  <div className="mb-3">
                    <label
                      htmlFor="etitle"
                      className="form-label"
                      style={{
                        color: props.mode === "dark" ? "white" : "black",
                      }}
                    >
                      Title
                    </label>
                    <input
                      style={{
                        backgroundColor:
                          props.mode === "dark" ? "black" : "white",
                        color: props.mode === "dark" ? "white" : "black",
                      }}
                      type="text"
                      className="form-control"
                      id="etitle"
                      name="etitle"
                      placeholder="Title"
                      onChange={onchange}
                      value={note.etitle}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="edescription" className="form-label">
                      Description
                    </label>
                    <input
                      style={{
                        backgroundColor:
                          props.mode === "dark" ? "black" : "white",
                        color: props.mode === "dark" ? "white" : "black",
                      }}
                      type="text"
                      className="form-control"
                      id="edescription"
                      name="edescription"
                      placeholder="Description"
                      onChange={onchange}
                      value={note.edescription}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="etag" className="form-label">
                      Tag
                    </label>
                    <input
                      style={{
                        backgroundColor:
                          props.mode === "dark" ? "black" : "white",
                        color: props.mode === "dark" ? "white" : "black",
                      }}
                      type="text"
                      className="form-control"
                      id="etag"
                      name="etag"
                      placeholder="tag"
                      onChange={onchange}
                      value={note.etag}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  ref={refClose}
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary d-flex align-items-center gap-2"
                  onClick={handleclick}
                  disabled={loading || note.etitle.length < 3 || note.edescription.length < 5}
                >
                  {loading && <Spinner />}
                  Update Note
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
      <div className="row my-4">
        <div className="col-12">
          <h3 className="mb-3" style={{ color: "white" }}>Your Notes</h3>
        </div>

        {notes.map((notes) => {
          return (
            <Noteitem
              key={notes._id}
              updatenote={updatenote}
              viewnote={viewnote}
              notes={notes}
            />
          );
        })}
      </div>
    </>
  );
};

export default Notes;
