import React from "react";
import Navigation from "./Navigation";

const Header: React.FC = () => {
  return (
    <header className="site-header">
      <a className="brand" href="#home">
        Café Aurelia
      </a>
      <Navigation />
    </header>
  );
};

export default Header;
