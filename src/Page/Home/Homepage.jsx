import React from "react";
import HeroCarousel from "./HeroCarousel";
import Products from "./Product";
import Footer from "../../Components/Footer";
import About from "../About/About";

const Homepage = () => {
  return (
    <>
      <HeroCarousel />
      <Products />
    </>
  );
};

export default Homepage;
