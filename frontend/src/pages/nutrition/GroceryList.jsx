// src/pages/nutrition/GroceryList.jsx 
import React, { useEffect, useState, useRef } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import "./GroceryList.css";

// Import your local images
import applesImg from "../../assets/images/apples.jpg";
import papayaImg from "../../assets/images/papaya.jpg";
import milkImg from "../../assets/images/milk.jpg";
import pineapplesImg from "../../assets/images/pineapples.jpg";
import grapesImg from "../../assets/images/grapes.jpg";
import avocadosImg from "../../assets/images/avocados.jpg";
import bananasImg from "../../assets/images/bananas.jpg";
import berriesImg from "../../assets/images/berries.jpg";
import orangesImg from "../../assets/images/oranges.jpg";
import broccoliImg from "../../assets/images/broccoli.jpg";
import spinachImg from "../../assets/images/spinach.jpg";
import bellPeppersImg from "../../assets/images/bell_peppers.jpg";
import carrotsImg from "../../assets/images/carrots.jpg";
import sweetPotatoesImg from "../../assets/images/sweet_potatoes.jpg";
import frozenVeggiesImg from "../../assets/images/frozen_vegetables.jpg";
import chickenImg from "../../assets/images/chicken_breast.jpg";
import salmonImg from "../../assets/images/salmon.jpg";
import tunaImg from "../../assets/images/tuna.jpg";
import eggsImg from "../../assets/images/eggs.jpg";
import tofuImg from "../../assets/images/tofu.jpg";
import greekYogurtImg from "../../assets/images/greek_yogurt.jpg";
import brownRiceImg from "../../assets/images/brown_rice.jpg";
import quinoaImg from "../../assets/images/quinoa.jpg";
import wholeGrainBreadImg from "../../assets/images/whole_grain_bread.jpg";
import oliveOilImg from "../../assets/images/olive_oil.jpg";
import almondsImg from "../../assets/images/almonds.jpg";
import chiaSeedsImg from "../../assets/images/chia_seeds.jpg";
import cannedTomatoesImg from "../../assets/images/canned_tomatoes.jpg";
import lowSodiumBrothImg from "../../assets/images/low_sodium_broth.jpg";
import salsaImg from "../../assets/images/salsa.jpg";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const GroceryList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [filterCategory, setFilterCategory] = useState("All");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [weeklyPlan, setWeeklyPlan] = useState(JSON.parse(localStorage.getItem("weeklyPlan")) || {});
  const [openBuyItem, setOpenBuyItem] = useState(null);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });
  const cardRefs = useRef({});

  const categories = {
    Fruits: ["Apples","Grapes","Pineapples", "Papaya", "Avocados", "Bananas", "Berries (mixed)", "Oranges"],
    Vegetables: ["Broccoli", "Spinach", "Bell Peppers", "Carrots", "Sweet Potatoes", "Frozen Mixed Vegetables"],
    Protein: ["Chicken Breast", "Salmon", "Tuna (canned)", "Eggs", "Tofu", "Greek Yogurt"],
    Grains: ["Brown Rice", "Quinoa", "Whole Grain Bread"],
    Others: ["Olive Oil", "Almonds", "Milk", "Chia Seeds", "Canned Tomatoes", "Low‑sodium Broth", "Salsa (low sodium)"]
  };

  const productImages = {
    Apples: applesImg,
    Grapes: grapesImg,
    Papaya: papayaImg,
    Pineapples: pineapplesImg,
    Avocados: avocadosImg,
    Bananas: bananasImg,
    Milk: milkImg,
    "Berries (mixed)": berriesImg,
    Oranges: orangesImg,
    Broccoli: broccoliImg,
    Spinach: spinachImg,
    "Bell Peppers": bellPeppersImg,
    Carrots: carrotsImg,
    "Sweet Potatoes": sweetPotatoesImg,
    "Frozen Mixed Vegetables": frozenVeggiesImg,
    "Chicken Breast": chickenImg,
    Salmon: salmonImg,
    "Tuna (canned)": tunaImg,
    Eggs: eggsImg,
    Tofu: tofuImg,
    "Greek Yogurt": greekYogurtImg,
    "Brown Rice": brownRiceImg,
    Quinoa: quinoaImg,
    "Whole Grain Bread": wholeGrainBreadImg,
    "Olive Oil": oliveOilImg,
    Almonds: almondsImg,
    "Chia Seeds": chiaSeedsImg,
    "Canned Tomatoes": cannedTomatoesImg,
    "Low‑sodium Broth": lowSodiumBrothImg,
    "Salsa (low sodium)": salsaImg
  };

  const getProductImage = (name) => productImages[name] || "https://via.placeholder.com/150";

  useEffect(() => {
    fetch("http://localhost:5000/api/nutrition/grocery-list")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch grocery items");
        return res.json();
      })
      .then(data => {
        const storedPurchased = JSON.parse(localStorage.getItem("purchased")) || {};
        const enhanced = data.map(item => ({
          ...item,
          purchased: storedPurchased[item._id] || false,
          category: Object.keys(categories).find(cat => categories[cat].includes(item.name)) || "Others"
        }));
        setItems(enhanced);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const savePurchased = (items) => {
    const purchasedMap = {};
    items.forEach(item => purchasedMap[item._id] = item.purchased);
    localStorage.setItem("purchased", JSON.stringify(purchasedMap));
  };

  const togglePurchased = (id) => {
    const updated = items.map(item =>
      item._id === id ? { ...item, purchased: !item.purchased } : item
    );
    setItems(updated);
    savePurchased(updated);
  };

  const updateQuantity = (id, quantity) => {
    const updated = items.map(item => item._id === id ? { ...item, quantity } : item);
    setItems(updated);
  };

  const markAllPurchased = () => {
    const updated = items.map(item => ({ ...item, purchased: true }));
    setItems(updated);
    savePurchased(updated);
  };

  const clearPurchased = () => {
    const updated = items.map(item => ({ ...item, purchased: false }));
    setItems(updated);
    savePurchased(updated);
  };

  const filteredItems = items
    .filter(item => filterCategory === "All" || item.category === filterCategory)
    .filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "quantity") return a.quantity.localeCompare(b.quantity);
      return 0;
    });

  const onDragEnd = (result) => {
    if (!result.destination) return;
    if (result.destination.droppableId.startsWith("day-")) {
      const day = result.destination.droppableId.split("-")[1];
      const item = filteredItems[result.source.index];
      const updatedPlan = { ...weeklyPlan };
      updatedPlan[day] = updatedPlan[day] || [];
      updatedPlan[day].push(item);
      setWeeklyPlan(updatedPlan);
      localStorage.setItem("weeklyPlan", JSON.stringify(updatedPlan));
      return;
    }

    const reordered = Array.from(filteredItems);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);
    setItems(reordered);
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const purchasedCount = items.filter(item => item.purchased).length;
  const progressPercent = items.length ? Math.round((purchasedCount / items.length) * 100) : 0;

  // Open Buy Dropdown
  const openDropdown = (item) => {
    const card = cardRefs.current[item._id];
    if (card) {
      const rect = card.getBoundingClientRect();
      setDropdownPos({ top: rect.bottom + window.scrollY + 5, left: rect.left + window.scrollX });
      setOpenBuyItem(openBuyItem && openBuyItem._id === item._id ? null : item);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (openBuyItem) setOpenBuyItem(null);
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [openBuyItem]);

  if (loading) return <p className="loading">Loading grocery items...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  if (!items.length) return <p className="empty">No grocery items found.</p>;

  return (
    <div className={`grocery-container ${theme}`}>
      <h1>🍏 Premium Grocery List with Images</h1>

      <div className="theme-toggle">
        <button onClick={toggleTheme}>{theme === "light" ? "Dark Mode" : "Light Mode"}</button>
      </div>

      <div className="controls">
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="quantity">Sort by Quantity</option>
        </select>
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {Object.keys(categories).map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div className="bulk-actions">
        <button onClick={markAllPurchased}>Mark All Purchased</button>
        <button onClick={clearPurchased}>Clear Purchased</button>
      </div>

      <div className="progress-bar">
        <div className="progress" style={{ width: `${progressPercent}%` }}></div>
        <span>{progressPercent}% purchased</span>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="grocery">
          {(provided) => (
            <div className="grid" {...provided.droppableProps} ref={provided.innerRef}>
              {filteredItems.map((item, index) => (
                <Draggable key={item._id} draggableId={item._id} index={index}>
                  {(provided) => (
                    <div
                      className={`card ${item.purchased ? "purchased" : ""}`}
                      ref={(el) => {
                        provided.innerRef(el);
                        cardRefs.current[item._id] = el;
                      }}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <img className="product-image" src={getProductImage(item.name)} alt={item.name} />
                      <div className="card-left">
                        <span className={`badge ${item.category.toLowerCase()}`}>{item.category}</span>
                        <h2>{item.name}</h2>
                        <input
                          type="text"
                          value={item.quantity || ""}
                          onChange={(e) => updateQuantity(item._id, e.target.value)}
                        />
                      </div>
                      <div className="card-actions">
                        <button
                          onClick={(e) => { e.stopPropagation(); togglePurchased(item._id); }}
                          className={item.purchased ? "undo" : "purchase"}
                        >
                          {item.purchased ? "Undo" : "Purchased"}
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); openDropdown(item); }}
                          className="buy-now"
                        >
                          Buy Now ▾
                        </button>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>

        <h2>📅 Weekly Meal Planner</h2>
        <div className="weekly-plan">
          {DAYS.map(day => (
            <Droppable key={day} droppableId={`day-${day}`}>
              {(provided) => (
                <div className="day-column" ref={provided.innerRef} {...provided.droppableProps}>
                  <h3>{day}</h3>
                  {weeklyPlan[day]?.map((item, idx) => (
                    <Draggable key={item._id + day} draggableId={item._id + day} index={idx}>
                      {(provided) => (
                        <div
                          className="plan-item"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          {item.name}
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      {/* Floating Buy Dropdown */}
      {openBuyItem && (
        <div
          className="buy-dropdown"
          style={{
            top: dropdownPos.top,
            left: dropdownPos.left
          }}
          onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
        >
          <a href={`https://www.amazon.com/s?k=${encodeURIComponent(openBuyItem.name)}`} target="_blank" rel="noopener noreferrer">🅰️ Amazon</a>
          <a href={`https://www.walmart.com/search?q=${encodeURIComponent(openBuyItem.name)}`} target="_blank" rel="noopener noreferrer">🛒 Walmart</a>
          <a href={`https://www.instacart.com/store/s?k=${encodeURIComponent(openBuyItem.name)}`} target="_blank" rel="noopener noreferrer">🥬 Instacart</a>
          <a href={`https://www.costco.com/CatalogSearch?keyword=${encodeURIComponent(openBuyItem.name)}`} target="_blank" rel="noopener noreferrer">🏬 Costco</a>
          <a href={`https://www.target.com/s?searchTerm=${encodeURIComponent(openBuyItem.name)}`} target="_blank" rel="noopener noreferrer">🎯 Target</a>
          <a href={`https://www.aldi.us/en/search/?query=${encodeURIComponent(openBuyItem.name)}`} target="_blank" rel="noopener noreferrer"> 🥗 ALDI</a>
          <a href={`https://www.dollartree.com/search/${encodeURIComponent(openBuyItem.name).replace(/%20/g,'+')}`} target="_blank" rel="noopener noreferrer">💲 Dollar Tree</a>
          <a href={`https://www.tesco.com/groceries/en-GB/search?query=${encodeURIComponent(openBuyItem.name)}`} target="_blank" rel="noopener noreferrer">🏪 Tesco</a>
        </div>
    
      )}
    </div>
  );
};

export default GroceryList;
