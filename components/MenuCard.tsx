import React from "react";

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
}

const MenuCard: React.FC<MenuCardProps> = ({ name, description, price }) => (
  <article className="menu-card">
    <h3>{name}</h3>
    <p>{description}</p>
    <strong>{price}</strong>
  </article>
);

export default MenuCard;
