import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import pittaImg from "../../assets/pitta.jpg";
import dietImg from "../../assets/diet.jpg";
import yogaImg from "../../assets/yoga.jpg";
import herbsImg from "../../assets/herbs.jpg";

const Pitta = () => {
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
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", minHeight: "100vh", backgroundColor: "#FFD1DC", paddingBottom: "2rem" }}>
      
      <div style={{ padding: "2rem 2rem 0" }}>
        <button 
          onClick={() => navigate("/wellness/ayurveda")}
          style={{
            padding: "0.5rem 1rem",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "#FF4500",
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
        <img src={pittaImg} alt="Pitta" style={{ width: "120px", marginBottom: "1rem" }} />
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem", color: "#FF6347" }}>Pitta Dosha</h1>
        <p style={{ fontSize: "1.1rem", maxWidth: "700px", margin: "0 auto", color: "#6B2C2C" }}>
          Controls metabolism and transformation. Balanced Pitta brings intelligence and courage; imbalanced Pitta may cause anger, inflammation, or digestive issues.
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "2rem", padding: "0 2rem" }}>
        <div className="fade-card" style={styles.card}>
          <img src={dietImg} alt="Diet" style={styles.cardImage} />
          <h2 style={{ color: "#FF4500" }}>Diet Plan</h2>
          <ul style={styles.list}>
            <li>Cooling foods: cucumber, lettuce, melons</li>
            <li>Bitter, sweet, and astringent tastes</li>
            <li>Avoid spicy, oily, sour foods</li>
            <li>Drink coconut water or herbal teas</li>
          </ul>
        </div>

        <div className="fade-card" style={styles.card}>
          <img src={yogaImg} alt="Yoga" style={styles.cardImage} />
          <h2 style={{ color: "#FF4500" }}>Daily Exercises</h2>
          <ul style={styles.list}>
            <li>Meditation and deep breathing</li>
            <li>Swimming or light jogging</li>
            <li>Yoga for cooling and relaxation</li>
          </ul>
        </div>

        <div className="fade-card" style={styles.card}>
          <img src={herbsImg} alt="Herbs" style={styles.cardImage} />
          <h2 style={{ color: "#FF4500" }}>Health Remedies</h2>
          <ul style={styles.list}>
            <li>Cool baths or showers</li>
            <li>Herbs: Aloe Vera, Turmeric, Coriander</li>
            <li>Avoid overheating and manage stress</li>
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

export default Pitta;
