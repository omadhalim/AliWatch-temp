import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { useLocation } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import { setAdmin, setProducts } from "./slice";
import { retrieveAdmin, retrieveProducts } from "./selector";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { CartItem } from "../../../lib/types/search";
import { ProductBrand, ProductCollection } from "../../../lib/enums/product.enum";
import { humanize } from "../../../lib/config";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import WatchCard from "../../components/watchCard";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
  setAdmin: (data: Member) => dispatch(setAdmin(data)),
});
const productsRetriever = createSelector(retrieveProducts, (products) => ({ products }));
const adminRetriever = createSelector(retrieveAdmin, (admin) => ({ admin }));

const PAGE_SIZE = 9;
const SORTS = [
  { value: "createdAt", label: "Newest" },
  { value: "productPrice", label: "Price: low to high" },
  { value: "productViews", label: "Most popular" },
];

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products({ onAdd }: ProductsProps) {
  const { setProducts, setAdmin } = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever);
  const { admin } = useSelector(adminRetriever);
  const { search: queryString } = useLocation();

  const brandFromUrl = new URLSearchParams(queryString).get("brand") as ProductBrand | null;
  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: PAGE_SIZE,
    order: "createdAt",
    productBrand: brandFromUrl ?? undefined,
  });
  const [searchText, setSearchText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  // A click on a brand in the hero opens this page with ?brand=...
  useEffect(() => {
    setProductSearch((prev) => ({ ...prev, page: 1, productBrand: brandFromUrl ?? undefined }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandFromUrl]);

  // Reload the list whenever a filter, the sort or the page changes
  useEffect(() => {
    setLoading(true);
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSearch]);

  // Store info for the boutique band at the bottom
  useEffect(() => {
    new MemberService()
      .getAdmin()
      .then((data) => setAdmin(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** HANDLERS **/
  const update = (changes: Partial<ProductInquiry>) =>
    setProductSearch((prev) => ({ ...prev, page: 1, ...changes }));

  const searchHandler = () => update({ search: searchText.trim() || undefined });

  const resetFilters = () => {
    setSearchText("");
    setProductSearch({ page: 1, limit: PAGE_SIZE, order: "createdAt" });
  };

  const hasFilters = Boolean(
    productSearch.productBrand || productSearch.productCollection || productSearch.search
  );

  return (
    <>
      <section className="aw-catalog">
        <div className="aw-container">
          <div className="aw-filters">
            <div className="aw-chips">
              <button
                className={!productSearch.productCollection ? "active" : ""}
                onClick={() => update({ productCollection: undefined })}
              >
                All watches
              </button>
              {Object.values(ProductCollection).map((category) => (
                <button
                  key={category}
                  className={productSearch.productCollection === category ? "active" : ""}
                  onClick={() => update({ productCollection: category })}
                >
                  {humanize(category)}
                </button>
              ))}
            </div>

            <div className="aw-filter-row">
              <div className="aw-search">
                <SearchIcon fontSize="small" />
                <input
                  value={searchText}
                  placeholder="Search a model, e.g. Submariner"
                  onChange={(e) => {
                    setSearchText(e.target.value);
                    if (e.target.value === "") update({ search: undefined });
                  }}
                  onKeyDown={(e) => e.key === "Enter" && searchHandler()}
                />
                <button onClick={searchHandler}>Search</button>
              </div>

              <select
                className="aw-select"
                value={productSearch.productBrand ?? ""}
                onChange={(e) => update({ productBrand: (e.target.value || undefined) as ProductBrand | undefined })}
              >
                <option value="">All brands</option>
                {Object.values(ProductBrand).map((brand) => (
                  <option key={brand} value={brand}>
                    {humanize(brand)}
                  </option>
                ))}
              </select>

              <select
                className="aw-select"
                value={productSearch.order}
                onChange={(e) => update({ order: e.target.value })}
              >
                {SORTS.map((sort) => (
                  <option key={sort.value} value={sort.value}>
                    {sort.label}
                  </option>
                ))}
              </select>

              {hasFilters && (
                <button className="aw-reset" onClick={resetFilters}>
                  Reset
                </button>
              )}
            </div>
          </div>

          {loading && products.length === 0 ? (
            <div className="aw-empty">Loading watches…</div>
          ) : products.length === 0 ? (
            <div className="aw-empty">No watches match these filters.</div>
          ) : (
            <div className="aw-watch-grid">
              {products.map((watch, i) => (
                <WatchCard
                  key={watch._id}
                  watch={watch}
                  index={(productSearch.page - 1) * PAGE_SIZE + i}
                  onAdd={onAdd}
                />
              ))}
            </div>
          )}

          <div className="aw-pager">
            <button
              className="aw-btn small"
              disabled={productSearch.page === 1}
              onClick={() => setProductSearch((prev) => ({ ...prev, page: prev.page - 1 }))}
            >
              ← Previous
            </button>
            <span>Page {productSearch.page}</span>
            <button
              className="aw-btn small"
              disabled={products.length < PAGE_SIZE}
              onClick={() => setProductSearch((prev) => ({ ...prev, page: prev.page + 1 }))}
            >
              Next →
            </button>
          </div>
        </div>
      </section>

      <section className="aw-boutique">
        <div className="aw-container">
          <div>
            <span className="aw-eyebrow">Visit our boutique</span>
            <h3>See the watches in person before you choose.</h3>
          </div>
          <div className="info">
            <div>
              <span>Address</span>
              <b>{admin?.memberAddress ?? "Seoul, Gangnam-gu"}</b>
            </div>
            <div>
              <span>Phone</span>
              <b>{admin?.memberPhone ?? "+82 10 0000 0001"}</b>
            </div>
            <div>
              <span>Hours</span>
              <b>Mon – Sat, 10:00 – 20:00</b>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
