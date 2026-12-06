import React from "react";
import Menu from "@mui/material/Menu";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import {
  FREE_DELIVERY_THRESHOLD,
  Messages,
  calculateDelivery,
  formatPrice,
  imageUrl,
} from "../../../lib/config";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";
import OrderService from "../../services/OrderService";

interface BasketProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const history = useHistory();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const itemsPrice = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const delivery = calculateDelivery(itemsPrice);
  const total = itemsPrice + delivery;
  const missingForFree = FREE_DELIVERY_THRESHOLD - itemsPrice;
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  /** HANDLERS **/
  const proceedOrderHandler = async () => {
    try {
      setAnchorEl(null);
      if (!authMember) throw new Error(Messages.error2);

      const order = new OrderService();
      await order.createOrder(cartItems);
      onDeleteAll();
      await sweetTopSmallSuccessAlert("Order is created!", 1200);

      // REFRESH VIA CONTEXT
      setOrderBuilder(new Date());
      history.push("/orders");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <>
      <button className="aw-icon-btn" onClick={(e) => setAnchorEl(e.currentTarget)} aria-label="Basket">
        <ShoppingBagOutlinedIcon />
        Cart
        <span className="aw-cart-count">{count}</span>
      </button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{ paper: { sx: { mt: 1 } } }}
      >
        <div className="aw-basket">
          <div className="head">
            <span>Your basket</span>
            {cartItems.length > 0 && <button onClick={onDeleteAll}>Clear all</button>}
          </div>

          {cartItems.length === 0 ? (
            <div className="empty">Your basket is empty.</div>
          ) : (
            <>
              <div className="items">
                {cartItems.map((item) => (
                  <div className="aw-basket-item" key={item._id}>
                    <img src={imageUrl(item.image)} alt={item.name} />
                    <div>
                      {item.brand && <div className="brand">{item.brand}</div>}
                      <div className="name">{item.name}</div>
                      <div className="price">{formatPrice(item.price)}</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                      <button
                        onClick={() => onDelete(item)}
                        style={{ border: "none", background: "none", cursor: "pointer", color: "#9a968d" }}
                        aria-label="Remove"
                      >
                        <CloseIcon fontSize="small" />
                      </button>
                      <div className="aw-qty">
                        <button onClick={() => onRemove(item)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => onAdd({ ...item, quantity: 1 })}>+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary">
                <div className="row">
                  <span>Watches</span>
                  <span>{formatPrice(itemsPrice)}</span>
                </div>
                <div className="row">
                  <span>Delivery</span>
                  <span>{delivery === 0 ? "Free" : formatPrice(delivery)}</span>
                </div>
                <div className="row total">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {delivery > 0 && (
                <div className="hint">
                  Add {formatPrice(missingForFree)} more for free insured delivery.
                </div>
              )}

              <button className="aw-btn solid order-btn" onClick={proceedOrderHandler}>
                Place order <span className="aw-arrow">→</span>
              </button>
            </>
          )}
        </div>
      </Menu>
    </>
  );
}
