import React from "react";
import notecontext from "./noteContext";
import { useState } from "react";
import BACKEND_URL from "../../config";
import { authFetch } from "../../api";

const Notestate = (props) => {
  const notesinitial = [];
  const [notes, setNotes] = useState(notesinitial);

  const getallnotes = async () => {
    try {
      const response = await authFetch(`${BACKEND_URL}/api/notes/fetchallnotes`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const json = await response.json();
      setNotes(json);
    } catch (error) {
      console.error("Fetch all notes error:", error);
      // Optionally show user feedback
    }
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
    try {
      const response = await authFetch(`${BACKEND_URL}/api/notes/addnote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify({ title, description, tag }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const note = await response.json();
      if (note._id) {
        setNotes(notes.concat(note));
      }
    } catch (error) {
      console.error("Add note error:", error);
      // Optionally show user feedback
    }
  };

  //delete a note
  const deletenote = async (id) => {
    try {
      const response = await authFetch(
        `${BACKEND_URL}/api/notes/deletenote/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "auth-token": localStorage.getItem("token"),
          },
        },
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const newnotes = notes.filter((note) => note._id !== id);
      setNotes(newnotes);
    } catch (error) {
      console.error("Delete note error:", error);
      // Optionally show user feedback
    }
  };

  //edit a note
  const editnote = async (id, title, description, tag) => {
    try {
      const response = await authFetch(
        `${BACKEND_URL}/api/notes/updatenote/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "auth-token": localStorage.getItem("token"),
          },
          body: JSON.stringify({ title, description, tag }),
        },
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      await getallnotes();
    } catch (error) {
      console.error("Edit note error:", error);
      // Optionally show user feedback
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
