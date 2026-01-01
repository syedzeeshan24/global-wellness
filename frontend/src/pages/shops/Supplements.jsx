import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Sample product data with Amazon links
const productsData = [
  {
    id: 1,
    name: "Vitamin C 1000mg",
    category: "Vitamins",
    description: "Boost your immunity and energy levels.",
    price: 19.99,
    badge: "Best Seller",
    image: "https://via.placeholder.com/150",
    amazon: "https://www.amazon.com/dp/B01N6QYH3G",
  },
  {
    id: 2,
    name: "Magnesium Capsules",
    category: "Minerals",
    description: "Support muscle and nerve function.",
    price: 14.99,
    badge: "Top Rated",
    image: "https://via.placeholder.com/150",
    amazon: "https://www.amazon.com/dp/B01M8O4G3G",
  },
  {
    id: 3,
    name: "Ashwagandha Extract",
    category: "Herbs",
    description: "Reduce stress and improve mental wellness.",
    price: 24.99,
    badge: "New",
    image: "https://via.placeholder.com/150",
    amazon: "https://www.amazon.com/dp/B07J2KJ9QF",
  },
];

const categories = ["All", "Vitamins", "Minerals", "Herbs", "Protein", "Oils"];

const Supplements = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredProducts, setFilteredProducts] = useState(productsData);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("supplementsCart")) || [];
    setCart(savedCart);
  }, []);

  // Filter products by category
  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredProducts(productsData);
    } else {
      setFilteredProducts(productsData.filter(p => p.category === selectedCategory));
    }
  }, [selectedCategory]);

  const addToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    localStorage.setItem("supplementsCart", JSON.stringify(updatedCart));
    alert(`${product.name} added to cart!`);
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("supplementsCart", JSON.stringify(updatedCart));
  };

  return (
    <div style={pageStyle}>
      <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>Supplements 🛒</h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>
        Explore wellness supplements and buy directly from Amazon.
      </p>

      {/* Categories */}
      <div style={categoryContainer}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              ...categoryButton,
              backgroundColor: selectedCategory === cat ? "#3182ce" : "#edf2f7",
              color: selectedCategory === cat ? "#fff" : "#2d3748",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div style={productsGrid}>
        {filteredProducts.map((product) => (
          <div key={product.id} style={productCard}>
            <div style={{ position: "relative" }}>
              {product.badge && <span style={badgeStyle}>{product.badge}</span>}
              <img src={product.image} alt={product.name} style={productImage} />
            </div>
            <h3>{product.name}</h3>
            <p style={{ color: "#4a5568" }}>{product.description}</p>
            <p style={{ fontWeight: "bold" }}>${product.price.toFixed(2)}</p>
            <button style={addButton} onClick={() => addToCart(product)}>
              Add to Cart
            </button>
            <a
              href={product.amazon}
              target="_blank"
              rel="noopener noreferrer"
              style={amazonButton}
            >
              Buy on Amazon
            </a>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div style={cartSummary}>
          <h3>Cart Summary ({cart.length} items)</h3>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} - ${item.price.toFixed(2)}
                <button
                  style={removeButton}
                  onClick={() => removeFromCart(item.id)}
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
          <button style={checkoutButton} onClick={() => alert("Checkout coming soon!")}>
            Checkout
          </button>
        </div>
      )}

      {/* Return Button */}
      <button onClick={() => navigate("/shop")} style={returnButton}>
        🔙 Return to Shop Home
      </button>
    </div>
  );
};

// Styles
const pageStyle = {
  padding: "2rem",
  maxWidth: "1200px",
  margin: "0 auto",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const categoryContainer = {
  display: "flex",
  gap: "1rem",
  flexWrap: "wrap",
  marginBottom: "2rem",
};

const categoryButton = {
  padding: "0.5rem 1rem",
  border: "none",
  borderRadius: "12px",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "all 0.3s",
};

const productsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "1.5rem",
};

const productCard = {
  background: "#f7fafc",
  padding: "1rem",
  borderRadius: "16px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const productImage = {
  width: "150px",
  height: "150px",
  objectFit: "cover",
  borderRadius: "12px",
  marginBottom: "1rem",
};

const badgeStyle = {
  position: "absolute",
  top: "8px",
  left: "8px",
  background: "#f6ad55",
  color: "#fff",
  padding: "0.3rem 0.6rem",
  borderRadius: "8px",
  fontSize: "0.8rem",
  fontWeight: "bold",
};

const addButton = {
  marginTop: "0.5rem",
  padding: "0.5rem 1rem",
  background: "#3182ce",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const amazonButton = {
  marginTop: "0.5rem",
  padding: "0.4rem 0.8rem",
  background: "#ff9900",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  textDecoration: "none",
  display: "inline-block",
};

const cartSummary = {
  marginTop: "2rem",
  background: "#edf2f7",
  padding: "1rem",
  borderRadius: "12px",
};

const removeButton = {
  marginLeft: "0.5rem",
  padding: "0.2rem 0.5rem",
  background: "#e53e3e",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const checkoutButton = {
  marginTop: "0.5rem",
  padding: "0.5rem 1rem",
  background: "#38a169",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const returnButton = {
  marginTop: "2rem",
  padding: "0.5rem 1rem",
  background: "#2b6cb0",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Supplements;

