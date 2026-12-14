import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useCartContext } from "../context/CartContext";



function Singleproducts() {
  const [product, setProduct] = useState([]);
  const [loading, setloading] = useState(true)
  const [amount, setAmount] = useState(1)
  

  const {id} = useParams()
  const {AddtoCart} = useCartContext()

  const productMap = {
    "accent chair": "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
    "albany sectional": "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600",
    "dining table": "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600",
    "bar stool": "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=600",
    "entertainment center": "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600",
    "emperor bed": "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=600",
    "high-back bench": "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600",
    "leather sofa": "https://images.pexels.com/photos/1866159/pexels-photo-1866159.jpeg?auto=compress&cs=tinysrgb&w=600",
    "modern bookshelf": "https://images.pexels.com/photos/1169019/pexels-photo-1169019.jpeg?auto=compress&cs=tinysrgb&w=600",
    "modern poster": "https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=600",
    shelf: "https://images.pexels.com/photos/1169019/pexels-photo-1169019.jpeg?auto=compress&cs=tinysrgb&w=600",
    "simple chair": "https://images.pexels.com/photos/1169019/pexels-photo-1169019.jpeg?auto=compress&cs=tinysrgb&w=600",
    "albany table": "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600",
    "suede armchair": "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
    "utopia sofa": "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600",
    armchair: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
    "wooden bed": "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=600",
    "wooden desk": "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600",
    "wooden table": "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600",
    "a first wooden table": "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600",
    "sofa set": "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600",
    "vase table": "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600",
  }

  const DefaultImg = "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=600"


  useEffect(()=>{
  
    try {
       axios.get("https://furniture-ecommerce-fullstack-aq68.onrender.com/api/v1/products/static").then((res)=>{
        const products = res.data.products || res.data;
        const foundproducts = products.find((product)=>String(product._id || product.id)=== String(id))
        setProduct(foundproducts)
        setloading(false)
      })
    } catch (error) {
      console.log(error);
      
    } 
  },[id])

  
  const productName = product.name || ""
  const productimg  = productMap[productName] || DefaultImg

  if (loading) {
    return <h2 className="loading-title">Loading Product Details...</h2>;
  } 

  const handleAddtoCart = () => {
    const productData = {
      name: product.name,
      price: product.price,
      company: product.company,
      image:productimg,
    }
    AddtoCart(id, amount, productData, "defaultColor")
  
  }
  return (
    <section className="single-product-container">
      <Link to="/products" className="back-btn">
        Back to button
      </Link>
      <div className="product-center">
        <div className="single-img-container img">
          <img src={productimg} alt={product.name} />
        </div>
        <div className="content-right">
          <h2>{product.name || ""}</h2>
          <div className="product-company">{product.company || "liddy"}</div>
          <div className="product-price">${product.price}</div>
          <div className="product-desc">
            {product.desc ||
              "Cloud bread VHS hell of banjo bicycle rights jianbing umami mumblecore etsy 8-bit pok pok +1 wolf. Vexillologist yr dreamcatcher waistcoat, authentic chillwave trust fund. Viral typewriter fingerstache pinterest pork belly narwhal. Schlitz venmo everyday carry kitsch pitchfork chillwave iPhone taiyaki trust fund hashtag kinfolk microdosing gochujang live-edge"}
          </div>
           <div className="color-container">
              <span>Color : </span>
              <div className="product-colors ">
                <span  className="color-dot" style={{backgroundColor:"#ff5733"}}></span>
                <span  className="color-dot" style={{backgroundColor:"#FF00FF"}}></span>
                <span  className="color-dot" style={{backgroundColor:"#00FF00"}}></span>
                <span  className="color-dot" style={{backgroundColor:"#000"}}></span>
                <span  className="color-dot" style={{backgroundColor:"#FFFF00 "}}></span>
                 
              </div>
              <div className="amount-container">
                <span>Amount : </span>
                <select  value={amount} className="amount-select-comfy" onChange={(e)=>setAmount(Number(e.target.value))}>
                  {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map((num)=>(
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
              <button  className="add-to-cart-btn" onClick={handleAddtoCart}> Add to Cart</button>
             
              
        </div>
       
        </div>
        
       
      </div>
    </section>
  );
}

export default Singleproducts;
