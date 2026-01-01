import React from "react";

const services = [
  { title: "Meditation", desc: "Learn techniques to relax your mind." },
  { title: "Nutrition", desc: "Healthy diets for your wellness." },
  { title: "Fitness", desc: "Personalized workout routines." },
];

const Services = () => {
  return (
    <section className="services">
      <h2>Our Services</h2>
      <div className="services-container">
        {services.map((s, idx) => (
          <div className="service-card" key={idx}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
