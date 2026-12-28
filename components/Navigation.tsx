"use client";
import React, { useRef, useState } from "react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

const Navigation: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);

  const handleToggle = () => {
    setMenuOpen((open) => !open);
  };

  const handleNavLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav aria-label="Primary navigation">
      <button
        className="menu-toggle"
        aria-controls="primary-nav"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        onClick={handleToggle}
        type="button"
      >
        <span aria-hidden="true">☰</span>
        <span className="sr-only">Toggle navigation</span>
      </button>
      <ul
        id="primary-nav"
        className={`primary-nav${menuOpen ? " is-open" : ""}`}
        ref={navRef}
      >
        <li>
          <a href="#home" onClick={handleNavLinkClick} className="brand-link">
            Café Aurelia
          </a>
        </li>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={handleNavLinkClick}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
