import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
export const cartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("comfy_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("comfy_cart", JSON.stringify(cart));
  }, [cart]);

  const AddtoCart = (id, amount, product, color) => {
    const cartID = id + color;
    const existingID = cart.find((item) => item.cartID === cartID);
    if (existingID) {
      const updateID = cart.map((item) => {
        if (item.cartID === cartID) {
          return { ...item, amount: item.amount + amount };
        }
        return item;
      });
      setCart(updateID);
      
    } else {
      const newItem = {
        cartID,
        id,
        name: product.name,
        price: product.price,
        company: product.company,
        image: product.image,
        color,
        amount,
      };
      setCart([...cart, newItem]);
    }
    toast.success("Item added to cart")
  };

  const removeItem = (cartID) => {
    const updatedCart = cart.filter((item) => item.cartID !== cartID);
    setCart(updatedCart);
    toast.error("Item removed from cart")
    localStorage.setItem("comfy_cart", JSON.stringify(updatedCart));
  };
  return (
    <cartContext.Provider value={{ AddtoCart, cart, removeItem }}>
      {children}
    </cartContext.Provider>
  );
};
export const useCartContext = () => {
  return useContext(cartContext);
};
