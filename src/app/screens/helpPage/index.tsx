import React, { useState } from "react";
import "../../../css/help.css";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

export default function HelpPage() {
  const [value, setValue] = useState<string>("1");
  const [open, setOpen] = useState<number>(0);

  const tabs = [
    { value: "1", label: "Terms" },
    { value: "2", label: "FAQ" },
    { value: "3", label: "Contact" },
  ];

  /** HANDLERS **/
  const sendHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    sweetTopSmallSuccessAlert("Thank you! We will reply soon.", 1400);
  };

  return (
    <section className="aw-help">
      <div className="aw-container">
        <div className="aw-help-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              className={value === tab.value ? "active" : ""}
              onClick={() => setValue(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {value === "1" && (
          <ol className="aw-terms">
            {terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ol>
        )}

        {value === "2" && (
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
        )}

        {value === "3" && (
          <div className="aw-contact">
            <div>
              <h3>Talk to a watch specialist</h3>
              <p>
                Not sure which size or model suits you? Send us a message and we
                will reply within one working day.
              </p>
              <ul>
                <li>Seoul, Gangnam-gu</li>
                <li>+82 10 0000 0001</li>
                <li>hello@aliwatch.store</li>
              </ul>
            </div>
            <form onSubmit={sendHandler}>
              <div className="aw-field">
                <label>Your name</label>
                <input required placeholder="Name" />
              </div>
              <div className="aw-field">
                <label>Message</label>
                <textarea required placeholder="How can we help?" />
              </div>
              <button className="aw-btn solid" type="submit">
                Send message <span className="aw-arrow">→</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
