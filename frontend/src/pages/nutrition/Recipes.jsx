import React, { useEffect, useState } from "react";
import "./Recipes.css"; // Custom CSS
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";  // <-- Import Link

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [dietFilter, setDietFilter] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  const [sortBy, setSortBy] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 6;

  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  useEffect(() => {
    fetch("http://localhost:5000/api/nutrition")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch recipes");
        return res.json();
      })
      .then(data => {
        setRecipes(data);
        setFilteredRecipes(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let filtered = [...recipes];
    if (search) filtered = filtered.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));
    if (dietFilter) filtered = filtered.filter(r => r.diet.includes(dietFilter));
    if (regionFilter) filtered = filtered.filter(r => r.region.toLowerCase() === regionFilter.toLowerCase());
    if (sortBy === "calories") filtered.sort((a,b) => a.calories - b.calories);
    if (sortBy === "protein") filtered.sort((a,b) => b.protein - a.protein);
    setFilteredRecipes(filtered);
    setCurrentPage(1);
  }, [search, dietFilter, regionFilter, sortBy, recipes]);

  const indexOfLast = currentPage * recipesPerPage;
  const indexOfFirst = indexOfLast - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  const toggleFavorite = (recipe, e) => {
    e.preventDefault(); // Prevent navigation when clicking favorite button
    let updated = [...favorites];
    if (favorites.find(f => f._id === recipe._id)) updated = updated.filter(f => f._id !== recipe._id);
    else updated.push(recipe);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (loading) return <div className="loading">Loading recipes...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!filteredRecipes.length) return <div className="no-recipes">No recipes found.</div>;

  return (
    <div className="recipes-container">
      <h1 className="title">🌱 Healthy Recipes</h1>

      {/* Filters */}
      <div className="filters">
        <input placeholder="Search recipe..." value={search} onChange={e => setSearch(e.target.value)} />
        <select value={dietFilter} onChange={e => setDietFilter(e.target.value)}>
          <option value="">All Diets</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Vegan">Vegan</option>
          <option value="Non-Vegetarian">Non-Vegetarian</option>
          <option value="Gluten-Free">Gluten-Free</option>
        </select>
        <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)}>
          <option value="">All Regions</option>
<option value="Italy">Italy</option>
<option value="USA">USA</option>
<option value="Canada">Canada</option>
<option value="Mexico">Mexico</option>
<option value="Pakistan">Pakistan</option>
<option value="India">India</option>
<option value="Bangladesh">Bangladesh</option>
<option value="Nepal">Nepal</option>
<option value="Bhutan">Bhutan</option>
<option value="Sri Lanka">Sri Lanka</option>
<option value="China">China</option>
<option value="France">France</option>
<option value="UAE">UAE</option>
<option value="Qatar">Qatar</option>
<option value="Saudi Arabia">Saudi Arabia</option>
<option value="Kuwait">Kuwait</option>
<option value="Oman">Oman</option>
<option value="Malaysia">Malaysia</option>
<option value="Turkey">Turkey</option>
<option value="Romania">Romania</option>
<option value="Germany">Germany</option>
<option value="Russia">Russia</option>
<option value="North Korea">North Korea</option>
<option value="South Korea">South Korea</option>
<option value="Japan">Japan</option>
<option value="Albania">Albania</option>
<option value="Moldova">Moldova</option>
<option value="Indonesia">Indonesia</option>
<option value="Thailand">Thailand</option>
<option value="Cambodia">Cambodia</option>
<option value="Brazil">Brazil</option>
<option value="Kazakhstan">Kazakhstan</option>
<option value="Tajikistan">Tajikistan</option>
<option value="Turkmenistan">Turkmenistan</option>
<option value="Kyrgyzstan">Kyrgyzstan</option>
<option value="Uzbekistan">Uzbekistan</option>
<option value="Luxembourg">Luxembourg</option>
<option value="Vietnam">Vietnam</option>
<option value="Costa Rica">Costa Rica</option>
<option value="Cuba">Cuba</option>
<option value="Philippines">Philippines</option>
<option value="Singapore">Singapore</option>
<option value="Iran">Iran</option>
<option value="Ireland">Ireland</option>
<option value="Finland">Finland</option>
<option value="South Africa">South Africa</option>
<option value="Libya">Libya</option>
<option value="Lebanon">Lebanon</option>
<option value="Chile">Chile</option>
<option value="Argentina">Argentina</option>
<option value="Portugal">Portugal</option>
<option value="Spain">Spain</option>
<option value="Hungary">Hungary</option>
<option value="Poland">Poland</option>
<option value="Egypt">Egypt</option>
<option value="Australia">Australia</option>
<option value="New Zealand">New Zealand</option>
<option value="Cyprus">Cyprus</option>
<option value="Greece">Greece</option>
<option value="Venezuela">Venezuela</option>
<option value="Colombia">Colombia</option>
<option value="North Sudan">North Sudan</option>
<option value="South Sudan">South Sudan</option>
<option value="Syria">Syria</option>
<option value="Iraq">Iraq</option>
<option value="Morocco">Morocco</option>

        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
          <option value="calories">Calories (Low → High)</option>
          <option value="protein">Protein (High → Low)</option>
        </select>
      </div>

      {/* Recipe Cards */}
      <div className="cards-grid">
        {currentRecipes.map(recipe => (
          <Link 
            to={`/nutrition/recipes/${recipe._id}`} 
            key={recipe._id} 
            className="card" 
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="card-image">
              <img src={recipe.image || "https://via.placeholder.com/400x200"} alt={recipe.name} />
              {recipe.protein >= 20 && <span className="badge"><FaStar /> High Protein</span>}
            </div>
            <div className="card-content">
              <h2>{recipe.name}</h2>
              <p>{recipe.description}</p>
              <p>Calories: {recipe.calories || "N/A"} | Protein: {recipe.protein || "N/A"}g</p>
              <p>Diet: {recipe.diet.join(", ") || "N/A"} | Region: {recipe.region || "N/A"}</p>
              <button 
                className="favorite-btn" 
                onClick={(e) => toggleFavorite(recipe, e)} // Pass event to prevent navigation
              >
                {favorites.find(f => f._id === recipe._id) ? <FaHeart /> : <FaRegHeart />}
              </button>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          {[...Array(totalPages)].map((_, i) => (
            <button key={i} onClick={() => setCurrentPage(i + 1)} className={currentPage === i+1 ? "active" : ""}>{i+1}</button>
          ))}
        </div>
      )}

      {/* Removed modal since we're using separate page for details */}
    </div>
  );
};

export default Recipes;
