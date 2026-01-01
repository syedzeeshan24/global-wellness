import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/articles/${id}`)
      .then(res => res.json())
      .then(data => setArticle(data))
      .catch(() => setArticle(null));
  }, [id]);

  if (!article) return <p style={{ padding: "2rem" }}>Loading article...</p>;

  const handleStart = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    fetch(`http://localhost:5000/api/articles/${id}/read`, { method: "POST" });
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
      <h1>{article.title}</h1>
      <p style={{ color: "#777", marginBottom: "1rem" }}>By {article.author || "Admin"}</p>
      <p style={{ lineHeight: "1.8", marginBottom: "2rem" }}>{article.content}</p>

      {article.videoUrl && (
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, marginBottom: "2rem" }}>
          <iframe
            src={article.videoUrl.replace("watch?v=", "embed/")}
            title={article.title}
            frameBorder="0"
            allowFullScreen
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          />
        </div>
      )}

      <div>
        <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ marginRight: "10px" }}>Back</button>
        <button onClick={handleStart} className="btn btn-success">Start</button>
      </div>
    </div>
  );
};

export default ArticleDetail;
