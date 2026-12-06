import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { useHistory, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { setChosenProduct } from "./slice";
import { retrieveChosenProduct } from "./selector";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import {
  FREE_DELIVERY_THRESHOLD,
  formatPrice,
  humanize,
  imageUrl,
} from "../../../lib/config";
import ProductService from "../../services/ProductService";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setChosenProduct: (data: Product | null) => dispatch(setChosenProduct(data)),
});
const chosenProductRetriever = createSelector(retrieveChosenProduct, (chosenProduct) => ({
  chosenProduct,
}));

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct({ onAdd }: ChosenProductProps) {
  const { productId } = useParams<{ productId: string }>();
  const { setChosenProduct } = actionDispatch(useDispatch());
  const { chosenProduct } = useSelector(chosenProductRetriever);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [notFound, setNotFound] = useState<boolean>(false);
  const history = useHistory();

  useEffect(() => {
    setChosenProduct(null);
    setNotFound(false);
    new ProductService()
      .getProduct(productId)
      .then((data) => setChosenProduct(data))
      .catch((err) => {
        console.log(err);
        setNotFound(true);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  if (notFound)
    return (
      <div className="aw-container aw-detail-empty">
        <div className="aw-empty">This watch is not available any more.</div>
        <button className="aw-btn" onClick={() => history.push("/products")}>
          Back to collection <span className="aw-arrow">→</span>
        </button>
      </div>
    );
  if (!chosenProduct) return <div className="aw-container aw-detail-empty">Loading…</div>;

  const watch = chosenProduct;
  const hasDiscount = (watch.productOldPrice ?? 0) > watch.productPrice;
  const soldOut = watch.productLeftCount <= 0;
  const maxQuantity = Math.max(1, watch.productLeftCount);

  const specs = [
    ["Brand", humanize(watch.productBrand)],
    ["Category", humanize(watch.productCollection)],
    ["Case size", `${watch.productCaseSize} mm`],
    ["Material", humanize(watch.productMaterial)],
    ["Movement", humanize(watch.productMovement)],
    ["Water resistance", `${watch.productWaterResistance} m`],
    ["In stock", soldOut ? "Sold out" : `${watch.productLeftCount} pcs`],
  ];

  /** HANDLERS **/
  const addToBasket = () => {
    onAdd({
      _id: watch._id,
      quantity,
      name: watch.productName,
      brand: humanize(watch.productBrand),
      price: watch.productPrice,
      image: watch.productImages[0],
    });
    sweetTopSmallSuccessAlert("Added to your basket", 900);
  };

  return (
    <section className="aw-detail">
      <div className="aw-container aw-detail-grid">
        <div className="aw-gallery">
          <Swiper
            loop={watch.productImages.length > 1}
            spaceBetween={10}
            navigation={watch.productImages.length > 1}
            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="main"
          >
            {watch.productImages.map((path) => (
              <SwiperSlide key={path}>
                <img src={imageUrl(path)} alt={watch.productName} />
              </SwiperSlide>
            ))}
          </Swiper>
          {watch.productImages.length > 1 && (
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={4}
              freeMode
              watchSlidesProgress
              modules={[FreeMode, Navigation, Thumbs]}
              className="thumbs"
            >
              {watch.productImages.map((path) => (
                <SwiperSlide key={path}>
                  <img src={imageUrl(path)} alt="" />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        <div className="aw-detail-info">
          <div className="brand">{humanize(watch.productBrand)}</div>
          <h2>{watch.productName}</h2>
          <div className="views">
            <VisibilityOutlinedIcon sx={{ fontSize: 16 }} /> {watch.productViews} views
          </div>

          <div className="price-row">
            <span className="aw-price">
              {hasDiscount && <span className="old">{formatPrice(watch.productOldPrice ?? 0)}</span>}
              <span className="now big">{formatPrice(watch.productPrice)}</span>
            </span>
            {hasDiscount && (
              <span className="save">
                Save {formatPrice((watch.productOldPrice ?? 0) - watch.productPrice)}
              </span>
            )}
          </div>

          <p className="desc">{watch.productDesc}</p>

          <table className="aw-specs">
            <tbody>
              {specs.map(([label, value]) => (
                <tr key={label}>
                  <th>{label}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="buy-row">
            <div className="aw-qty">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(maxQuantity, q + 1))}>+</button>
            </div>
            <button className="aw-btn solid" disabled={soldOut} onClick={addToBasket}>
              {soldOut ? "Sold out" : "Add to basket"} <span className="aw-arrow">+</span>
            </button>
          </div>

          <div className="perks">
            <div>
              <LocalShippingOutlinedIcon fontSize="small" />
              {watch.productPrice >= FREE_DELIVERY_THRESHOLD
                ? "Free insured delivery for this watch"
                : `Free delivery on orders over ${formatPrice(FREE_DELIVERY_THRESHOLD)} · otherwise $100`}
            </div>
            <div>
              <VerifiedOutlinedIcon fontSize="small" /> Authenticity checked by our watchmaker
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
