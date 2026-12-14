import React from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
function FeaturedProducts() {
  const productImageMap = {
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
      "https://images.pexels.com/photos/1571450/pexels-photo-1571450.jpeg?auto=compress&cs=tinysrgb&w=600",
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

  const defaultImage =
    "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600";

  const [products, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);


 

  useEffect(() => {
    try {
      axios.get("https://furniture-ecommerce-fullstack-aq68.onrender.com/api/v1/products/static").then((res) => {
        const items = res.data.products || res.data;
        setProduct(items);
        setLoading(false);
      });
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <h2 className="loading-title">Loading Products.....</h2>;
  }
  return (
    <div className="products-page-container">
      
      <div className="products-content">
        <h2 className="products-heading" style={{ color: "var(--text-color)", marginBottom: "2rem" }}>Featured products</h2>

        <div className="produts-grid">
          {products.map((product) => {
            const ProductName = product.name 
            const Productimg = productImageMap[ProductName] || defaultImage;
            const prodId = product._id || product.id;
            return (
              <Link
                to={`/products/${prodId}`}
                key={prodId}
                className="product-card"
              >
                <div className="img-container">
                  <img src={Productimg} alt={product.name} />
                </div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p>${product.price}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FeaturedProducts;



