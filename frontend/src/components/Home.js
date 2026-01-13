import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import MetaData from "./layouts/MetaData";
import Product from "./product/Product";
import Loader from "./layouts/Loader";
import Pagination from "react-js-pagination";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

import { getProducts } from "../actions/productActions";
import "./Home.css";

const Range = Slider.Range;

const Home = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [price, setPrice] = useState([1, 10000]);
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState(0);

  const categories = [
    "Electronics",
    "Cameras",
    "Laptop",
    "Accessories",
    "Headphones",
    "Food",
    "Sports",
    "Outdoor",
    "Home",
    "Beauty/Health",
    "Clothes/Shoes",
  ];

  const dispatch = useDispatch();
  const { keyword } = useParams();

  const {
    loading,
    products,
    error,
    productsCount,
    resPerPage,
    filteredProductsCount,
  } = useSelector((state) => state.products);

  useEffect(() => {
    if (error) {
      return toast.error(error);
    }

    dispatch(getProducts(keyword, currentPage, price, category, rating));
  }, [dispatch, error, keyword, currentPage, price, category, rating]);

  function setCurrentPageNo(pageNumber) {
    setCurrentPage(pageNumber);
  }

  let count = productsCount;
  if (keyword) {
    count = filteredProductsCount;
  }

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <MetaData title={"Buy Best Products Online"} />

          <section className="home-section">
            <div className="home-container">
              <div className="filter-sidebar">

                <div className="filter-group">
                  <h4>Categories</h4>
                  <ul className="category-list">
                    <li
                      onClick={() => setCategory("")}
                      className={category === "" ? "active" : ""}
                    >
                      All Categories
                    </li>
                    {categories.map((cat) => (
                      <li
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={category === cat ? "active" : ""}
                      >
                        {cat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="products-grid-filtered">
                {keyword && (
                  <div className="search-results">
                    <h2>Search Results for "{keyword}"</h2>
                    <p>{count} products found</p>
                  </div>
                )}

                {category && (
                  <div className="category-results">
                    <h2>Products in "{category}" category</h2>
                    <p>{count} products found</p>
                  </div>
                )}

                <div className="products-container">
                  {products &&
                    products.map((product) => (
                      <Product key={product._id} product={product} />
                    ))}
                </div>

                {resPerPage <= count && (
                  <div className="pagination-wrapper">
                    <Pagination
                      activePage={currentPage}
                      itemsCountPerPage={resPerPage}
                      totalItemsCount={productsCount}
                      onChange={setCurrentPageNo}
                      nextPageText={"Next"}
                      prevPageText={"Prev"}
                      firstPageText={"First"}
                      lastPageText={"Last"}
                      itemClass="page-item"
                      linkClass="page-link"
                    />
                  </div>
                )}
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default Home;
