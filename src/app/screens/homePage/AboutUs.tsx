import React, { useState } from "react";
import { useHistory } from "react-router-dom";

/** How buying works — shown inside About Us */
const STEPS = [
  { title: "See what's trending", text: "Start with the watches other collectors look at most." },
  { title: "Compare & shortlist", text: "Filter by brand, category and price." },
  { title: "Choose your watch", text: "Check size, material and movement on the watch page." },
  { title: "Own timeless quality", text: "Order, pay and receive it insured — free over $10,000." },
];

/** About Us: who we are, how to buy, and our watchmaker at work */
export default function AboutUs() {
  const history = useHistory();
  const [active, setActive] = useState<number>(0);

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
            <img loading="lazy" src="/img/aw/watchmaker.jpg" alt="Our watchmaker repairing a watch movement" />
          </div>

          <div className="aw-about-text">
            <h3>Find Your Perfect Watch in Minutes</h3>

            <ol className="aw-about-steps">
              {STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className={i === active ? "active" : ""}
                  onMouseEnter={() => setActive(i)}
                >
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                  <b>{step.title}</b>
                  <span className="txt">{step.text}</span>
                </li>
              ))}
            </ol>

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
