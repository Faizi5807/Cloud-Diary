import React, { useState } from "react";
import Notes from "./Notes";
import ViewNote from "./ViewNote";

const Home = () => {
  const [editMode, setEditMode] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState(null);

  const handleEditNote = (note) => {
    setEditMode(true);
    setNoteToEdit(note);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setNoteToEdit(null);
  };

  return (
    <div>
      {editMode ? (
        <ViewNote note={noteToEdit} onCancelEdit={handleCancelEdit} />
      ) : (
        <Notes onEditNote={handleEditNote} />
      )}
    </div>
  );
};

export default Home;
