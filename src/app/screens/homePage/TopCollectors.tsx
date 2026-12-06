import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveTopUsers } from "./selector";
import { imageUrl } from "../../../lib/config";

/** REDUX SLICE & SELECTOR **/
const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({ topUsers }));

export default function TopCollectors() {
  const { topUsers } = useSelector(topUsersRetriever);
  if (!topUsers.length) return null;

  return (
    <section className="aw-section aw-dark">
      <div className="aw-container">
        <div className="aw-section-head">
          <h2 className="aw-title">Our Top Collectors</h2>
          <p className="aw-lead">Every paid order adds a point. These gentlemen lead the board.</p>
        </div>
        <div className="aw-collectors">
          {topUsers.map((member, i) => (
            <div className="aw-collector" key={member._id}>
              <div className="rank">#{i + 1}</div>
              {member.memberImage ? (
                <img loading="lazy" src={imageUrl(member.memberImage)} alt={member.memberNick} />
              ) : (
                <div className="initial">{member.memberNick.charAt(0).toUpperCase()}</div>
              )}
              <div className="nick">{member.memberNick}</div>
              <div className="points">{member.memberPoints} points</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
