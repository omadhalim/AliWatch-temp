import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveNewWatches } from "./selector";
import WatchCard from "../../components/watchCard";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE & SELECTOR **/
const newWatchesRetriever = createSelector(retrieveNewWatches, (newWatches) => ({
  newWatches,
}));

interface NewArrivalsProps {
  onAdd: (item: CartItem) => void;
}

export default function NewArrivals({ onAdd }: NewArrivalsProps) {
  const { newWatches } = useSelector(newWatchesRetriever);

  return (
    <section className="aw-section aw-paper">
      <div className="aw-container">
        <div className="aw-section-head">
          <h2 className="aw-title">New Arrivals</h2>
          <p className="aw-lead">Fresh in the AliWatch case this week.</p>
        </div>

        {newWatches.length ? (
          <div className="aw-watch-grid four">
            {newWatches.map((watch) => (
              <WatchCard key={watch._id} watch={watch} badge="New" onAdd={onAdd} />
            ))}
          </div>
        ) : (
          <div className="aw-empty">New watches are coming soon.</div>
        )}
      </div>
    </section>
  );
}
