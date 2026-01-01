import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import vataImg from "../../assets/vata.jpg";
import dietImg from "../../assets/diet.jpg";
import yogaImg from "../../assets/yoga.jpg";
import herbsImg from "../../assets/herbs.jpg";

const Vata = () => {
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
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", minHeight: "100vh", backgroundColor: "#FFE4C4", paddingBottom: "2rem" }}>
      
      {/* Back Button */}
      <div style={{ padding: "2rem 2rem 0" }}>
        <button 
          onClick={() => navigate("/wellness/ayurveda")}
          style={{
            padding: "0.5rem 1rem",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "#FF8C00",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)"
          }}
        >
          ← Back to Ayurveda
        </button>
      </div>

      {/* Banner */}
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <img src={vataImg} alt="Vata" style={{ width: "120px", marginBottom: "1rem" }} />
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem", color: "#FF7F50" }}>Vata Dosha</h1>
        <p style={{ fontSize: "1.1rem", maxWidth: "700px", margin: "0 auto", color: "#5A3E36" }}>
          Controls movement, creativity, and communication. Balanced Vata brings vitality; imbalanced Vata may cause anxiety, dryness, and restlessness.
        </p>
      </div>

      {/* Sections */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "2rem", padding: "0 2rem" }}>

        {/* Diet */}
        <div className="fade-card" style={styles.card}>
          <img src={dietImg} alt="Diet" style={styles.cardImage} />
          <h2 style={{ color: "#FF6347" }}>Diet Plan</h2>
          <ul style={styles.list}>
            <li>Warm, cooked foods like soups, stews, porridges</li>
            <li>Sweet, sour, and salty tastes</li>
            <li>Avoid cold, dry, raw foods</li>
            <li>Warm teas and milk before bed</li>
          </ul>
        </div>

        {/* Exercises */}
        <div className="fade-card" style={styles.card}>
          <img src={yogaImg} alt="Yoga" style={styles.cardImage} />
          <h2 style={{ color: "#FF6347" }}>Daily Exercises</h2>
          <ul style={styles.list}>
            <li>Gentle yoga and stretching</li>
            <li>Breathing exercises to calm the mind</li>
            <li>Walking in nature</li>
          </ul>
        </div>

        {/* Remedies */}
        <div className="fade-card" style={styles.card}>
          <img src={herbsImg} alt="Herbs" style={styles.cardImage} />
          <h2 style={{ color: "#FF6347" }}>Health Remedies</h2>
          <ul style={styles.list}>
            <li>Abhyanga (warm oil massage)</li>
            <li>Herbs: Ashwagandha, Ginger, Cardamom</li>
            <li>Maintain a regular sleep schedule</li>
          </ul>
        </div>
      </div>

      {/* Animation CSS */}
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

export default Vata;
