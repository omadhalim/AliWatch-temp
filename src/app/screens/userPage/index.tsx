import React from "react";
import { useHistory } from "react-router-dom";
import { Settings } from "./Settings";
import { useGlobals } from "../../hooks/useGlobal";
import { imageUrl } from "../../../lib/config";
import "../../../css/userPage.css";

export default function UserPage() {
  const history = useHistory();
  const { authMember } = useGlobals();

  if (!authMember) {
    history.push("/");
    return null;
  }

  return (
    <section className="aw-user-page">
      <div className="aw-container aw-user-layout">
        <div className="aw-user-main">
          <h2>Account settings</h2>
          <p className="sub">Keep your details up to date so we can deliver your watches.</p>
          <Settings />
        </div>

        <aside className="aw-user-side">
          <img
            src={authMember.memberImage ? imageUrl(authMember.memberImage) : "/icons/default-user.svg"}
            alt={authMember.memberNick}
          />
          <div className="nick">{authMember.memberNick}</div>
          <div className="type">AliWatch collector</div>
          <div className="stats">
            <div>
              <b>{authMember.memberPoints}</b>
              <span>points</span>
            </div>
            <div>
              <b>{new Date(authMember.createdAt).getFullYear()}</b>
              <span>member since</span>
            </div>
          </div>
          <p className="desc">{authMember.memberDesc || "Tell us about your taste in watches."}</p>
        </aside>
      </div>
    </section>
  );
}
