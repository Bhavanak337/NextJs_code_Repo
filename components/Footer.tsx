"use client";
import React, { useEffect, useState } from "react";

const Footer: React.FC = () => {
  const [year, setYear] = useState<number>(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer>
      <span id="current-year">© {year} Café Aurelia</span>
    </footer>
  );
};

export default Footer;
