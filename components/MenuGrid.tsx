import React from "react";
import MenuCard from "./MenuCard";

const menuItems = [
  {
    name: "Garden breakfast",
    description: "Eggs, greens, sourdough, and house herb butter.",
    price: "$14"
  },
  {
    name: "Honey oat waffles",
    description: "Cinnamon oats, fresh berries, and local honey.",
    price: "$12"
  },
  {
    name: "Roasted tomato toast",
    description: "Slow tomatoes, whipped ricotta, and basil.",
    price: "$11"
  }
];

const MenuGrid: React.FC = () => (
  <section id="menu" className="section">
    <h2>Popular picks</h2>
    <div className="menu-grid">
      {menuItems.map(item => (
        <MenuCard
          key={item.name}
          name={item.name}
          description={item.description}
          price={item.price}
        />
      ))}
    </div>
  </section>
);

export default MenuGrid;
