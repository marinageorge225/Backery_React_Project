import React from "react";
import "./About.css";

const stats = [
  { number: "15+", label: "Years of Baking" },
  { number: "200+", label: "Recipes Mastered" },
  { number: "50k+", label: "Happy Customers" },
  { number: "100%", label: "Fresh Daily" },
];

const About = () => {
  return (
    <section className="about-section" id="about-us">
      {/* Top: Split layout */}
      <div className="about-inner">
        {/* Left: Images collage */}
        <div className="about-images">
          <div className="about-img-main">
            <img
              src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80"
              alt="Baker at work"
            />
          </div>
          <div className="about-img-secondary">
            <img
              src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=400&q=80"
              alt="Fresh bread"
            />
            <div className="about-badge">
              <span className="badge-number">15</span>
              <span className="badge-text">
                Years of
                <br />
                Craft
              </span>
            </div>
          </div>
        </div>

        {/* Right: Text */}
        <div className="about-text">
          <span className="about-eyebrow">Our Story</span>
          <h2 className="about-title">
            Baked with Passion,
            <br />
            Served with Heart
          </h2>
          <p className="about-desc">
            What started as a small family kitchen in 2009 has grown into one of
            Cairo's most beloved bakeries. Our founder, Chef Leila, believed
            that real bread takes time — time to proof, time to bake, and time
            to share.
          </p>
          <p className="about-desc">
            Every morning before sunrise, our bakers fire up the stone ovens and
            begin the slow, careful craft that has defined us for over a decade.
            We use locally sourced flour, organic eggs, and zero preservatives —
            because you deserve the real thing.
          </p>

          <div className="about-divider">
            <span></span>
            <span className="divider-icon">🌾</span>
            <span></span>
          </div>

          <ul className="about-values">
            <li>
              <span className="value-dot">✦</span>
              Stone-oven baked, never rushed
            </li>
            <li>
              <span className="value-dot">✦</span>
              No preservatives, no shortcuts
            </li>
            <li>
              <span className="value-dot">✦</span>
              Local ingredients, global flavors
            </li>
            <li>
              <span className="value-dot">✦</span>
              Baked fresh every single morning
            </li>
          </ul>

          <a href="#menu" className="about-btn">
            Explore Our Menu
          </a>
        </div>
      </div>

      {/* Stats bar */}
      <div className="about-stats">
        {stats.map((s, i) => (
          <div className="stat-item" key={i}>
            <span className="stat-number">{s.number}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
