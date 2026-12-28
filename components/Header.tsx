import React from "react";
import Navigation from "./Navigation";

const Header: React.FC = () => {
  return (
    <header className="site-header" role="banner">
      <div className="brand">
        <a href="#home">Café Aurelia</a>
      </div>
      <Navigation />
    </header>
  );
};

export default Header;
