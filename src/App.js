import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Notestate from "./context/notes/NoteState";
import AuthPage from "./components/AuthPage";
import React from "react";

function App() {
  return (
    <Notestate>
      <BrowserRouter>
        <Navbar />
        <div className="app-container">
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/about" element={<About />} />
            <Route exact path="/login" element={<AuthPage defaultTab="login" />} />
            <Route exact path="/signup" element={<AuthPage defaultTab="register" />} />
          </Routes>
        </div>
      </BrowserRouter>
    </Notestate>
  );
}

export default App;
