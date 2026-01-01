import React, { useState, useEffect } from "react";

const VideoUpload = () => {
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [message, setMessage] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  const categories = ["Global Wellness"];
  const categoryColors = {
    Yoga: "#a3e635",
    Meditation: "#60a5fa",
    Running: "#f87171",
    Nutrition: "#facc15",
  };

  // Fetch videos from server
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

  // -------------------------------
  // Filter videos based on category & search
  // -------------------------------
  useEffect(() => {
    let filtered = [...videos];

    if (selectedCategory !== "All") {
      filtered = filtered.filter((v) => {
        // Normalize category strings
        return (
          v.category &&
          v.category.trim().toLowerCase() === selectedCategory.trim().toLowerCase()
        );
      });
    }

    if (search.trim() !== "") {
      filtered = filtered.filter((v) =>
        v.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredVideos(filtered);
  }, [videos, selectedCategory, search]);

  // Add new video
  const handleAddVideo = async (e) => {
    e.preventDefault();
    if (!title || !url || !category) {
      setMessage("Title, URL & Category are required!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, url, category }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to add video");
      }

      const newVideo = await res.json();
      setVideos((prev) => [newVideo, ...prev]);

      // Reset form
      setTitle("");
      setDescription("");
      setUrl("");
      setCategory("");
      setPreviewUrl("");
      setMessage("Video added successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Error adding video: " + err.message);
    }
  };

  // Delete video
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this video?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/videos/${id}`, {
        method: "DELETE",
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

  // Handle URL preview
  const handleUrlChange = (e) => {
    setUrl(e.target.value);
    if (e.target.value.includes("youtube.com/embed/")) {
      setPreviewUrl(e.target.value);
    } else {
      setPreviewUrl("");
    }
  };

  const handleClear = () => {
    setTitle("");
    setDescription("");
    setUrl("");
    setCategory("");
    setPreviewUrl("");
    setMessage("");
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", color: "#22c55e" }}>🎬 Video Dashboard</h2>

      {message && (
        <p
          style={{
            textAlign: "center",
            color: message.includes("successfully") ? "green" : "red",
            fontWeight: 500,
          }}
        >
          {message}
        </p>
      )}

      {/* Add Video Form */}
      <div
        style={{
          maxWidth: "600px",
          margin: "20px auto",
          padding: "25px",
          borderRadius: "16px",
          background: "linear-gradient(145deg, #ffffff, #f0f0f0)",
          boxShadow:
            "8px 8px 20px rgba(0,0,0,0.05), -8px -8px 20px rgba(255,255,255,0.8)",
        }}
      >
        <h3 style={{ textAlign: "center", marginBottom: "15px" }}>➕ Add New Video</h3>
        <form
          onSubmit={handleAddVideo}
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <input
            type="text"
            placeholder="Video Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="YouTube Embed URL (https://www.youtube.com/embed/...)"
            value={url}
            onChange={handleUrlChange}
            style={inputStyle}
          />
          {previewUrl && (
            <div
              style={{
                position: "relative",
                paddingBottom: "56.25%",
                height: 0,
                borderRadius: "8px",
                overflow: "hidden",
                marginBottom: "10px",
              }}
            >
              <iframe
                src={previewUrl}
                title="Preview Video"
                frameBorder="0"
                allowFullScreen
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              />
            </div>
          )}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ ...inputStyle, color: categoryColors[category] || "#111" }}
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button type="submit" style={submitButtonStyle}>
              Add Video
            </button>
            <button type="button" style={clearButtonStyle} onClick={handleClear}>
              Clear
            </button>
          </div>
        </form>
      </div>

      {/* Search & Category Filter */}
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px 12px",
            width: "60%",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "10px",
          }}
        />
        <div style={{ marginTop: "10px" }}>
          <button
            onClick={() => setSelectedCategory("All")}
            style={filterButtonStyle(selectedCategory === "All")}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={filterButtonStyle(selectedCategory === cat)}
            >
              {cat}
            </button>
          ))}
        </div>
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
              }}
            >
              <h3 style={{ color: categoryColors[video.category] || "#16a34a" }}>
                {video.title}
              </h3>
              <p>{video.description}</p>
              <p>
                <strong>Category:</strong> {video.category}
              </p>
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
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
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
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center", fontStyle: "italic" }}>
          No videos available for this filter.
        </p>
      )}
    </div>
  );
};

// Styles
const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "14px",
  boxShadow: "inset 2px 2px 5px rgba(0,0,0,0.05)",
};

const submitButtonStyle = {
  flex: 1,
  padding: "10px 20px",
  background: "#22c55e",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: 600,
};

const clearButtonStyle = {
  flex: 1,
  padding: "10px 20px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: 600,
};

const filterButtonStyle = (active) => ({
  margin: "0 5px",
  padding: "8px 16px",
  borderRadius: "20px",
  border: "none",
  cursor: "pointer",
  backgroundColor: active ? "#22c55e" : "#e0f2f1",
  color: active ? "#fff" : "#111",
  fontWeight: "bold",
});

export default VideoUpload;
