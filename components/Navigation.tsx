"use client";
import React, { useState, useRef, useEffect } from "react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

const Navigation: React.FC = () => {
  const [navOpen, setNavOpen] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);

  // Close nav on link click (mobile)
  const handleNavLinkClick = () => {
    setNavOpen(false);
  };

  // Close nav on resize if desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 760) {
        setNavOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav aria-label="Primary" className="primary-nav-container">
      <button
        className="menu-toggle"
        aria-controls="primary-nav"
        aria-expanded={navOpen}
        aria-label="Toggle navigation"
        onClick={() => setNavOpen((open) => !open)}
        type="button"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <ul
        id="primary-nav"
        className={`primary-nav${navOpen ? " is-open" : ""}`}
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
