import React from "react";

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="logo">TransportGo</div>
      <nav>
        <a href="/">Home</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
};

export default Header;
