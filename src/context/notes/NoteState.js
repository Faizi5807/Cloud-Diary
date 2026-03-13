import React from "react";
import notecontext from "./noteContext";
import { useState } from "react";

const Notestate = (props) => {
  const notesinitial = [];
  const [notes, setNotes] = useState(notesinitial);

  const getallnotes = async () => {
    // console.log("adding a new note");
    const response = await fetch(
      `http://localhost:5000/api/notes/fetchallnotes`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      }
    );
    const json = await response.json();
    // console.log(json);
    setNotes(json);
  };
  // const [state, setState] = useState(s1);
  // const update = ()=>{
  //   setTimeout(() => {
  //     setState({
  //       "name":"Faizan",
  //     })
  //   }, 2000);
  // }

  // Add a note
  const addnote = async (title, description, tag) => {
    const response = await fetch(`http://localhost:5000/api/notes/addnote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem("token"),
      },
      body: JSON.stringify({ title, description, tag }),
    });
    const note = await response.json();
    if (note._id) {
      setNotes(notes.concat(note));
    }
  };

  //delete a note
  const deletenote = async (id) => {
    const response = await fetch(
      `http://localhost:5000/api/notes/deletenote/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      }
    );
    if (response.ok) {
      const newnotes = notes.filter((note) => note._id !== id);
      setNotes(newnotes);
    }
  };

  //edit a note
  const editnote = async (id, title, description, tag) => {
    const response = await fetch(
      `http://localhost:5000/api/notes/updatenote/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify({ title, description, tag }),
      }
    );
    if (response.ok) {
      await getallnotes();
    }
  };
  return (
    <notecontext.Provider
      value={{ notes, setNotes, addnote, deletenote, editnote, getallnotes }}
    >
      {props.children}
    </notecontext.Provider>
  );
};

export default Notestate;
