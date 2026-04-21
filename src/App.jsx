import React from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import WhyChooseUs from "./Components/WhyChooseUs/WhyChooseUs";
import VisitUs from "./Components/VisitUs/VisitUs";
import Parent from "./Components/Parent/Parent";
import "./App.css";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <VisitUs />
      <Parent />
    </>
  );
};

export default App;
