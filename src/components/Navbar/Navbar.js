import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-logo">Deepak Kumar</div>

      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <li>
          <Link to="home" smooth={true} duration={500} spy={true} offset={-70} onClick={closeMenu}>Home</Link>
        </li>
        <li>
          <Link to="projects" smooth={true} duration={500} spy={true} offset={-70} onClick={closeMenu}>Projects</Link>
        </li>
        <li>
          <Link to="skills" smooth={true} duration={500} spy={true} offset={-70} onClick={closeMenu}>Skills</Link>
        </li>
        <li>
          <Link to="contact" smooth={true} duration={500} spy={true} offset={-70} onClick={closeMenu}>Contact</Link>
        </li>
        <li>
          <button onClick={toggleTheme} className="theme-btn">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </li>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? <FaTimes size={25} /> : <FaBars size={25} />}
      </div>
    </nav>
  );
}

export default Navbar;
