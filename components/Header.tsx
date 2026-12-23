import React from "react";
import Navigation from "./Navigation";

const Header: React.FC = () => {
  return (
    <header className="site-header" role="banner">
      <a href="#home" className="brand">
        Café Aurelia
      </a>
      <Navigation />
    </header>
  );
};

export default Header;
