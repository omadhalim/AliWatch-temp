import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { useHistory } from "react-router-dom";
import { retrievePopularWatches } from "./selector";
import WatchCard from "../../components/watchCard";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE & SELECTOR **/
const popularWatchesRetriever = createSelector(retrievePopularWatches, (popularWatches) => ({
  popularWatches,
}));

interface PopularWatchesProps {
  onAdd: (item: CartItem) => void;
}

export default function PopularWatches({ onAdd }: PopularWatchesProps) {
  const { popularWatches } = useSelector(popularWatchesRetriever);
  const history = useHistory();

  return (
    <section className="aw-section">
      <div className="aw-container">
        <div className="aw-section-head">
          <h2 className="aw-title">Customer Favorites This Month</h2>
          <p className="aw-lead">
            The watches our collectors looked at most — chosen for presence,
            reliability and the way they wear every day.
          </p>
        </div>

        {popularWatches.length ? (
          <div className="aw-watch-grid">
            {popularWatches.map((watch, i) => (
              <WatchCard
                key={watch._id}
                watch={watch}
                index={i}
                badge={i === 0 ? "Top Pick" : undefined}
                onAdd={onAdd}
              />
            ))}
          </div>
        ) : (
          <div className="aw-empty">Favorites are on their way.</div>
        )}

        <div className="aw-center">
          <button className="aw-btn" onClick={() => history.push("/products")}>
            See All Watches <span className="aw-arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
