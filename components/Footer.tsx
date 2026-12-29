"use client";
import React, { useEffect, useRef } from "react";

const Footer: React.FC = () => {
  const yearRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (yearRef.current) {
      yearRef.current.textContent = String(new Date().getFullYear());
    }
  }, []);
  return (
    <footer>
      <p>
        © <span id="current-year" ref={yearRef}>2026</span> Café Aurelia
      </p>
    </footer>
  );
};

export default Footer;
