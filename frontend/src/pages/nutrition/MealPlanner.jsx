// src/pages/nutrition/MealPlanner.jsx
import React, { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const sampleNutrition = { calories: 300, protein: "20g", carbs: "40g", fat: "10g" };
const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const colors = ["#4facfe", "#00f2fe", "#43e97b", "#fbd72b", "#a18cd1", "#fbc2eb"];

const MealPlanner = () => {
  const [mealPlans, setMealPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [openPlan, setOpenPlan] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });
  const [calendar, setCalendar] = useState(() => {
    const stored = localStorage.getItem("calendar");
    return stored
      ? JSON.parse(stored)
      : daysOfWeek.reduce((acc, day) => ({ ...acc, [day]: [] }), {});
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/nutrition/meal-planner")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch meal plans");
        return res.json();
      })
      .then((data) => setMealPlans(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => localStorage.setItem("favorites", JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem("calendar", JSON.stringify(calendar)), [calendar]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading meal plans...</p>;
  if (error) return <p style={{ textAlign: "center" }}>Error: {error}</p>;
  if (!mealPlans.length) return <p style={{ textAlign: "center" }}>No meal plans found.</p>;

  const filteredPlans = mealPlans
    .filter((plan) => (filter === "All" ? true : plan.description.toLowerCase().includes(filter.toLowerCase())))
    .filter(
      (plan) =>
        plan.name.toLowerCase().includes(search.toLowerCase()) ||
        plan.meals.some((meal) => meal.name.toLowerCase().includes(search.toLowerCase()))
    );

  const groceryList = [
    ...new Set(
      Object.values(calendar)
        .flat()
        .map((meal) => meal.name)
    ),
  ];

  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    const meal = JSON.parse(draggableId);

    if (source.droppableId.startsWith("meal-")) return; // Ignore pool drag

    // Move meal in calendar
    const srcList = Array.from(calendar[source.droppableId]);
    const [removed] = srcList.splice(source.index, 1);
    const destList = Array.from(calendar[destination.droppableId]);
    destList.splice(destination.index, 0, removed);

    setCalendar({
      ...calendar,
      [source.droppableId]: srcList,
      [destination.droppableId]: destList,
    });
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", background: "#e0f7fa" }}>
      <h1 style={{ textAlign: "center", color: "#006064", marginBottom: "1rem" }}>🌏 Global Meal Planner</h1>

      {/* Search & Filter */}
      <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Search meal plans or meals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "0.5rem", borderRadius: "5px", border: "1px solid #00796b", width: "250px" }}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "0.5rem", borderRadius: "5px", border: "1px solid #00796b" }}
        >
          <option>All</option>
          <option>Italian</option>
          <option>USA</option>
          <option>Mexico</option>
          <option>Vegetarian</option>
          <option>Fitness</option>
          <option>French</option>
          <option>Japanese</option>
        </select>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        {/* Meal Plans */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {filteredPlans.map((plan, i) => (
            <div
              key={plan._id}
              style={{
                background: `linear-gradient(145deg, ${colors[i % colors.length]}90, #ffffff)`,
                borderRadius: "12px",
                padding: "1rem",
                boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                transition: "transform 0.2s",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2
                  style={{ color: "#004d40", cursor: "pointer" }}
                  onClick={() => setOpenPlan(openPlan === plan._id ? null : plan._id)}
                >
                  {plan.name} {openPlan === plan._id ? "▲" : "▼"}
                </h2>
                <button
                  onClick={() =>
                    setFavorites(
                      favorites.includes(plan._id)
                        ? favorites.filter((id) => id !== plan._id)
                        : [...favorites, plan._id]
                    )
                  }
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "1.4rem",
                    cursor: "pointer",
                    color: favorites.includes(plan._id) ? "#004d40" : "#ccc",
                  }}
                >
                  {favorites.includes(plan._id) ? "★" : "☆"}
                </button>
              </div>
              <p style={{ fontStyle: "italic", color: "#004d40" }}>{plan.description}</p>

              {openPlan === plan._id && plan.meals?.length > 0 && (
                <Droppable droppableId={`meal-${plan._id}`}>
                  {(provided) => (
                    <ul
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      style={{ marginTop: "0.5rem", paddingLeft: "1rem", minHeight: "50px" }}
                    >
                      {plan.meals.map((meal, idx) => (
                        <Draggable key={JSON.stringify(meal)} draggableId={JSON.stringify(meal)} index={idx}>
                          {(provided) => (
                            <li
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                marginBottom: "0.5rem",
                                padding: "0.5rem",
                                background: "#ffffffcc",
                                borderRadius: "8px",
                                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                                ...provided.draggableProps.style,
                              }}
                            >
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div>
                                  <strong>{meal.name}</strong>
                                  <div style={{ fontSize: "0.85rem" }}>
                                    Servings: {meal.servings} | Calories: {sampleNutrition.calories} | Protein: {sampleNutrition.protein}
                                  </div>
                                </div>
                                <img
                                  src={meal.image || "/assets/images/default.jpg"}
                                  alt={meal.name}
                                  style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover" }}
                                />
                              </div>
                            </li>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </ul>
                  )}
                </Droppable>
              )}
            </div>
          ))}
        </div>

        {/* Weekly Calendar */}
        <div style={{ marginTop: "2rem", padding: "1rem", background: "#ffffff", borderRadius: "12px", boxShadow: "0 6px 18px rgba(0,0,0,0.1)" }}>
          <h2 style={{ color: "#004d40", marginBottom: "1rem" }}>📅 Weekly Calendar</h2>
          <div style={{ display: "flex", gap: "1rem", overflowX: "auto" }}>
            {daysOfWeek.map((day) => (
              <Droppable key={day} droppableId={day}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      minWidth: "150px",
                      background: "#b2dfdb",
                      borderRadius: "8px",
                      padding: "0.5rem",
                      minHeight: "100px",
                    }}
                  >
                    <h3 style={{ textAlign: "center" }}>{day}</h3>
                    <ul style={{ listStyle: "none", paddingLeft: "0" }}>
                      {calendar[day].map((meal, idx) => (
                        <Draggable key={`${day}-${meal.name}-${idx}`} draggableId={`${day}-${meal.name}-${idx}`} index={idx}>
                          {(provided) => (
                            <li
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                padding: "0.5rem",
                                marginBottom: "0.3rem",
                                background: "#ffffffaa",
                                borderRadius: "5px",
                                ...provided.draggableProps.style,
                              }}
                            >
                              {meal.name}
                              <button
                                onClick={() => {
                                  const newList = [...calendar[day]];
                                  newList.splice(idx, 1);
                                  setCalendar({ ...calendar, [day]: newList });
                                }}
                                style={{ marginLeft: "0.3rem", color: "#004d40", border: "none", background: "none", cursor: "pointer" }}
                              >
                                ✖
                              </button>
                            </li>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </ul>
                  </div>
                )}
              </Droppable>
            ))}
          </div>
        </div>

        {/* Grocery List */}
        <div style={{ marginTop: "2rem", padding: "1rem", background: "#ffffff", borderRadius: "12px", boxShadow: "0 6px 18px rgba(0,0,0,0.1)" }}>
          <h2 style={{ color: "#004d40", marginBottom: "0.5rem" }}>🛒 Grocery List</h2>
          <ul>
            {groceryList.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </DragDropContext>
    </div>
  );
};

export default MealPlanner;
