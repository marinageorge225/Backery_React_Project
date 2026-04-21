import React from "react";
import "./VisitUs.css";

const VisitUs = () => {
  return (
    <section className="visit-section" id="contact">
      <div className="visit-inner">
        {/* Left: Text */}
        <div className="visit-text">
          <h2 className="visit-title">Visit Us Today</h2>
          <p className="visit-address">📍 12 Baker Street, Downtown, Cairo</p>
          <p className="visit-desc">
            Step into the warm aroma of fresh bread and butter. Our doors are
            open every day from 7 AM to 9 PM — come in for a coffee, a slice, or
            simply to browse our daily specials.
          </p>
          <p className="visit-desc">
            We also offer pre-orders and custom cake consultations. Reach out to
            us to plan your next celebration!
          </p>
          <a href="#contact" className="visit-btn">
            Visit Us Today
          </a>
        </div>

        {/* Right: Images */}
        <div className="visit-images">
          <img
            src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80"
            alt="Bakery pastry"
            className="visit-img visit-img-top"
          />
          <img
            src="https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400&q=80"
            alt="Bakery tart"
            className="visit-img visit-img-bottom"
          />
        </div>
      </div>
    </section>
  );
};

export default VisitUs;
