import React from "react";
import { useNavigate } from "react-router-dom";
import { Link, NavLink } from "react-router-dom";

const Navbar = (props) => {
  let navigate = useNavigate();
  const handlelogout = () => {
    localStorage.clear();
    navigate("/login");
  };
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">
          CloudDiary
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" aria-current="page" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>
          </ul>
          
          <div className="d-flex flex-wrap align-items-center mb-2 mb-lg-0">
            <div className="form-check me-3">
              <input
                className="form-check-input"
                onClick={props.Gmode}
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefaultG"
              />
              <label
                className="form-check-label text-white"
                htmlFor="flexRadioDefaultG"
              >
                Green
              </label>
            </div>
            <div className="form-check me-3">
              <input
                className="form-check-input"
                onClick={props.Rmode}
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefaultR"
              />
              <label
                className="form-check-label text-white"
                htmlFor="flexRadioDefaultR"
              >
                Red
              </label>
            </div>
            <div className="form-check me-3">
              <input
                className="form-check-input"
                onClick={props.Ymode}
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefaultY"
              />
              <label
                className="form-check-label text-white"
                htmlFor="flexRadioDefaultY"
              >
                Yellow
              </label>
            </div>
            <div className="form-check me-3">
              <input
                className="form-check-input"
                onClick={props.changeMode}
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefaultB"
              />
              <label
                className="form-check-label text-white"
                htmlFor="flexRadioDefaultB"
              >
                Blue
              </label>
            </div>
          </div>

          {!localStorage.getItem("token") ? (
            <div className="d-flex mt-2 mt-lg-0">
              <Link className="btn btn-primary mx-1" to="/login" role="button">
                Login
              </Link>
              <Link className="btn btn-primary mx-1" to="/signup" role="button">
                Sign up
              </Link>
            </div>
          ) : (
            <button className="btn btn-primary mx-lg-2 mt-2 mt-lg-0" onClick={handlelogout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
