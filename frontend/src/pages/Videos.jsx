import React, { useState, useEffect } from "react";

const Videos = () => {
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("Newest");
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token"); // for admin auth

  const categories = ["All"];
  const categoryColors = {
    Yoga: "#22c55e",
    Meditation: "#3b82f6",
    Running: "#ef4444",
    Nutrition: "#facc15",
  };

  // Fetch all videos from backend
  const fetchVideos = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/videos", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch videos");
      const data = await res.json();
      setVideos(data);
      setFilteredVideos(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // Filter, search, and sort videos
  useEffect(() => {
    let filtered = [...videos];

    // Category filter (case-insensitive, trims extra spaces)
    if (selectedCategory.toLowerCase() !== "all") {
      filtered = filtered.filter(
        (v) =>
          v.category &&
          v.category.toString().trim().toLowerCase() ===
            selectedCategory.toLowerCase()
      );
    }

    // Search filter
    if (search.trim() !== "") {
      filtered = filtered.filter((v) =>
        v.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort
    switch (sortOrder) {
      case "Newest":
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "Oldest":
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "A-Z":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "Z-A":
        filtered.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }

    setFilteredVideos(filtered);
  }, [videos, selectedCategory, search, sortOrder]);

  // Delete video
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this video?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/videos/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to delete video");
      }

      setVideos((prev) => prev.filter((v) => v._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting video: " + err.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "3rem 2rem",
        background: "linear-gradient(to bottom right, #f0f9ff, #ecfdf5)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "2rem", color: "#111" }}>
        🎥 Wellness Video Library
      </h1>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      {/* Search & Sort */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "2rem",
        }}
      >
        <input
          type="text"
          placeholder="Search videos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px 14px",
            borderRadius: "12px",
            border: "1px solid #ccc",
            width: "250px",
          }}
        />
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{
            padding: "10px 14px",
            borderRadius: "12px",
            border: "1px solid #ccc",
            cursor: "pointer",
          }}
        >
          <option value="Newest">Newest</option>
          <option value="Oldest">Oldest</option>
          <option value="A-Z">Title A-Z</option>
          <option value="Z-A">Title Z-A</option>
        </select>
      </div>

      {/* Category Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "2rem",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              background:
                selectedCategory === cat
                  ? categoryColors[cat] || "#111"
                  : "#f3f4f6",
              color: selectedCategory === cat ? "#fff" : "#111",
              transition: "all 0.3s",
              boxShadow:
                selectedCategory === cat
                  ? "0 4px 12px rgba(0,0,0,0.2)"
                  : "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      {filteredVideos.length > 0 ? (
        <div
          style={{
            display: "grid",
            gap: "24px",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {filteredVideos.map((video) => (
            <div
              key={video._id}
              style={{
                background: "#fff",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "relative",
                  paddingBottom: "56.25%",
                  height: 0,
                  background: "#000",
                }}
              >
                <iframe
                  src={video.url}
                  title={video.title}
                  frameBorder="0"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>
              <div style={{ padding: "16px" }}>
                <h3 style={{ margin: "0 0 8px 0", fontSize: "18px" }}>
                  {video.title}
                </h3>
                {video.description && (
                  <p style={{ margin: "0 0 12px 0", fontSize: "14px", color: "#555" }}>
                    {video.description}
                  </p>
                )}
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: "12px",
                    background: categoryColors[video.category] || "#ccc",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: "12px",
                  }}
                >
                  {video.category}
                </span>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(video._id)}
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    padding: "6px 10px",
                    border: "none",
                    borderRadius: "6px",
                    background: "#ef4444",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center", marginTop: "40px", fontSize: "16px", color: "#555" }}>
          No videos available for this filter.
        </p>
      )}
    </div>
  );
};

export default Videos;
