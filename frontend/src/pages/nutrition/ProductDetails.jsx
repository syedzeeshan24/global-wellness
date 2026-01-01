// src/pages/nutrition/ProductDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetails.css";

import applesImg from "../../assets/images/apples.jpg";
import pineapplesImg from "../../assets/images/pineapples.jpg";
import grapesImg from "../../assets/images/grapes.jpg";
import avocadosImg from "../../assets/images/avocados.jpg";
// import other images...

const productImages = {
  Apples: applesImg,
  Pineapples: pineapplesImg,
  Grapes: grapesImg,
  Avocados: avocadosImg,
  // add remaining products...
};

const productPrices = {
  Apples: "$2.99 / lb",
  Pineapples: "$3.49 / piece",
  Grapes: "$4.99 / lb",
  Avocados: "$1.49 / piece",
  // add remaining products...
};

const productDescriptions = {
  Apples: "Fresh and juicy apples, perfect for snacking and cooking.",
  Pineapples: "Sweet and tropical pineapples, full of flavor.",
  Grapes: "Seedless grapes, great for desserts or snacks.",
  Avocados: "Creamy avocados, perfect for toast or salads.",
  // add remaining products...
};

const ProductDetails = () => {
  const { productName } = useParams();
  const [product, setProduct] = useState({});
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setProduct({
      name: productName,
      image: productImages[productName] || "https://via.placeholder.com/300",
      price: productPrices[productName] || "Price not available",
      description: productDescriptions[productName] || "No description available",
      link: `https://www.amazon.com/s?k=${encodeURIComponent(productName)}`,
    });
  }, [productName]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find(item => item.name === product.name);
    if (existing) {
      existing.quantity += Number(quantity);
    } else {
      cart.push({ ...product, quantity: Number(quantity) });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${quantity} ${product.name} added to cart!`);
  };

  if (!product.name) return <p>Loading...</p>;

  return (
    <div className="product-details-container">
      <Link to="/grocery-list">← Back to Grocery List</Link>
      <div className="product-card">
        <img src={product.image} alt={product.name} />
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price">{product.price}</p>
          <p className="description">{product.description}</p>
          <div className="quantity-section">
            <label>Quantity: </label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
          <button onClick={addToCart} className="buy-now-btn">
            Add to Cart
          </button>
          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className="buy-now-btn"
          >
            Buy on Amazon
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
