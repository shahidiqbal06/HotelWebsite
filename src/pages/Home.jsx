import React from "react";
import Hero from "../components/Hero";
import FeaturedDestination from "../components/FeaturedDestination";
import ExclusiveOffers from "../components/ExclusiveOffers";
import Testimonal from "../components/Testimonal";
import Newsletter from "../components/NewsLetter";



const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedDestination/>
      <ExclusiveOffers/>
      <Testimonal/>
      <Newsletter/>
      
    </>
  );
};

export default Home;