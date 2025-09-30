import React from "react";
import "./Navbar.css";

function Navbar({ setPage, currentPage, theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Deepak</div>
      <ul className="navbar-links">
        <li>
          <button
            className={currentPage === "home" ? "active" : ""}
            onClick={() => setPage("home")}
          >
            Home
          </button>
        </li>
        <li>
          <button
            className={currentPage === "projects" ? "active" : ""}
            onClick={() => setPage("projects")}
          >
            Projects
          </button>
        </li>
        <li>
          <button
            className={currentPage === "skills" ? "active" : ""}
            onClick={() => setPage("skills")}
          >
            Skills
          </button>
        </li>
        <li>
          <button
            className={currentPage === "contact" ? "active" : ""}
            onClick={() => setPage("contact")}
          >
            Contact
          </button>
        </li>
        <li>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
