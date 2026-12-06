import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { useHistory } from "react-router-dom";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import { setFinishedOrders, setPausedOrders, setProcessOrders } from "./slice";
import { retrieveFinishedOrders, retrievePausedOrders, retrieveProcessOrders } from "./selector";
import { Order, OrderInquiry } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { imageUrl } from "../../../lib/config";
import OrderService from "../../services/OrderService";
import { useGlobals } from "../../hooks/useGlobal";
import "../../../css/order.css";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPausedOrders: (data: Order[]) => dispatch(setPausedOrders(data)),
  setProcessOrders: (data: Order[]) => dispatch(setProcessOrders(data)),
  setFinishedOrders: (data: Order[]) => dispatch(setFinishedOrders(data)),
});
const countsRetriever = createSelector(
  retrievePausedOrders,
  retrieveProcessOrders,
  retrieveFinishedOrders,
  (paused, process, finished) => ({ paused: paused.length, process: process.length, finished: finished.length })
);

export default function OrdersPage() {
  const { setPausedOrders, setProcessOrders, setFinishedOrders } = actionDispatch(useDispatch());
  const counts = useSelector(countsRetriever);
  const { orderBuilder, authMember } = useGlobals();
  const history = useHistory();
  const [value, setValue] = useState<string>("1");
  const [orderInquiry] = useState<OrderInquiry>({ page: 1, limit: 10, orderStatus: OrderStatus.PAUSE });

  useEffect(() => {
    if (!authMember) {
      history.push("/");
      return;
    }
    const order = new OrderService();
    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PAUSE })
      .then((data) => setPausedOrders(data))
      .catch((err) => console.log(err));
    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PROCESS })
      .then((data) => setProcessOrders(data))
      .catch((err) => console.log(err));
    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.FINISH })
      .then((data) => setFinishedOrders(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderInquiry, orderBuilder, authMember]);

  if (!authMember) return null;

  const tabs = [
    { value: "1", label: "Waiting for payment", count: counts.paused },
    { value: "2", label: "Processing", count: counts.process },
    { value: "3", label: "Delivered", count: counts.finished },
  ];

  return (
    <section className="aw-orders-page">
      <div className="aw-container aw-orders-layout">
        <div>
          <div className="aw-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                className={value === tab.value ? "active" : ""}
                onClick={() => setValue(tab.value)}
              >
                {tab.label} <span>{tab.count}</span>
              </button>
            ))}
          </div>
          {value === "1" && <PausedOrders setValue={setValue} />}
          {value === "2" && <ProcessOrders setValue={setValue} />}
          {value === "3" && <FinishedOrders />}
        </div>

        <aside className="aw-orders-side">
          <div className="aw-member-card">
            <img
              src={authMember.memberImage ? imageUrl(authMember.memberImage) : "/icons/default-user.svg"}
              alt={authMember.memberNick}
            />
            <div className="nick">{authMember.memberNick}</div>
            <div className="type">Collector · {authMember.memberPoints} points</div>
            <div className="address">
              <LocationOnOutlinedIcon fontSize="small" />
              {authMember.memberAddress || "Add your address on My Page"}
            </div>
          </div>

          <div className="aw-pay-note">
            <h4>How payment works</h4>
            <p>
              This is a demo store: “Pay now” confirms the order without charging a card.
              Delivery is free from $10,000, otherwise $100.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
