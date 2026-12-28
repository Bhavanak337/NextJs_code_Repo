import Header from "../Header";
import Hero from "../Hero";
import ServiceCard from "../ServiceCard";
import Footer from "../Footer";
import React from "react";

const SERVICES = [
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

const Page = () => (
  <>
    <Header />
    <Hero />
    <section id="services" className="services">
      <h2>Our Services</h2>
      <div className="service-container">
        {SERVICES.map((service) => (
          <ServiceCard key={service.title} title={service.title} description={service.description} />
        ))}
      </div>
    </section>
    <section id="about" className="about">
      <h2>About Us</h2>
      <p>
        TransportGo provides convenient
        transportation booking services.
      </p>
    </section>
    <Footer />
  </>
);

export default Page;
