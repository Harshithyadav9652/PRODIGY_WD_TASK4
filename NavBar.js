import React from "react";
import { Link } from "react-router-dom";
//import "./NavBar.css";

export default function NavBar() {
  return (
    <nav className="navbar">
      <h2 className="logo">My Portfolio</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
