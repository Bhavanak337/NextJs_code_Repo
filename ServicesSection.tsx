import React from "react";
import ServiceCard from "./ServiceCard";

const serviceItems = [
  {
    title: "Car Booking",
    description: "Book a comfortable car for your trip."
  },
  {
    title: "Airport Transfer",
    description: "Easy transportation to the airport."
  },
  {
    title: "City Rides",
    description: "Travel anywhere within the city."
  }
];

const ServicesSection: React.FC = () => {
  return (
    <section className="services" id="services">
      <h2>Our Services</h2>
      <div className="service-container">
        {serviceItems.map((item) => (
          <ServiceCard
            key={item.title}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
