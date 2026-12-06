import React from "react";
import { useHistory } from "react-router-dom";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import { formatPrice, humanize, imageUrl } from "../../../lib/config";
import "../../../css/watchCard.css";

interface WatchCardProps {
  watch: Product;
  /** Card number shown as "01." like the design */
  index?: number;
  badge?: string;
  onAdd?: (item: CartItem) => void;
}

/** One watch in a grid: photo, brand, name and price (Eterna style card) */
export default function WatchCard({ watch, index, badge, onAdd }: WatchCardProps) {
  const history = useHistory();
  const hasDiscount = (watch.productOldPrice ?? 0) > watch.productPrice;
  const soldOut = watch.productLeftCount <= 0;

  const addToBasket = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!onAdd || soldOut) return;
    onAdd({
      _id: watch._id,
      quantity: 1,
      name: watch.productName,
      brand: humanize(watch.productBrand),
      price: watch.productPrice,
      image: watch.productImages[0],
    });
  };

  return (
    <article className="aw-watch-card" onClick={() => history.push(`/products/${watch._id}`)}>
      <div className="photo">
        <img src={imageUrl(watch.productImages[0])} alt={watch.productName} loading="lazy" decoding="async" />
        {(badge || hasDiscount || soldOut) && (
          <span className={`badge${soldOut ? " sold" : ""}`}>
            {soldOut ? "Sold out" : badge ?? "Sale"}
          </span>
        )}
        <span className="fav" aria-hidden="true">
          <FavoriteBorderIcon fontSize="small" />
        </span>
        {index !== undefined && <span className="num">{String(index + 1).padStart(2, "0")}.</span>}
        {/* Same as Burak: hovering the photo shows a basket button */}
        {onAdd && !soldOut && (
          <button className="shop-btn" onClick={addToBasket} aria-label="Add to basket" title="Add to basket">
            <img src="/icons/shopping-cart.svg" alt="" />
          </button>
        )}
      </div>
      <div className="meta">
        <div className="brand">{humanize(watch.productBrand)}</div>
        <div className="name">{watch.productName}</div>
        <div className="bottom">
          <span className="aw-price">
            {hasDiscount && <span className="old">{formatPrice(watch.productOldPrice ?? 0)}</span>}
            <span className="now">{formatPrice(watch.productPrice)}</span>
          </span>
          <span className="views">
            <VisibilityOutlinedIcon sx={{ fontSize: 15 }} /> {watch.productViews}
          </span>
        </div>
      </div>
    </article>
  );
}
