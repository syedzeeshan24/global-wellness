import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import kaphaImg from "../../assets/kapha.jpg";
import dietImg from "../../assets/diet.jpg";
import yogaImg from "../../assets/yoga.jpg";
import herbsImg from "../../assets/herbs.jpg";

const Kapha = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const cards = document.querySelectorAll(".fade-card");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in");
        }
      });
    }, { threshold: 0.3 });

    cards.forEach(card => observer.observe(card));
  }, []);

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", minHeight: "100vh", backgroundColor: "#C1FFD7", paddingBottom: "2rem" }}>
      
      <div style={{ padding: "2rem 2rem 0" }}>
        <button 
          onClick={() => navigate("/wellness/ayurveda")}
          style={{
            padding: "0.5rem 1rem",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "#32CD32",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)"
          }}
        >
          ← Back to Ayurveda
        </button>
      </div>

      <div style={{ textAlign: "center", padding: "2rem" }}>
        <img src={kaphaImg} alt="Kapha" style={{ width: "120px", marginBottom: "1rem" }} />
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem", color: "#228B22" }}>Kapha Dosha</h1>
        <p style={{ fontSize: "1.1rem", maxWidth: "700px", margin: "0 auto", color: "#2F4F4F" }}>
          Controls structure and stability. Balanced Kapha brings strength and calmness; imbalanced Kapha may cause lethargy, weight gain, or congestion.
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "2rem", padding: "0 2rem" }}>
        <div className="fade-card" style={styles.card}>
          <img src={dietImg} alt="Diet" style={styles.cardImage} />
          <h2 style={{ color: "#228B22" }}>Diet Plan</h2>
          <ul style={styles.list}>
            <li>Light, warm, dry foods</li>
            <li>Bitter, pungent, astringent tastes</li>
            <li>Avoid heavy, oily, sweet foods</li>
            <li>Drink warm teas and light broths</li>
          </ul>
        </div>

        <div className="fade-card" style={styles.card}>
          <img src={yogaImg} alt="Yoga" style={styles.cardImage} />
          <h2 style={{ color: "#228B22" }}>Daily Exercises</h2>
          <ul style={styles.list}>
            <li>Daily cardio: brisk walking, jogging</li>
            <li>Dynamic yoga and stretching</li>
            <li>Outdoor activities for stimulation</li>
          </ul>
        </div>

        <div className="fade-card" style={styles.card}>
          <img src={herbsImg} alt="Herbs" style={styles.cardImage} />
          <h2 style={{ color: "#228B22" }}>Health Remedies</h2>
          <ul style={styles.list}>
            <li>Dry brushing to improve circulation</li>
            <li>Herbs: Ginger, Black Pepper, Turmeric</li>
            <li>Limit daytime naps, stay active</li>
          </ul>
        </div>
      </div>

      <style>{`
        .fade-card { opacity: 0; transform: translateY(50px); transition: all 0.8s ease-out; }
        .fade-card.fade-in { opacity: 1; transform: translateY(0); }
        .fade-card:hover { transform: translateY(-5px) scale(1.02); box-shadow: 0 12px 24px rgba(0,0,0,0.2); }
      `}</style>
    </div>
  );
};

const styles = {
  card: {
    flex: "1 1 300px",
    backgroundColor: "#fff",
    padding: "1.8rem",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    textAlign: "center",
    minWidth: "280px",
    cursor: "pointer"
  },
  cardImage: { width: "80px", marginBottom: "1rem" },
  list: { textAlign: "left", paddingLeft: "1rem" }
};

export default Kapha;
