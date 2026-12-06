import React from "react";
import { NavLink } from "react-router-dom";
import AliWatchLogo from "../brand/AliWatchLogo";
import { useGlobals } from "../../hooks/useGlobal";

export default function Footer() {
  const { authMember } = useGlobals();
  const year = new Date().getFullYear();

  return (
    <footer className="aw-footer">
      <div className="aw-container">
        <div className="aw-footer-grid">
          <div>
            <AliWatchLogo />
            <p className="about">
              Authentic luxury watches for men. Inspected by our watchmaker,
              delivered insured — free on every order over $10,000.
            </p>
            <div className="socials">
              <img src="/icons/instagram.svg" alt="Instagram" />
              <img src="/icons/facebook.svg" alt="Facebook" />
              <img src="/icons/twitter.svg" alt="Twitter" />
              <img src="/icons/youtube.svg" alt="YouTube" />
            </div>
          </div>

          <div>
            <h4>Store</h4>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Watches</NavLink>
            {authMember && <NavLink to="/orders">Orders</NavLink>}
            {authMember && <NavLink to="/member-page">My Page</NavLink>}
          </div>

          <div>
            <h4>Help</h4>
            <NavLink to="/help">Terms</NavLink>
            <NavLink to="/help">FAQ</NavLink>
            <NavLink to="/help">Contact</NavLink>
          </div>

          <div>
            <h4>Find us</h4>
            <span>Seoul, Gangnam-gu</span>
            <span>+82 10 0000 0001</span>
            <span>hello@aliwatch.store</span>
            <span>Mon – Sat, 10:00 – 20:00</span>
          </div>
        </div>

        <div className="aw-footer-bottom">
          <span>© {year} AliWatch. All rights reserved.</span>
          <span>Watch photos: Unsplash</span>
        </div>
      </div>
    </footer>
  );
}
