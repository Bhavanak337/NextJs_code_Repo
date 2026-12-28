import Link from "next/link";
import React from "react";

const Header: React.FC = () => (
  <header className="header">
    <div className="logo">TransportGo</div>
    <nav>
      <Link href="/" legacyBehavior>
        <a>Home</a>
      </Link>
      <a href="#services">Services</a>
      <a href="#about">About</a>
    </nav>
  </header>
);

export default Header;
