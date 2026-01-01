// src/pages/nutrition/Cart.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const updateQuantity = (index, quantity) => {
    const newCart = [...cart];
    newCart[index].quantity = Number(quantity);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const getTotalPrice = (item) => {
    const match = item.price.match(/\$([\d.]+)/);
    const price = match ? parseFloat(match[1]) : 0;
    return (price * item.quantity).toFixed(2);
  };

  const totalCartPrice = cart.reduce((sum, item) => sum + parseFloat(getTotalPrice(item)), 0).toFixed(2);

  if (!cart.length) return (
    <div className="cart-container">
      <h1>🛒 Your Cart</h1>
      <p>Your cart is empty.</p>
      <Link to="/grocery-list">← Back to Grocery List</Link>
    </div>
  );

  return (
    <div className="cart-container">
      <h1>🛒 Your Cart</h1>
      <Link to="/grocery-list">← Back to Grocery List</Link>
      <div className="cart-items">
        {cart.map((item, index) => (
          <div key={index} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
              <h2>{item.name}</h2>
              <p className="price">{item.price}</p>
              <div className="quantity-section">
                <label>Quantity: </label>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(index, e.target.value)}
                />
              </div>
              <p>Total: ${getTotalPrice(item)}</p>
              <div className="cart-actions">
                <button onClick={() => removeItem(index)}>Remove</button>
                <a
                  href={`https://www.amazon.com/s?k=${encodeURIComponent(item.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buy on Amazon
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <h2 className="cart-total">🧾 Total: ${totalCartPrice}</h2>
    </div>
  );
};

export default Cart;
