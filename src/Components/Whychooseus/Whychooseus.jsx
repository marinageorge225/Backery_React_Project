import React from "react";
import "./WhyChooseUs.css";
import sourdough from "../../assets/images/sourdought.jpg";
import sweet from "../../assets/images/sweet.jpg";
import cake from "../../assets/images/cake.jpg";

const categories = [
  {
    title: "Artisan Breads",
    desc: "Stone-baked sourdoughs, rustic rye, and heritage grain loaves crafted using traditional methods passed down through generations.",
    image: sourdough,
  },
  {
    title: "Sweet Pastries",
    desc: "Buttery croissants, Danish pastries, and seasonal tarts — each layer made with care to melt-in-your-mouth perfection.",
    image: sweet,
  },
  {
    title: "Custom Cakes",
    desc: "From birthdays to weddings, our bespoke cakes are designed and decorated to make every celebration truly unforgettable.",
    image: cake,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-section" id="about">
      <div className="why-header">
        <span className="why-leaf">🍃</span>
        <h2 className="why-title">Why Choose Us?</h2>
        <p className="why-subtitle">
          We believe every bite should tell a story. From the first proof to the
          final glaze, our bakers pour passion into everything they create —
          using only the finest local ingredients.
        </p>
      </div>

      <div className="why-cards">
        {categories.map((cat, i) => (
          <div className="why-card" key={i}>
            <div className="why-card-img-wrap">
              <img src={cat.image} alt={cat.title} />
            </div>
            <h3>{cat.title}</h3>
            <p>{cat.desc}</p>
            <a href="#menu" className="why-btn">
              Visit Bakery
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
