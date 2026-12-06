import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveProcessOrders } from "./selector";
import OrderCard from "./OrderCard";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";
import OrderService from "../../services/OrderService";

/** REDUX SLICE & SELECTOR **/
const processOrdersRetriever = createSelector(retrieveProcessOrders, (processOrders) => ({
  processOrders,
}));

interface ProcessOrdersProps {
  setValue: (input: string) => void;
}

export default function ProcessOrders({ setValue }: ProcessOrdersProps) {
  const { authMember, setOrderBuilder } = useGlobals();
  const { processOrders } = useSelector(processOrdersRetriever);

  /** HANDLERS **/
  const finishOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (!window.confirm("Have you received your watch?")) return;

      await new OrderService().updateOrder({ orderId, orderStatus: OrderStatus.FINISH });
      await sweetTopSmallSuccessAlert("Enjoy your new watch!", 1200);
      setValue("3"); // PROCESS => FINISH tab
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  if (!processOrders.length) return <div className="aw-empty">No orders are being prepared right now.</div>;

  return (
    <div className="aw-orders-list">
      {processOrders.map((order) => (
        <OrderCard order={order} key={order._id}>
          <span className="aw-status">Paid · preparing insured delivery</span>
          <button className="aw-btn small solid" onClick={() => finishOrderHandler(order._id)}>
            I received it <span className="aw-arrow">✓</span>
          </button>
        </OrderCard>
      ))}
    </div>
  );
}
