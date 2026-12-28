import React from "react";

const Hero: React.FC = () => (
  <section id="home" className="hero" aria-label="Home">
    <span className="eyebrow">Freshly made, happily shared</span>
    <h1>Good food.<br />Good mornings.</h1>
    <p>Seasonal dishes, handcrafted coffee, and a warm table waiting for you.</p>
    <a href="#reserve" className="button">Reserve a table</a>
  </section>
);

export default Hero;
