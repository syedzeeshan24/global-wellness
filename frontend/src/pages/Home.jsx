import React from "react";
import Hero from "../components/Hero";

// Using online placeholder/premium images so no local files are needed
const wellnessImg = "https://images.unsplash.com/photo-1554284126-2fa3d4fa9d1c?auto=format&fit=crop&w=800&q=80";
const aiImg = "https://images.unsplash.com/photo-1588776814546-c10430c3e01e?auto=format&fit=crop&w=800&q=80";
const coachingImg = "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80";
const meditationImg = "https://images.unsplash.com/photo-1519861151465-0a7ff7e6ebf1?auto=format&fit=crop&w=800&q=80";

const Home = () => {
  return (
    <div style={styles.page}>
      {/* HERO */}
      <Hero 
        title="Elevate Your Wellness Journey"
        subtitle="AI-driven insights, expert coaching, and personalized plans for a balanced life."
        image={wellnessImg}
      />

      {/* ABOUT */}
      <section style={styles.section}>
        <h2 style={styles.heading}>About Global Wellness</h2>
        <p style={styles.text}>
          A global wellness platform combining science, mindfulness, and personalized health experiences for a balanced life.
        </p>
      </section>

      {/* PREMIUM FEATURES */}
      <section style={styles.softSection}>
        <h2 style={styles.heading}>Premium Wellness Experience</h2>

        <div style={styles.grid}>
          <FeatureCard
            title="AI Wellness Assessment"
            desc="Understand your mind & body with intelligent insights."
            img={aiImg}
          />
          <FeatureCard
            title="Personalized Wellness Plans"
            desc="Custom fitness, nutrition & mindfulness journeys."
            img={meditationImg}
          />
          <FeatureCard
            title="Expert Coaching"
            desc="Connect with certified wellness professionals globally."
            img={coachingImg}
          />
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section style={styles.section}>
        <h2 style={styles.heading}>Membership Plans</h2>

        <div style={styles.grid}>
          <PriceCard
            title="Basic"
            price="$19 / mo"
            features={["Wellness plans", "Articles", "Daily tips"]}
          />
          <PriceCard
            title="Pro"
            price="$49 / mo"
            highlight
            features={["Everything in Basic", "AI insights", "Live sessions", "Progress tracking"]}
          />
          <PriceCard
            title="Elite"
            price="$99 / mo"
            features={["Everything in Pro", "1-on-1 coaching", "Concierge support", "Exclusive retreats"]}
          />
        </div>
      </section>
    </div>
  );
};

/* COMPONENTS */
const FeatureCard = ({ title, desc, img }) => (
  <div style={styles.card}>
    {img && <img src={img} alt={title} style={styles.cardImg} />}
    <h3>{title}</h3>
    <p style={styles.muted}>{desc}</p>
  </div>
);

const PriceCard = ({ title, price, features, highlight }) => (
  <div style={{ ...styles.card, ...(highlight && styles.highlight) }}>
    <h3>{title}</h3>
    <p style={styles.price}>{price}</p>
    <ul style={styles.list}>
      {features.map((f, i) => (
        <li key={i}>{f}</li>
      ))}
    </ul>
    <button style={styles.primaryBtn}>Choose Plan</button>
  </div>
);

/* STYLES */
const styles = {
  page: {
    background: "linear-gradient(to bottom, #f8fafc, #ffffff)",
    fontFamily: "'Inter', sans-serif"
  },
  section: {
    padding: "4rem 2rem",
    textAlign: "center"
  },
  softSection: {
    padding: "4rem 2rem",
    background: "linear-gradient(135deg, #ecfeff, #f0fdf4)"
  },
  heading: {
    fontSize: "36px",
    marginBottom: "1rem",
    fontWeight: "700",
    color: "#111"
  },
  text: {
    maxWidth: "700px",
    margin: "0 auto",
    color: "#555",
    fontSize: "18px",
    lineHeight: "1.8"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "2rem",
    marginTop: "3rem"
  },
  card: {
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(8px)",
    padding: "2rem",
    borderRadius: "20px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.1)",
    transition: "transform 0.3s, box-shadow 0.3s",
    textAlign: "center"
  },
  cardImg: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "15px",
    marginBottom: "1rem"
  },
  highlight: {
    border: "3px solid #22c55e",
    transform: "scale(1.05)",
    boxShadow: "0 30px 60px rgba(34,197,94,0.2)"
  },
  price: {
    fontSize: "28px",
    color: "#22c55e",
    margin: "1rem 0",
    fontWeight: "700"
  },
  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: "2",
    color: "#333"
  },
  muted: {
    color: "#666",
    fontSize: "16px"
  },
  primaryBtn: {
    marginTop: "1.5rem",
    padding: "14px 25px",
    border: "none",
    borderRadius: "12px",
    background: "#22c55e",
    color: "#fff",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    transition: "background 0.3s",
  }
};

export default Home;
