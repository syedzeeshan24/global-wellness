import React from "react";

const Hero = ({ title, subtitle, image }) => {
  return (
    <section style={{ ...styles.hero, backgroundImage: `url(${image})` }}>
      <div style={styles.overlay}></div>
      <div style={styles.content}>
        <h1 style={styles.title}>{title}</h1>
        <p style={styles.subtitle}>{subtitle}</p>
        <a href="/register" style={styles.button}>
          Get Started
        </a>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    position: "relative",
    width: "100%",
    height: "80vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4))",
    zIndex: 1,
  },
  content: {
    position: "relative",
    zIndex: 2,
    textAlign: "center",
    color: "#fff",
    padding: "0 20px",
  },
  title: {
    fontSize: "3rem",
    fontWeight: "800",
    marginBottom: "1rem",
    lineHeight: "1.2",
  },
  subtitle: {
    fontSize: "1.5rem",
    marginBottom: "2rem",
    maxWidth: "700px",
    margin: "0 auto 2rem auto",
  },
  button: {
    display: "inline-block",
    padding: "14px 28px",
    fontSize: "1.1rem",
    fontWeight: "700",
    color: "#fff",
    backgroundColor: "#22c55e",
    borderRadius: "12px",
    textDecoration: "none",
    transition: "background 0.3s, transform 0.3s",
  },
};

export default Hero;
