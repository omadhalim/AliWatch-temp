import React from "react";

interface AliWatchLogoProps {
  dark?: boolean;
}

/** "AliWatch" word mark with a small watch-face icon */
export default function AliWatchLogo({ dark = false }: AliWatchLogoProps) {
  return (
    <span className={`aw-logo${dark ? " dark" : ""}`}>
      <span className="mark" aria-hidden="true" />
      AliWatch
    </span>
  );
}
