import React from "react";
import { FaRegUser } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        <div className="logo">✔ Productive</div>
      </div>
      <div className="nav-right">
        <input className="nav-search" placeholder="Search tasks..." />
        <FaRegUser className="nav-user" />
      </div>
    </header>
  );
}
