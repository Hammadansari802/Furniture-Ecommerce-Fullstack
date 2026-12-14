import React, { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { useCartContext } from "../context/CartContext";
function Cart() {
  const { cart, removeItem } = useCartContext();

  const totalAmount = cart.reduce(
    (total, item) => total + item.amount * item.price,
    0,
  );

  if (cart.length === 0) {
    return (
      <div className="cart-empty-container">
        <h2>Your Cart is Empty</h2>
        <Link to="/products" className="cart-fill-btn ">
          Fill it
        </Link>
      </div>
    );
  }

  return (
    <section className="cart-container">
      <h1>Shopping Cart</h1>
      <hr className="cart-hr " />
      {cart.map((item) => {
        const { image, name,  color, amount, price } = item;
        return (
          <article className="cart-item-row ">
            <img src={image} alt={name} className="cart-img " />
            <div className="cart-details">
              <div className="cart-title">{name}</div>
              <div className="cart-price"> Price : {price}</div>
              <span
                className="cart-dot"
                style={{ backgroundColor: color }}
              ></span>
              <span className="cart-qty">Quantity : {amount}</span>
            </div>

            <div className="cart-action-box">
              <h4 className="cart-item-total">${price * amount} </h4>
              <button
                className="cart-remove-btn"
                onClick={() => removeItem(item.cartID)}
              >
                remove
              </button>
            </div>
          </article>
        );
      })}
      <section className="cart-footer">
        <h3>Order Total : ${totalAmount}</h3>
      </section>
    </section>
  );
}

export default Cart;
