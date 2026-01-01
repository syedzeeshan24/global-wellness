import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaHeart, FaStar, FaClock } from "react-icons/fa";
import { Pie } from "react-chartjs-2";
import "./RecipeDetail.css";

// AI nutrition tips
const aiTips = [
  "💡 Add chia seeds to increase protein intake!",
  "💡 Try avocado for healthy fats.",
  "💡 Pair with leafy greens for better digestion.",
  "💡 Drink water 30 mins before meal for optimal hydration."
];

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("ingredients");
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem("favorites")) || []);
  const [rating, setRating] = useState(4.5);
  const [timerStep, setTimerStep] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [stepComplete, setStepComplete] = useState([]);

  // Fetch recipe from backend
  useEffect(() => {
    fetch(`http://localhost:5000/api/nutrition/${id}`)
      .then(res => res.ok ? res.json() : Promise.reject("Failed to fetch recipe"))
      .then(data => { setRecipe(data); setLoading(false); })
      .catch(err => { setError(err); setLoading(false); });
  }, [id]);

  const toggleFavorite = () => {
    let updated = [...favorites];
    if (favorites.find(f => f._id === recipe._id)) updated = updated.filter(f => f._id !== recipe._id);
    else updated.push(recipe);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const startTimer = (minutes, stepIndex) => {
    setTimerStep({ time: minutes*60, step: stepIndex });
    const interval = setInterval(() => {
      setTimerStep(prev => {
        if (!prev) return null;
        if (prev.time <= 1) { clearInterval(interval); markStepComplete(stepIndex); return null; }
        return { ...prev, time: prev.time - 1 };
      });
    }, 1000);
  };

  const markStepComplete = (stepIndex) => {
    setStepComplete(prev => [...prev, stepIndex]);
  };

  const formatTime = seconds => `${Math.floor(seconds/60)}:${("0"+seconds%60).slice(-2)}`;

  if (loading) return <div className="loading">Loading recipe...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!recipe) return <div className="no-recipe">Recipe not found.</div>;

  const nutritionData = {
    labels: ["Protein", "Fat", "Carbs"],
    datasets: [{
      label: "Macros",
      data: [recipe.protein ?? 0, recipe.fat ?? 0, recipe.carbs ?? 0],
      backgroundColor: ["#10b981", "#f59e0b", "#3b82f6"],
      borderWidth: 1
    }]
  };

  return (
    <div className={`recipe-detail-container premium ${darkMode ? 'dark-mode' : ''}`}>
      {/* Dark/Light Mode Toggle */}
      <div className="mode-toggle">
        <button onClick={()=>setDarkMode(!darkMode)}>
          {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Back Link */}
      <Link to="/nutrition/recipes" className="back-link">← Back to Recipes</Link>

      {/* Header */}
      <div className="recipe-header">
        <h1>{recipe.name} <span className="premium-badge">Premium</span></h1>
        <div className="header-right">
          <div className="rating-display">
            {[1,2,3,4,5].map(i => <FaStar key={i} color={i<=rating?"#facc15":"#ccc"} />)}
            <span>{rating.toFixed(1)}</span>
          </div>
          <button className="favorite-btn" onClick={toggleFavorite}>
            <FaHeart color={favorites.find(f => f._id===recipe._id)?"red":"gray"} />
          </button>
        </div>
      </div>

      {/* Main Section */}
      <div className="recipe-main">
        <div className="image-section">
          <img src={recipe.image || "https://via.placeholder.com/600x400"} alt={recipe.name}/>
        </div>
        <div className="details-section">
          <p className="recipe-description">{recipe.description}</p>
          <div className="nutrition-cards">
            <div className="nutrition-card"><strong>Calories:</strong> {recipe.calories ?? "N/A"}</div>
            <div className="nutrition-card"><strong>Protein:</strong> {recipe.protein ?? "N/A"}g</div>
            <div className="nutrition-card"><strong>Fat:</strong> {recipe.fat ?? "N/A"}g</div>
            <div className="nutrition-card"><strong>Carbs:</strong> {recipe.carbs ?? "N/A"}g</div>
          </div>
          <div className="pie-chart-wrapper">
            <Pie data={nutritionData} width={250} height={250} />
          </div>
          <button className="meal-planner-btn">Add to Meal Planner</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {["ingredients","instructions","nutrition","ai-tips","video"].map(tab => (
          <button key={tab} className={activeTab===tab?"active":""} onClick={()=>setActiveTab(tab)}>
            {tab==="ai-tips"?"AI Tips":tab==="video"?"Video Walkthrough":tab.charAt(0).toUpperCase()+tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab==="ingredients" && (
          recipe.ingredients?.length ? 
            <ul className="ingredients-list">{recipe.ingredients.map((i,idx)=><li key={idx}>{i}</li>)}</ul> 
            : <p>No ingredients listed.</p>
        )}

        {activeTab==="instructions" && (
          recipe.instructions?.length ? 
            <ol>
              {recipe.instructions.map((step,idx)=>( 
                <li key={idx} className={stepComplete.includes(idx)?"completed-step":""}>
                  {step}
                  <button className="step-timer-btn" onClick={()=>startTimer(1, idx)}>
                    <FaClock /> 1 min timer
                  </button>
                  {timerStep && timerStep.step===idx && <span className="timer-display">{formatTime(timerStep.time)}</span>}
                </li>
              ))}
            </ol> 
            : <p>No instructions provided.</p>
        )}

        {activeTab==="nutrition" && (
          <div>
            <p><strong>Calories:</strong> {recipe.calories ?? "N/A"}</p>
            <p><strong>Protein:</strong> {recipe.protein ?? "N/A"}g</p>
            <p><strong>Fat:</strong> {recipe.fat ?? "N/A"}g</p>
            <p><strong>Carbs:</strong> {recipe.carbs ?? "N/A"}g</p>
          </div>
        )}

        {activeTab==="ai-tips" && (
          <div className="premium-tips">{aiTips.map((tip,idx)=><p key={idx}>{tip}</p>)}</div>
        )}

        {activeTab==="video" && (
          <div className="video-container">
            {recipe.video?.length ? (
              recipe.video.map((vid, idx) => (
                <iframe
                  key={idx}
                  width="100%"
                  height="400"
                  src={vid}
                  title={`${recipe.name} Video ${idx + 1}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ marginBottom: "20px" }}
                ></iframe>
              ))
            ) : (
              <p>No video available for this recipe.</p>
            )}
          </div>
        )}
      </div>

      {/* Related Recipes */}
      <div className="related-recipes">
        <h3>Related Recipes</h3>
        <div className="related-grid">
          {[1,2,3,4].map(i => (
            <Link key={i} to={`/nutrition/recipes/${i}`} className="related-card">
              <img src={`https://picsum.photos/200/150?random=${i}`} alt="Related"/>
              <h4>Recipe {i}</h4>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
