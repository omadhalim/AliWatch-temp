import React from "react";
import { useLocation } from "react-router-dom";
import TopBar, { NavbarProps } from "./TopBar";

const PAGE_TITLES: { prefix: string; title: string }[] = [
  { prefix: "/products/", title: "Watch details" },
  { prefix: "/products", title: "Our Collection" },
  { prefix: "/orders", title: "My Orders" },
  { prefix: "/member-page", title: "My Page" },
  { prefix: "/help", title: "Help Center" },
];

/** Header for every page except home: top bar + a dark title band */
export default function OtherNavbar(props: NavbarProps) {
  const { pathname } = useLocation();
  const title =
    PAGE_TITLES.find((page) => pathname.startsWith(page.prefix))?.title ?? "AliWatch";

  return (
    <header className="other-navbar">
      <div className="aw-container">
        <TopBar {...props} />
        <div className="page-band">
          <div className="crumb">Home / {title}</div>
          <h1>{title}</h1>
        </div>
      </div>
    </header>
  );
}
