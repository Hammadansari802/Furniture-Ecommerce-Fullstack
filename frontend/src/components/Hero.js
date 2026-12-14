import React from "react";

import { Link } from "react-router-dom";
function Hero() {
  return (
    <>
      <div className="hero-container">
        <div className="hero-left">
          <h1>We are changing the way people shop</h1>
          <p>
           Discover handcrafted furniture and stylish home essentials designed to 
          bring ultimate comfort, elegance, and modern living right into your living spaces.
          </p>
          <Link to="/products" className="hero-btn" >Our Products</Link>
        </div>
        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            alt="sofa chair" 
            className="hero-img-main"
          />
        </div>
      </div>
    </>
  );
}

export default Hero;
