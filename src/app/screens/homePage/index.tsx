import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import PopularWatches from "./PopularWatches";
import AboutUs from "./AboutUs";
import NewArrivals from "./NewArrivals";
import StyleIcons from "./StyleIcons";
import FaqSection from "./FaqSection";
import CtaBanner from "./CtaBanner";
import { setNewWatches, setPopularWatches } from "./slice";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import ProductService from "../../services/ProductService";
import "../../../css/home.css";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularWatches: (data: Product[]) => dispatch(setPopularWatches(data)),
  setNewWatches: (data: Product[]) => dispatch(setNewWatches(data)),
});

interface HomePageProps {
  onAdd: (item: CartItem) => void;
}

export default function HomePage({ onAdd }: HomePageProps) {
  const { setPopularWatches, setNewWatches } = actionDispatch(useDispatch());

  // componentDidMount: load everything the home page shows
  useEffect(() => {
    const product = new ProductService();

    // CUSTOMER FAVORITES = most viewed
    product
      .getProducts({ page: 1, limit: 3, order: "productViews" })
      .then((data) => setPopularWatches(data))
      .catch((err) => console.log(err));

    // NEW ARRIVALS = newest
    product
      .getProducts({ page: 1, limit: 4, order: "createdAt" })
      .then((data) => setNewWatches(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="homepage">
      <PopularWatches onAdd={onAdd} />
      <NewArrivals onAdd={onAdd} />
      <StyleIcons />
      <AboutUs />
      <FaqSection />
      <CtaBanner />
    </div>
  );
}
