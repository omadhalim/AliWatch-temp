import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrievePausedOrders } from "./selector";
import OrderCard from "./OrderCard";
import { OrderUpdateInput } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";
import OrderService from "../../services/OrderService";
import MemberService from "../../services/MemberService";

/** REDUX SLICE & SELECTOR **/
const pausedOrdersRetriever = createSelector(retrievePausedOrders, (pausedOrders) => ({
  pausedOrders,
}));

interface PausedOrdersProps {
  setValue: (input: string) => void;
}

export default function PausedOrders({ setValue }: PausedOrdersProps) {
  const { authMember, setAuthMember, setOrderBuilder } = useGlobals();
  const { pausedOrders } = useSelector(pausedOrdersRetriever);

  /** HANDLERS **/
  const changeStatus = async (orderId: string, orderStatus: OrderStatus, question: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (!window.confirm(question)) return;

      const input: OrderUpdateInput = { orderId, orderStatus };
      await new OrderService().updateOrder(input);

      if (orderStatus === OrderStatus.PROCESS) {
        // Points grow on the server: refresh the member shown on the page
        new MemberService().getMemberDetail().then(setAuthMember).catch(console.log);
        await sweetTopSmallSuccessAlert("Payment confirmed — +1 collector point!", 1300);
        setValue("2"); // PAUSE => PROCESS tab
      } else {
        await sweetTopSmallSuccessAlert("Order is cancelled", 1000);
      }
      // ORDER REBUILD
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  if (!pausedOrders.length) return <div className="aw-empty">No orders are waiting for payment.</div>;

  return (
    <div className="aw-orders-list">
      {pausedOrders.map((order) => (
        <OrderCard order={order} key={order._id}>
          <button
            className="aw-btn small danger"
            onClick={() => changeStatus(order._id, OrderStatus.DELETE, "Do you want to cancel this order?")}
          >
            Cancel
          </button>
          <button
            className="aw-btn small solid"
            onClick={() => changeStatus(order._id, OrderStatus.PROCESS, "Do you want to proceed with the payment?")}
          >
            Pay now <span className="aw-arrow">→</span>
          </button>
        </OrderCard>
      ))}
    </div>
  );
}
