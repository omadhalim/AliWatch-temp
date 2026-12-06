import { useState } from "react";
import { CartItem } from "../../lib/types/search";

const readCart = (): CartItem[] => {
  try {
    const cartJson = localStorage.getItem("cartData");
    return cartJson ? JSON.parse(cartJson) : [];
  } catch {
    return [];
  }
};

/** Basket kept in localStorage so it survives a page refresh */
const useBasket = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(readCart);

  const save = (items: CartItem[]) => {
    setCartItems(items);
    if (items.length) localStorage.setItem("cartData", JSON.stringify(items));
    else localStorage.removeItem("cartData");
  };

  /** Adds input.quantity pieces (1 by default) of a watch */
  const onAdd = (input: CartItem) => {
    const amount = Math.max(1, input.quantity || 1);
    const exist = cartItems.find((item) => item._id === input._id);
    if (exist) {
      save(
        cartItems.map((item) =>
          item._id === input._id ? { ...item, quantity: item.quantity + amount } : item
        )
      );
    } else {
      save([...cartItems, { ...input, quantity: amount }]);
    }
  };

  const onRemove = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    if (!exist) return;
    if (exist.quantity <= 1) {
      save(cartItems.filter((item) => item._id !== input._id));
    } else {
      save(
        cartItems.map((item) =>
          item._id === input._id ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    }
  };

  const onDelete = (input: CartItem) => {
    save(cartItems.filter((item) => item._id !== input._id));
  };

  const onDeleteAll = () => save([]);

  return { cartItems, onAdd, onRemove, onDelete, onDeleteAll };
};

export default useBasket;
