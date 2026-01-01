import React from "react";

const testimonials = [
  { name: "Alice", message: "This wellness site changed my life!" },
  { name: "Bob", message: "Excellent resources for healthy living." },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2>What People Say</h2>
      <div className="testimonials-container">
        {testimonials.map((t, idx) => (
          <div className="testimonial-card" key={idx}>
            <p>"{t.message}"</p>
            <h4>- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
