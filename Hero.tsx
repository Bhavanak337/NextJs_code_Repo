"use client";

import React from "react";

const Hero: React.FC = () => {
  const handleBookRideClick = () => {
    alert("Welcome to TransportGo! Ride booking will be available soon.");
  };

  return (
    <section className="hero">
      <h1>Welcome to TransportGo</h1>
      <p>Book your transportation easily,
            quickly, and safely.</p>
      <button id="bookRideBtn" onClick={handleBookRideClick}>
        Book a Ride
      </button>
    </section>
  );
};

export default Hero;
