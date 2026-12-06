import React from "react";
import { useHistory } from "react-router-dom";

export default function CtaBanner() {
  const history = useHistory();

  return (
    <section className="aw-cta" style={{ backgroundImage: "url(/img/aw/cta.jpg)" }}>
      <div className="aw-container">
        <h2>
          Start Your Watch Collection Journey
          <br />
          with Timeless Luxury Pieces.
        </h2>
        <p>
          Exceptional craftsmanship, trusted selections and a smarter way to own
          the watches that hold their value.
        </p>
        <button className="aw-btn light" onClick={() => history.push("/products")}>
          Explore Collection <span className="aw-arrow">→</span>
        </button>
      </div>
    </section>
  );
}
