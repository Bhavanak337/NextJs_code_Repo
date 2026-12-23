"use client";
import React, { useState, useRef, useEffect } from "react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

const Navigation: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);

  // Close menu on navigation link click (mobile)
  const handleNavLinkClick = () => {
    setMenuOpen(false);
  };

  // Close menu on resize above mobile breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 760) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav aria-label="Primary" className="primary-nav-wrapper">
      <button
        className="menu-toggle"
        aria-controls="primary-nav"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <ul
        id="primary-nav"
        className={`primary-nav${menuOpen ? " is-open" : ""}`}
        ref={navRef}
      >
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={handleNavLinkClick}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
