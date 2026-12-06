import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { faq } from "../../../lib/data/faq";

export default function FaqSection() {
  const [open, setOpen] = useState<number>(0);
  const history = useHistory();

  return (
    <section className="aw-section aw-paper">
      <div className="aw-container">
        <div className="aw-section-head">
          <h2 className="aw-title">
            Have a question?
            <br />
            We are here to answer.
          </h2>
          <div>
            <p className="aw-lead" style={{ marginBottom: 14 }}>
              Need help choosing? Our team answers every message.
            </p>
            <button className="aw-btn small" onClick={() => history.push("/help")}>
              Contact Us <span className="aw-arrow">→</span>
            </button>
          </div>
        </div>

        <div className="aw-faq">
          {faq.map((item, i) => (
            <div className={`aw-faq-item${open === i ? " open" : ""}`} key={item.question}>
              <button onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{item.question}</span>
                <span className="sign">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <p>{item.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
