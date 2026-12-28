import React, { useState } from "react";
import Navigation from "./Navigation";

const Header: React.FC = () => {
  const [navOpen, setNavOpen] = useState(false);

  const handleMenuToggle = () => {
    setNavOpen((open) => !open);
  };

  const handleNavLinkClick = () => {
    setNavOpen(false);
  };

  return (
    <header className="site-header" style={{ position: "sticky", top: 0, zIndex: 100 }}>
      <div className="brand">
        <a href="#home">Café Aurelia</a>
      </div>
      <button
        className="menu-toggle"
        aria-controls="primary-nav"
        aria-expanded={navOpen}
        aria-label="Toggle navigation"
        onClick={handleMenuToggle}
        type="button"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <Navigation isOpen={navOpen} onLinkClick={handleNavLinkClick} />
    </header>
  );
};

export default Header;
