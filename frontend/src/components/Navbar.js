import React from "react";
import { Link } from "react-router-dom";
import { useThemeContext } from "../context/themeContext";
function Navbar() {
  const { theme,toggleTheme} = useThemeContext()
  return (
    <>
      {" "}
      <div className="top-header">
       
        <Link to="login ">Sign in</Link>
        <Link to="/signup">Create Account</Link>
      </div>
      <nav>
        <div className="navbar" >
          <div className="nav-brand" style={{ backgroundColor: "#2563eb" }}>C</div>

          <ul className="nav-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/About">About</Link>
            </li>
            <li>
              <Link to="/Products">Product</Link>
            </li>
            <li>
              <Link to="/Cart">Cart</Link>
            </li>
          </ul>

          <div className="nav-actions">
            <button className="theme-toggle-btn"onClick={toggleTheme} >{theme==="dark"?"☀️": "🌙"}</button>
            <div className="cart-btn-wrapper">
              <Link to="/cart"  >🛒</Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
