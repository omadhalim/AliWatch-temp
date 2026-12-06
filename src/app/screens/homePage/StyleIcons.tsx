import React from "react";

/**
 * Men whose style inspires the collection. They are not AliWatch customers,
 * so the section shows no points. Photos: Wikimedia Commons, credited below
 * each card as their licences require.
 */
const ICONS = [
  {
    name: "Leonardo DiCaprio",
    origin: "Actor · USA",
    image: "/img/aw/icons/leonardo-dicaprio.jpg",
    credit: "Raph_PH, CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:LeoPTABFI191125-28_(cropped).jpg",
  },
  {
    name: "Tom Cruise",
    origin: "Actor · USA",
    image: "/img/aw/icons/tom-cruise.jpg",
    credit: "Kevin Paul, CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Tom_Cruise_at_53rd_Saturn_Awards_2026-01.jpg",
  },
  {
    name: "Brad Pitt",
    origin: "Actor · USA",
    image: "/img/aw/icons/brad-pitt.jpg",
    credit: "Harald Krichel, CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Brad_Pitt-69858.jpg",
  },
  {
    name: "Shah Rukh Khan",
    origin: "Actor · India",
    image: "/img/aw/icons/shah-rukh-khan.jpg",
    credit: "Bollywood Hungama, CC BY 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Shah_Rukh_Khan_graces_the_launch_of_the_new_Santro.jpg",
  },
];

export default function StyleIcons() {
  return (
    <section className="aw-section aw-dark">
      <div className="aw-container">
        <div className="aw-section-head">
          <h2 className="aw-title">Icons of Style</h2>
          <p className="aw-lead">Men whose style inspires our collection.</p>
        </div>
        <div className="aw-icons">
          {ICONS.map((icon) => (
            <figure className="aw-icon" key={icon.name}>
              <div className="photo">
                <img loading="lazy" src={icon.image} alt={icon.name} />
              </div>
              <figcaption>
                <b>{icon.name}</b>
                <span>{icon.origin}</span>
                <a href={icon.source} target="_blank" rel="noreferrer" className="credit">
                  Photo: {icon.credit}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
