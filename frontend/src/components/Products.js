import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  // for fetching products from API
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const ProductImgMap = {
    "accent chair":
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
    "albany sectional":
      "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600",
    "dining table":
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600",
    "bar stool":
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=600",
    "entertainment center":
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600",
    "emperor bed":
      "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=600",
    "high-back bench":
      "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600",
    "leather sofa":
      "https://images.pexels.com/photos/1866159/pexels-photo-1866159.jpeg?auto=compress&cs=tinysrgb&w=600",
    "modern bookshelf":
      "https://images.pexels.com/photos/1169019/pexels-photo-1169019.jpeg?auto=compress&cs=tinysrgb&w=600",
    "modern poster":
      "https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=600",
    shelf:
      "https://images.pexels.com/photos/1169019/pexels-photo-1169019.jpeg?auto=compress&cs=tinysrgb&w=600",
    "simple chair":
      "https://images.pexels.com/photos/1169019/pexels-photo-1169019.jpeg?auto=compress&cs=tinysrgb&w=600",
    "albany table":
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600",
    "suede armchair":
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
    "utopia sofa":
      "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600",
    armchair:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
    "wooden bed":
      "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=600",
    "wooden desk":
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600",
    "wooden table":
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600",
    "a first wooden table":
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600",
    "sofa set":
      "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600",
    "vase table":
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600",
  };
  const defaultImg =
    "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600";

  // for filters state
  const [search, setSearch] = useState("");
  const [company, setcompany] = useState("all");
  const [sort, setSort] = useState("a-z");
  const [price, setprice] = useState(500);
  const [shipping, setShipping] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    // fetch from API
    setLoading(true);
    try {
      axios.get("https://furniture-ecommerce-fullstack-aq68.onrender.com/api/v1/products").then((res) => {
        const item = res.data.products || res.data;

        setProducts(item);
        setLoading(false);
      });
    } catch (error) {
      console.log("error fetching product ", error);
      setLoading(false);
    }
  }, []);

  // for pagination

  const currentProduct = filteredProducts.slice(
    (currentPage - 1) * 10,
    currentPage * 10,
  );
  const totalpage = Math.ceil(filteredProducts.length / 10);

  useEffect(() => {
    let tempProduct = [...products];
    // for SEARCH
    if (search) {
      tempProduct = tempProduct.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }
      // price filter
    if (price) {
      tempProduct = tempProduct.filter((item)=>
        item.price <= price
      )
    }

    // company filter
    if (company !== "all") {
      tempProduct = tempProduct.filter(
        (item) => item.company?.toLowerCase() === company.toLowerCase(),
      );
    }
    // sort filter
    if (sort === "a-z") {
      tempProduct = tempProduct.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "z-a") {
      tempProduct = tempProduct.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === "high") {
      tempProduct = tempProduct.sort((a, b) => b.price - a.price);
    } else if (sort === "low") {
      tempProduct = tempProduct.sort((a, b) => a.price - b.price);
    }

    // shipping filter
    if (shipping) {
      tempProduct = tempProduct.filter((item) => item.shipping === true);
    }

    setFilteredProducts(tempProduct);
  }, [search, company, products, price, sort, shipping]);

  // loading state
  if (loading) {
    return <h2 className="loading-title">Loading Products......</h2>;
  }

  if (!products) {
    return <h2 className="no-products-title">Sorry, no products matched your search...</h2>;
  }

  return (
    <>
      {/* set all query */}
      <section className="filters-container ">
        <form className="filters-form" onSubmit={(e) => e.preventDefault()}>
          {/* SEARCH */}
          <div className="form-control ">
            <label>Search Products</label>
            <input
              type="text"
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Company */}
          <div className="form-control">
            <label>Select Company</label>
            <select
              className="select-input"
              value={company}
              onChange={(e) => setcompany(e.target.value)}
            >
              <option value="all">all</option>
              <option value="liddy">liddy</option>
              <option value="marcos">marcos</option>
              <option value="ikea">ikea</option>
              <option value="caressa">caressa</option>
            </select>
          </div>
          {/* SORT  */}
          <div className="form-control">
            <label>Sort By</label>
            <select
              className="select-input"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="a-z">a-z</option>
              <option value="z-a">z-a</option>
              <option value="high">high</option>
              <option value="low">low</option>
            </select>
          </div>
          {/* PRICE  */}
          <div className="form control  price-control-box">
            <div className="price-label">
              <label>select price</label>
              <span>${price}</span>
            </div>
            <input
              type="range"
              className="range-input"
              min="0"
              max="1000"
              value={price}
              onChange={(e) => setprice(Number(e.target.value))}
            />
            <div className="price-min-max ">
              <span>0</span>
              <span>max:$1000.00</span>
            </div>
          </div>
          {/* SHIPPING */}
          <div className="shipping-control-box form-control">
            <label htmlFor="shipping">Free Shipping</label>
            <input
              type="checkbox"
              id="shipping"
              name="shipping"
              checked={shipping}
              onChange={(e) => setShipping(e.target.checked)}
            />
          </div>

          {/* Search and Reset button */}

          <div className="form-control">
            <button className="search-btn" type="submit">
              SEARCH
            </button>
          </div>

          <div className="form-control">
            <button className="reset-btn" type="reset" onClick={()=>{
              setSearch("");
              setcompany("all");
              setSort("a-z");
              setprice(500)
              setShipping(false)
            }}>
              RESET
            </button>
          </div>
        </form>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured-section">
        <span className="section-title" style={{ color: "var(--text-color)", marginBottom: "2rem" }}>{products.length}  Products</span>
        <div className="title-underline"></div>
        <div className="products-grid">
          {currentProduct.map((product) => {
            const productName = product.name || "";
            const productimg = ProductImgMap[productName] || defaultImg;
            const prodId = product._id || product.id;
            return (
              <Link
                to={`/products/${prodId}`}
                key={prodId}
                className="product-card"
              >
                <div className="img-container">
                  <img src={productimg} alt={product.name} />
                </div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p>${product.price}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* pagination section */}

      <div className="pagination-container">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          PREV
        </button>

        <span className="page-btn">{currentPage}</span>
        <button
          className="page-btn"
          disabled={currentPage === totalpage}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
}

export default Products;
