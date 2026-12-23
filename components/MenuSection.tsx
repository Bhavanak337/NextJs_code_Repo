import React from "react";
import MenuCard from "./MenuCard";

const menuItems = [
  {
    title: "Garden breakfast",
    description: "Eggs, greens, sourdough, and house herb butter."
  },
  {
    title: "Honey oat waffles",
    description: "Cinnamon oats, fresh berries, and local honey."
  },
  {
    title: "Roasted tomato toast",
    description: "Slow tomatoes, whipped ricotta, and basil."
  }
];

const MenuSection: React.FC = () => {
  return (
    <section id="menu" className="section" aria-labelledby="menu-heading">
      <h2 id="menu-heading">Popular picks</h2>
      <div className="menu-grid">
        {menuItems.map((item) => (
          <MenuCard key={item.title} title={item.title} description={item.description} />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
