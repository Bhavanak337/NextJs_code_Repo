import React from "react";

const Hero: React.FC = () => (
  <section id="home" className="hero">
    <p className="eyebrow">Freshly made, happily shared</p>
    <h1>
      Good food.<br />Good mornings.
    </h1>
    <p>Seasonal dishes, handcrafted coffee, and a warm table waiting for you.</p>
    <a className="button" href="#reserve">
      Reserve a table
    </a>
  </section>
);

export default Hero;
