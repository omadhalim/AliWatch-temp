import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveFinishedOrders } from "./selector";
import OrderCard from "./OrderCard";

/** REDUX SLICE & SELECTOR **/
const finishedOrdersRetriever = createSelector(retrieveFinishedOrders, (finishedOrders) => ({
  finishedOrders,
}));

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);

  if (!finishedOrders.length) return <div className="aw-empty">Delivered orders will appear here.</div>;

  return (
    <div className="aw-orders-list">
      {finishedOrders.map((order) => (
        <OrderCard order={order} key={order._id}>
          <span className="aw-status done">Delivered</span>
        </OrderCard>
      ))}
    </div>
  );
}
