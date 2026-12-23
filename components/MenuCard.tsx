import React from "react";

interface MenuCardProps {
  title: string;
  description: string;
}

const MenuCard: React.FC<MenuCardProps> = ({ title, description }) => {
  return (
    <article className="menu-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
};

export default MenuCard;
