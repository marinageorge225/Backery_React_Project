import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <img
        className="hero-bg"
        src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1400&q=80"
        alt="Freshly baked goods"
      />
      <div className="hero-content">
        <p className="hero-tagline">Welcome to Our Bakery</p>
        <h1 className="hero-title">
          Freshly Baked,
          <br />
          Just for You!
        </h1>
        <p className="hero-subtitle">
          Every loaf, pastry, and cake is crafted with the finest ingredients
          and a whole lot of love — baked fresh daily, just for you.
        </p>
        <a href="#order" className="hero-btn">
          Order Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
