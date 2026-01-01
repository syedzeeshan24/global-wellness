import React, { useEffect, useState } from "react";

const AdminVideos = () => {
  const [videos, setVideos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const categories = ["Yoga", "Meditation", "Running", "Nutrition"];

  // Fetch all videos
  const fetchVideos = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/videos");
      const data = await res.json();
      setVideos(data);
    } catch (err) {
      setError("Failed to fetch videos");
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // Add a new video
  const addVideo = async () => {
    setError("");
    setSuccess("");

    if (!title || !url || !category) {
      return setError("Title, URL & Category are required");
    }

    try {
      const res = await fetch("http://localhost:5000/api/videos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description, url, category }),
      });

      if (!res.ok) {
        const err = await res.json();
        return setError(err.error || "Failed to add video");
      }

      setTitle("");
      setDescription("");
      setUrl("");
      setCategory("");
      setSuccess("Video added successfully");
      fetchVideos();
    } catch (err) {
      setError("Server error");
    }
  };

  // Delete a video
  const deleteVideo = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/videos/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const err = await res.json();
        return setError(err.error || "Failed to delete video");
      }

      fetchVideos();
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Manage Videos</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {/* Add Video Form */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", marginBottom: "2rem" }}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input placeholder="Video URL" value={url} onChange={(e) => setUrl(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button onClick={addVideo}>Add Video</button>
      </div>

      {/* Existing Videos List */}
      <h2>Existing Videos</h2>
      <ul>
        {videos.map((v) => (
          <li key={v._id} style={{ marginBottom: "0.5rem" }}>
            <strong>{v.title}</strong> ({v.category}) - {v.url}
            <button
              onClick={() => deleteVideo(v._id)}
              style={{
                marginLeft: "10px",
                padding: "3px 8px",
                cursor: "pointer",
                backgroundColor: "#f44336",
                color: "#fff",
                border: "none",
                borderRadius: "3px",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminVideos;
