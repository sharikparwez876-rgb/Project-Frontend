
import React from "react";

function Header() {
  return (
    <header className="navbar">
      <div className="logo">
        <span className="logo-icon">B</span>
        <span>BriefReady</span>
      </div>

      <nav>
        <a href="#generator">Generator</a>
        <a href="#features">Features</a>
      </nav>

      <span className="nav-label">AI Brief Assistant</span>
    </header>
  );
}

export default Header;
