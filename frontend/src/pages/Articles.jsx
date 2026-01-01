import React, { useEffect, useState } from "react";
import ArticleCard from "../components/ArticleCard";

// Premium Lock Component
const PremiumLock = ({ onUpgrade }) => (
  <div style={styles.lock}>
    🔒 Premium Content
    <button style={styles.upgradeBtn} onClick={onUpgrade}>
      Upgrade Now
    </button>
  </div>
);

const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPremium, setShowPremium] = useState(false);

  const isPremium = localStorage.getItem("premium") === "true";

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/articles");
        if (!res.ok) throw new Error("Failed to fetch articles");
        const data = await res.json();
        setArticles(data);
        setFilteredArticles(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const togglePremium = () => {
    if (showPremium) {
      setFilteredArticles(articles.filter((a) => !a.isPremium));
    } else {
      setFilteredArticles(articles);
    }
    setShowPremium(!showPremium);
  };

  if (loading) return <p style={{ padding: "2rem" }}>Loading articles...</p>;
  if (error) return <p style={{ padding: "2rem", color: "red" }}>{error}</p>;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2>Wellness Articles 📚</h2>
        <button style={styles.toggleBtn} onClick={togglePremium}>
          {showPremium ? "Show Free Only" : "Show All Articles"}
        </button>
      </div>

      <div style={styles.grid}>
        {filteredArticles.length === 0 ? (
          <p>No articles available yet.</p>
        ) : (
          filteredArticles.map((article) =>
            article.isPremium && !isPremium ? (
              <PremiumLock
                key={article._id}
                onUpgrade={() => alert("Redirect to upgrade page")}
              />
            ) : (
              <ArticleCard key={article._id} article={article} />
            )
          )
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { padding: "2rem", maxWidth: "1100px", margin: "0 auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  toggleBtn: { padding: "8px 16px", background: "#22c55e", color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" },
  lock: { background: "linear-gradient(135deg, #fef2f2, #fff1f2)", padding: "2rem", borderRadius: "20px", textAlign: "center", boxShadow: "0 10px 25px rgba(0,0,0,0.08)" },
  upgradeBtn: { marginTop: "12px", padding: "10px 18px", border: "none", borderRadius: "10px", background: "#ef4444", color: "#fff", cursor: "pointer" },
};

export default Articles;
