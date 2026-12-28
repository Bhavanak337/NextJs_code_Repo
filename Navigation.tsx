import React from "react";

interface NavigationProps {
  isOpen: boolean;
  onLinkClick: () => void;
}

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

const Navigation: React.FC<NavigationProps> = ({ isOpen, onLinkClick }) => {
  return (
    <nav
      className={`primary-nav${isOpen ? " is-open" : ""}`}
      id="primary-nav"
      aria-label="Primary navigation"
    >
      <ul>
        <li>
          <a href="#home" onClick={onLinkClick} className="brand-link">
            Café Aurelia
          </a>
        </li>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={onLinkClick}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
