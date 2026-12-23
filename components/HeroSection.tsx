import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="hero" aria-label="Welcome">
      <span className="eyebrow">Freshly made, happily shared</span>
      <h1>Good food.<br />Good mornings.</h1>
      <p>Seasonal dishes, handcrafted coffee, and a warm table waiting for you.</p>
      <a href="#reserve" className="button">Reserve a table</a>
    </section>
  );
};

export default HeroSection;
