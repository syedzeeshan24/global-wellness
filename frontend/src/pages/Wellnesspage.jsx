import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";

const sampleQuizzes = [
  { id: 1, title: "Mental Health Quiz", description: "Check your current mental health." },
  { id: 2, title: "Stress Level Quiz", description: "Evaluate your daily stress levels." },
  { id: 3, title: "Lifestyle Quiz", description: "Assess your lifestyle habits." }
];

const sampleTips = [
  "Drink at least 8 glasses of water today.",
  "Take a 5-minute walk to refresh your mind.",
  "Practice deep breathing for 2 minutes.",
  "Write down 3 things you are grateful for."
];

const wellnessContent = {
  mental: {
    title: "Mental Wellness",
    description:
      "Tips and exercises to improve your mental clarity, reduce stress, and enhance focus."
  },
  physical: {
    title: "Physical Fitness",
    description:
      "Workouts, routines, and guidance to maintain a strong and healthy body."
  },
  sleep: {
    title: "Sleep & Recovery",
    description:
      "Learn strategies for quality sleep and optimal recovery for mind and body."
  },
  emotional: {
    title: "Emotional Balance",
    description:
      "Resources to manage emotions, build resilience, and foster emotional well-being."
  },
  spiritual: {
    title: "Spiritual Wellness",
    description:
      "Practices and guidance to nurture your spiritual growth and inner peace."
  },
  nutrition: {
    title: "Nutrition & Healthy Eating",
    description: "Discover healthy recipes, meal plans, and nutrition tips.",
    link: "/nutrition/recipes"
  }
};

const WellnessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") || "mental";
  const [tip, setTip] = useState("");
  const [mentalScore, setMentalScore] = useState(null);
  const [stressScore, setStressScore] = useState(null);
  const [lifestyleScore, setLifestyleScore] = useState(null);
  const [gratitude, setGratitude] = useState("");

  const content = wellnessContent[type] || wellnessContent.mental;

  useEffect(() => {
    // Rotate tip daily
    const index = new Date().getDate() % sampleTips.length;
    setTip(sampleTips[index]);
  }, []);

  const handleMentalSubmit = (e) => {
    e.preventDefault();
    const score = parseInt(e.target.elements.mental.value);
    setMentalScore(score);
  };

  const handleStressSubmit = (e) => {
    e.preventDefault();
    const score = parseInt(e.target.elements.stress.value);
    setStressScore(score);
  };

  const handleLifestyleSubmit = (e) => {
    e.preventDefault();
    const score = parseInt(e.target.elements.lifestyle.value);
    setLifestyleScore(score);
  };

  const handleGratitudeSubmit = (e) => {
    e.preventDefault();
    alert(`Your gratitude note: "${gratitude}" saved!`);
    setGratitude("");
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      {/* Dynamic Wellness Category */}
      <section style={{ marginBottom: "2rem" }}>
        <h2>{content.title}</h2>
        <p>{content.description}</p>
        {content.link && <Link to={content.link}>Explore {content.title}</Link>}
      </section>

      {/* Mental Health Quiz */}
      <section style={{ marginBottom: "2rem" }}>
        <h3>📝 Mental Health Quiz</h3>
        <form onSubmit={handleMentalSubmit}>
          <label>On a scale 1-5, how are you feeling today? </label>
          <input type="number" name="mental" min="1" max="5" required />
          <button type="submit">Submit</button>
        </form>
        {mentalScore && <p>Your mental health score: {mentalScore}/5</p>}
      </section>

      {/* Stress Level Quiz */}
      <section style={{ marginBottom: "2rem" }}>
        <h3>📝 Stress Level Quiz</h3>
        <form onSubmit={handleStressSubmit}>
          <label>On a scale 1-5, your stress today? </label>
          <input type="number" name="stress" min="1" max="5" required />
          <button type="submit">Submit</button>
        </form>
        {stressScore && <p>Your stress level score: {stressScore}/5</p>}
      </section>

      {/* Lifestyle Quiz */}
      <section style={{ marginBottom: "2rem" }}>
        <h3>📝 Lifestyle Quiz</h3>
        <form onSubmit={handleLifestyleSubmit}>
          <label>On a scale 1-5, how healthy are your daily habits? </label>
          <input type="number" name="lifestyle" min="1" max="5" required />
          <button type="submit">Submit</button>
        </form>
        {lifestyleScore && <p>Your lifestyle score: {lifestyleScore}/5</p>}
      </section>

      {/* Daily Tip - Gratitude */}
      <section style={{ marginBottom: "2rem" }}>
        <h3>💡 Daily Tip</h3>
        <p>{tip}</p>
        <form onSubmit={handleGratitudeSubmit}>
          <textarea
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            placeholder="Write 3 things you are grateful for"
            rows="3"
            style={{ width: "100%", marginBottom: "0.5rem" }}
            required
          />
          <button type="submit">Save Gratitude Note</button>
        </form>
      </section>

      {/* Explore Other Categories */}
      <section style={{ marginBottom: "2rem" }}>
        <h3>🌿 Explore Other Categories</h3>
        <ul>
          <li><Link to="/wellness?type=mental">Mental Wellness</Link></li>
          <li><Link to="/wellness?type=physical">Physical Fitness</Link></li>
          <li><Link to="/nutrition/recipes">Nutrition & Healthy Eating</Link></li>
          <li><Link to="/wellness?type=sleep">Sleep & Recovery</Link></li>
          <li><Link to="/wellness?type=emotional">Emotional Balance</Link></li>
          <li><Link to="/wellness?type=spiritual">Spiritual Wellness</Link></li>
        </ul>
      </section>

      {/* Back Button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="btn btn-primary"
        style={{ marginTop: "2rem" }}
      >
        Back to Dashboard
      </button>
    </div>
  );
};

export default WellnessPage;
