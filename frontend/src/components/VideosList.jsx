import React, { useState, useEffect } from "react";

const VideosList = () => {
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [message, setMessage] = useState("");

  const categories = ["All", "Yoga", "Meditation", "Running", "Nutrition"];

  // Fetch videos
  const fetchVideos = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/videos");
      if (!res.ok) throw new Error("Failed to fetch videos");
      const data = await res.json();
      setVideos(data);
      setFilteredVideos(data);
    } catch (err) {
      console.error(err);
      setMessage("Error fetching videos: " + err.message);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // Filter by category and search
  useEffect(() => {
    let filtered = [...videos];

    if (selectedCategory.toLowerCase() !== "all") {
      filtered = filtered.filter(
        v => v.category?.trim().toLowerCase() === selectedCategory.trim().toLowerCase()
      );
    }

    if (search.trim() !== "") {
      filtered = filtered.filter(v =>
        v.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredVideos(filtered);
  }, [videos, selectedCategory, search]);

  // Delete video
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this video?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/videos/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to delete video");
      }

      setMessage("Video deleted successfully!");
      fetchVideos();
    } catch (err) {
      console.error(err);
      setMessage("Error deleting video: " + err.message);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto", background: "linear-gradient(to bottom, #f0fdfa, #fef9f0)" }}>
      <h2 style={{ textAlign: "center", color: "#16a34a" }}>🎥 Wellness Videos</h2>

      {message && (
        <p style={{ color: message.includes("successfully") ? "green" : "red", textAlign: "center" }}>
          {message}
        </p>
      )}

      {/* Search */}
      <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px 12px", width: "60%", borderRadius: "8px", border: "1px solid #ccc" }}
        />
      </div>

      {/* Category Filter */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              margin: "0 5px",
              padding: "8px 16px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              backgroundColor: selectedCategory === cat ? "#16a34a" : "#d1fae5",
              color: selectedCategory === cat ? "#fff" : "#111",
              fontWeight: "bold",
              transition: "0.3s",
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
            gap: "20px",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          }}
        >
          {filteredVideos.map((video) => (
            <div
              key={video._id}
              style={{
                background: "#ffffff",
                padding: "15px",
                borderRadius: "12px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                transition: "transform 0.2s",
              }}
            >
              <h3 style={{ color: "#16a34a" }}>{video.title}</h3>
              {video.description && <p>{video.description}</p>}
              <p><strong>Category:</strong> {video.category}</p>
              <div
                style={{
                  position: "relative",
                  paddingBottom: "56.25%",
                  height: 0,
                  overflow: "hidden",
                  borderRadius: "8px",
                  marginBottom: "10px",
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
                    borderRadius: "8px",
                  }}
                />
              </div>
              <button
                onClick={() => handleDelete(video._id)}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#ef4444",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  transition: "0.2s",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center", fontStyle: "italic" }}>No videos available for this filter.</p>
      )}
    </div>
  );
};

export default VideosList;
