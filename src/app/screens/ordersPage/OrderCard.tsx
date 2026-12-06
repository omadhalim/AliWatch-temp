import React from "react";
import { Order } from "../../../lib/types/order";
import { formatPrice, humanize, imageUrl } from "../../../lib/config";

interface OrderCardProps {
  order: Order;
  children?: React.ReactNode;
}

/** One order: its watches, delivery, total and the action buttons (children) */
export default function OrderCard({ order, children }: OrderCardProps) {
  const itemsPrice = order.orderTotal - order.orderDelivery;

  return (
    <div className="aw-order">
      <div className="aw-order-head">
        <span>Order #{order._id.slice(-6).toUpperCase()}</span>
        <span>{new Date(order.createdAt).toLocaleDateString("en-GB")}</span>
      </div>

      {order.orderItems.map((item) => {
        const product = order.productData.find((p) => p._id === item.productId);
        return (
          <div className="aw-order-item" key={item._id}>
            <img loading="lazy" src={imageUrl(product?.productImages[0])} alt={product?.productName} />
            <div>
              <div className="brand">{humanize(product?.productBrand)}</div>
              <div className="name">{product?.productName ?? "Watch"}</div>
            </div>
            <div className="qty">
              {formatPrice(item.itemPrice)} × {item.itemQuantity}
            </div>
            <div className="line">{formatPrice(item.itemPrice * item.itemQuantity)}</div>
          </div>
        );
      })}

      <div className="aw-order-foot">
        <div className="sums">
          <span>Watches {formatPrice(itemsPrice)}</span>
          <span>Delivery {order.orderDelivery === 0 ? "Free" : formatPrice(order.orderDelivery)}</span>
          <b>Total {formatPrice(order.orderTotal)}</b>
        </div>
        <div className="buttons">{children}</div>
      </div>
    </div>
  );
}
