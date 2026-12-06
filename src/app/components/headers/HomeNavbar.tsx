import React from "react";
import { useHistory } from "react-router-dom";
import TopBar, { NavbarProps } from "./TopBar";
import { useGlobals } from "../../hooks/useGlobal";
import { ProductBrand } from "../../../lib/enums/product.enum";
import { humanize } from "../../../lib/config";

const STRIP_BRANDS = [
  ProductBrand.ROLEX,
  ProductBrand.OMEGA,
  ProductBrand.PATEK_PHILIPPE,
  ProductBrand.AUDEMARS_PIGUET,
  ProductBrand.CARTIER,
  ProductBrand.TUDOR,
  ProductBrand.IWC,
  ProductBrand.BREITLING,
];

/** Home page header: top bar + full-width hero + brand strip */
export default function HomeNavbar(props: NavbarProps) {
  const { setSignupOpen } = props;
  const { authMember } = useGlobals();
  const history = useHistory();

  return (
    <header className="home-navbar" style={{ backgroundImage: "url(/img/aw/hero-bg.jpg)" }}>
      {/* The watch sits in a soft spotlight over the dark movement photo */}
      <div className="aw-hero-watch" style={{ backgroundImage: "url(/img/aw/hero.jpg)" }} />
      <div className="aw-container">
        <TopBar {...props} />

        <div className="aw-hero">
          <div className="aw-eyebrow">Luxury watches for men</div>
          <h1>Timeless Watches for the Modern Gentleman</h1>
          <p>
            Rolex, Omega, Patek Philippe and more — every piece inspected by our
            watchmaker, delivered insured and free on orders over $10,000.
          </p>
          <div className="buttons">
            <button className="aw-btn light" onClick={() => history.push("/products")}>
              Explore Collection <span className="aw-arrow">→</span>
            </button>
            {!authMember && (
              <button className="aw-btn light" onClick={() => setSignupOpen(true)}>
                Join AliWatch <span className="aw-arrow">+</span>
              </button>
            )}
          </div>
        </div>

        <div className="aw-brand-strip">
          <div className="caption">The houses our collectors trust</div>
          <div className="brands">
            {STRIP_BRANDS.map((brand) => (
              <button key={brand} onClick={() => history.push(`/products?brand=${brand}`)}>
                {humanize(brand)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
