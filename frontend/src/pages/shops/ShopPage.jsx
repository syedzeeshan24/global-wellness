import React, { useEffect, useState, useRef } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import "./ShopPage.css";

// Example images
import vitaminCImg from "../../assets/images/Vitamen.jpg";
import proteinPowderImg from "../../assets/images/Protein.jpg";
import yogaMatImg from "../../assets/images/Yoga.jpg";
import dumbbellsImg from "../../assets/images/dumbbells.jpg";
import healthyGuideImg from "../../assets/images/healthy.jpg";
import mindfulnessJournalImg from "../../assets/images/mindful.jpg";
import amazonGiftCardImg from "../../assets/images/card.jpg";
import walmartGiftCardImg from "../../assets/images/gift.jpg";

const categoryImages = {
  "Vitamin C": vitaminCImg,
  "Protein Powder": proteinPowderImg,
  "Yoga Mat": yogaMatImg,
  "Dumbbells": dumbbellsImg,
  "Healthy Eating Guide": healthyGuideImg,
  "Mindfulness Journal": mindfulnessJournalImg,
  "Amazon Gift Card": amazonGiftCardImg,
  "Walmart Gift Card": walmartGiftCardImg
};

const getProductImage = (name) => categoryImages[name] || "https://via.placeholder.com/150";

const ShopPage = ({ category }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [openBuyItem, setOpenBuyItem] = useState(null);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });
  const cardRefs = useRef({});

  useEffect(() => {
    const fetchItems = async () => {
      try {
        // ✅ Ensure category is lowercase for backend
        const categoryParam = category.toLowerCase();

        const res = await fetch(`/api/shop?category=${categoryParam}`);
        if (!res.ok) throw new Error("Failed to fetch shop items");

        const data = await res.json();
        setItems(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchItems();
  }, [category]);

  const openDropdown = (item) => {
    const card = cardRefs.current[item._id];
    if (card) {
      const rect = card.getBoundingClientRect();
      setDropdownPos({ top: rect.bottom + window.scrollY + 5, left: rect.left + window.scrollX });
      setOpenBuyItem(openBuyItem && openBuyItem._id === item._id ? null : item);
    }
  };

  useEffect(() => {
    const handleClickOutside = () => {
      if (openBuyItem) setOpenBuyItem(null);
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [openBuyItem]);

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const reordered = Array.from(filteredItems);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);
    setItems(reordered);
  };

  if (loading) return <p className="loading">Loading shop items...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  if (!items.length) return <p className="empty">No items found in this category.</p>;

  return (
    <div className="shop-container">
      <h1>🛒 Shop: {category}</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="shop">
          {(provided) => (
            <div className="grid" {...provided.droppableProps} ref={provided.innerRef}>
              {filteredItems.map((item, index) => (
                <Draggable key={item._id} draggableId={item._id} index={index}>
                  {(provided) => (
                    <div
                      className="card"
                      ref={(el) => {
                        provided.innerRef(el);
                        cardRefs.current[item._id] = el;
                      }}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <img className="product-image" src={getProductImage(item.name)} alt={item.name} />
                      <div className="card-left">
                        <h2>{item.name}</h2>
                        {item.price && <span className="price">{item.price}</span>}
                        {item.description && <p>{item.description}</p>}
                      </div>
                      <div className="card-actions">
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
      </DragDropContext>

      {/* Floating Buy Dropdown */}
      {openBuyItem && (
        <div
          className="buy-dropdown"
          style={{ top: dropdownPos.top, left: dropdownPos.left }}
          onClick={(e) => e.stopPropagation()}
        >
          {openBuyItem.buyLinks?.amazon && (
            <a href={openBuyItem.buyLinks.amazon} target="_blank" rel="noopener noreferrer">🅰️ Amazon</a>
          )}
          {openBuyItem.buyLinks?.walmart && (
            <a href={openBuyItem.buyLinks.walmart} target="_blank" rel="noopener noreferrer">🛒 Walmart</a>
          )}
          {openBuyItem.buyLinks?.instacart && (
            <a href={openBuyItem.buyLinks.instacart} target="_blank" rel="noopener noreferrer">🥬 Instacart</a>
          )}
          {openBuyItem.buyLinks?.costco && (
            <a href={openBuyItem.buyLinks.costco} target="_blank" rel="noopener noreferrer">🏬 Costco</a>
          )}
          {openBuyItem.buyLinks?.target && (
            <a href={openBuyItem.buyLinks.target} target="_blank" rel="noopener noreferrer">🎯 Target</a>
          )}
        </div>
      )}
    </div>
  );
};

export default ShopPage;
