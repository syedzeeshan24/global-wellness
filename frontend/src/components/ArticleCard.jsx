import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ArticleCard = ({ article }) => {
  const [showVideo, setShowVideo] = useState(false);
  const navigate = useNavigate();

  const handleWatchVideo = () => setShowVideo(true);
  const handleBackToDashboard = () => navigate("/dashboard");
  const handleBackToHome = () => navigate("/home");

  return (
    <div
      className="article-card"
      style={{
        backgroundColor: "#fff",
        padding: "20px",
        marginBottom: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <h3>{article.title}</h3>
      <p>{article.content.substring(0, 120)}...</p>

      {!showVideo && (
        <div style={{ marginTop: "1rem" }}>
          {/* Read More Link */}
          <Link
            to={`/articles/${article._id}`}
            className="btn btn-primary"
            style={{
              display: "inline-block",
              marginRight: "10px",
              padding: "8px 12px",
              backgroundColor: "#22c55e",
              color: "#fff",
              borderRadius: "6px",
              textDecoration: "none",
            }}
          >
            Read More
          </Link>

          {/* Watch Video Button */}
          {article.videoUrl && (
            <button
              onClick={handleWatchVideo}
              style={{
                padding: "8px 12px",
                backgroundColor: "#ff4d4d",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Watch Video
            </button>
          )}
        </div>
      )}

      {/* Video Embed */}
      {showVideo && article.videoUrl && (
        <div style={{ marginTop: "1rem" }}>
          <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
            <iframe
              src={article.videoUrl.replace("watch?v=", "embed/")}
              title={article.title}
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

          <div style={{ marginTop: "1rem" }}>
            <button
              onClick={handleBackToDashboard}
              style={{
                marginRight: "10px",
                padding: "8px 12px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#6b7280",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Back to Dashboard
            </button>

            <button
              onClick={handleBackToHome}
              style={{
                padding: "8px 12px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#22c55e",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticleCard;
