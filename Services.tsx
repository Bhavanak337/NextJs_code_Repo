import React from "react";
import ServiceCard from "./ServiceCard";

const serviceData = [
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

const Services: React.FC = () => {
  return (
    <section className="services" id="services">
      <h2>Our Services</h2>
      <div className="service-container">
        {serviceData.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;
