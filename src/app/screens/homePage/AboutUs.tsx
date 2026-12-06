import React from "react";
import { useHistory } from "react-router-dom";

export default function AboutUs() {
  const history = useHistory();

  return (
    <section className="aw-section aw-about">
      <div className="aw-container">
        <div className="aw-about-top">
          <h2 className="aw-title">About Us</h2>
          <p>
            AliWatch is a store for men who see a watch as more than an
            accessory. We bring together trusted houses — from Rolex and Patek
            Philippe to Tudor and Seiko — check every piece by hand, and help you
            choose the one that will stay with you for decades.
          </p>
        </div>

        <div className="aw-about-row">
          <div className="aw-about-photo">
            <img loading="lazy" src="/img/aw/about.jpg" alt="A gentleman wearing his watch" />
          </div>
          <div className="aw-about-text">
            <h3>Discover Premium Timepieces Crafted for Modern Gentlemen</h3>
            <div className="aw-stats">
              <div>
                <b>26+</b>
                <span>models in stock</span>
              </div>
              <div>
                <b>10</b>
                <span>watch houses</span>
              </div>
              <div>
                <b>100%</b>
                <span>authenticity checked</span>
              </div>
            </div>
            <p>
              Every watch is inspected by our watchmaker, shipped insured and
              covered by a free first-year check-up.
            </p>
            <button className="aw-btn" onClick={() => history.push("/products")}>
              Explore Collection <span className="aw-arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
