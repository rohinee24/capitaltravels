import React from "react";
import Hero from "../Home/Hero";
import TrustedBy from "../Home/TrustedBy";
import BestTours from "../Home/BestTours";
import FleetSection from "../Home/Fleet";
import WhyUs from "../Home/WhyUs";
import ClientReviews from "../Home/ClientReviews";

const Home = () => {
  return (
    <>
      <Hero />
    
      <BestTours />
      <FleetSection />
      <WhyUs />
      <ClientReviews />
        <TrustedBy />
    </>
  );
};

export default Home;
