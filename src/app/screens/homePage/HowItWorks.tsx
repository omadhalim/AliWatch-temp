import React, { useState } from "react";

const STEPS = [
  { title: "See what's trending", text: "Start with the watches other collectors look at most." },
  { title: "Compare & shortlist", text: "Filter by brand, category and price, and save your favourites." },
  { title: "Choose your watch", text: "Check size, material and movement on the watch page." },
  { title: "Own timeless quality", text: "Order, pay and receive it insured — free over $10,000." },
];

export default function HowItWorks() {
  const [active, setActive] = useState<number>(0);

  return (
    <section className="aw-section">
      <div className="aw-container">
        <div className="aw-section-head">
          <h2 className="aw-title">Find Your Perfect Watch in Minutes</h2>
          <p className="aw-lead">
            Explore curated collections, discover your style and order your
            timepiece with a seamless shopping experience.
          </p>
        </div>

        <div className="aw-steps">
          <ol>
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className={i === active ? "active" : ""}
                onMouseEnter={() => setActive(i)}
              >
                <span className="no">Step {i + 1}</span>
                <b>{step.title}</b>
                <span className="txt">{step.text}</span>
              </li>
            ))}
          </ol>
          <div className="aw-steps-photo">
            <img loading="lazy" src="/img/aw/craft-2.jpg" alt="Inspecting a watch" />
          </div>
        </div>
      </div>
    </section>
  );
}
