import React from "react";
import { Link } from "react-router-dom";
import vataImg from "../../assets/vata.jpg";
import pittaImg from "../../assets/pitta.jpg";
import kaphaImg from "../../assets/kapha.jpg";

const principles = [
  { 
    title: "Vata", 
    description: "Controls movement, creativity, and communication.", 
    link: "/wellness/ayurveda/vata",
    color: "#f9d6c1",
    image: vataImg
  },
  { 
    title: "Pitta", 
    description: "Controls metabolism and transformation.", 
    link: "/wellness/ayurveda/pitta",
    color: "#f7b7b7",
    image: pittaImg
  },
  { 
    title: "Kapha", 
    description: "Controls structure and stability.", 
    link: "/wellness/ayurveda/kapha",
    color: "#c1e1c1",
    image: kaphaImg
  }
];

const PremiumFeatures = () => (
  <div style={styles.premiumContainer}>
    <h2>Unlock Premium Ayurveda Guides</h2>
    <p>Get access to personalized routines, diet plans, and herbal remedies tailored for your dosha.</p>
    <button style={styles.ctaButton}>Get Premium Access</button>
  </div>
);

const Ayurveda = () => {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Ayurveda</h1>
        <p>Balance your mind, body, and spirit with ancient wisdom.</p>
      </header>

      <section style={styles.cardSection}>
        {principles.map((p) => (
          <Link 
            key={p.title} 
            to={p.link} 
            style={{ ...styles.card, backgroundColor: p.color }}
            className="ayurveda-card"
          >
            <img src={p.image} alt={p.title} style={styles.cardImage} />
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </Link>
        ))}
      </section>

      <PremiumFeatures />

      <footer style={styles.footer}>
        <p>&copy; 2025 Ayurveda Wellness. All rights reserved.</p>
      </footer>

      {/* Animation CSS */}
      <style>
        {`
          .ayurveda-card:hover {
            transform: translateY(-10px) scale(1.05);
            box-shadow: 0 12px 25px rgba(0,0,0,0.2);
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  container: { fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: "#333", padding: "2rem", backgroundColor: "#f9f9f9" },
  header: { textAlign: "center", marginBottom: "2rem" },
  cardSection: { display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "1.5rem", marginBottom: "3rem" },
  card: { 
    flex: "1 1 250px", 
    borderRadius: "12px", 
    padding: "1.5rem", 
    textAlign: "center", 
    color: "#333", 
    textDecoration: "none", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)", 
    transition: "transform 0.3s, box-shadow 0.3s", 
    cursor: "pointer",
  },
  cardImage: { width: "80px", height: "80px", marginBottom: "1rem" },
  premiumContainer: { backgroundColor: "#ffecd1", padding: "2rem", textAlign: "center", borderRadius: "10px", marginBottom: "2rem" },
  ctaButton: { marginTop: "1rem", padding: "0.75rem 1.5rem", fontSize: "1rem", border: "none", borderRadius: "5px", backgroundColor: "#f59e0b", color: "#fff", cursor: "pointer", transition: "background-color 0.3s" },
  footer: { textAlign: "center", padding: "1rem 0", fontSize: "0.9rem", color: "#666" }
};

export default Ayurveda;
