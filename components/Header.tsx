import React from "react";
import Navigation from "./Navigation";

const Header: React.FC = () => (
  <header className="site-header" id="site-header">
    <div className="brand">
      <a href="#home">Café Aurelia</a>
    </div>
    <Navigation />
  </header>
);

export default Header;
