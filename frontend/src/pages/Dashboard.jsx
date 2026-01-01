import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import MoodTracker from "../components/MoodTracker";
import VideoUpload from "../components/videoUpload";
import VideosList from "../components/VideosList";
import MoodGraph from "../components/MoodGraph";
import HydrationTracker from "../components/HydrationTracker";
import DailyTip from "../components/DailyTip";
import WellnessChallenge from "../components/WellnessChallenge";
import "./Dashboard.css"; // Updated CSS for colors & templates

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("user")) localStorage.setItem("user", "guest-user");
    if (!localStorage.getItem("role")) localStorage.setItem("role", "admin");
    if (!localStorage.getItem("premium")) localStorage.setItem("premium", "true");
    if (!localStorage.getItem("token")) localStorage.setItem("token", "fake-token");
  }, []);

  const userId = localStorage.getItem("user");
  const isPremium = localStorage.getItem("premium") === "true";
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  const [articles, setArticles] = useState([]);
  const [videos, setVideos] = useState([]);
  const [error, setError] = useState(null);

  const [userMoodData] = useState([
    { date: "2025-12-01", moodScore: 3 },
    { date: "2025-12-02", moodScore: 4 }
  ]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/articles");
        if (!res.ok) throw new Error("Failed to fetch articles");
        setArticles(await res.json());
      } catch (err) {
        setError(err.message);
      }
    };
    fetchArticles();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/videos", {
        headers: role === "admin" ? { Authorization: `Bearer ${token}` } : {}
      });
      if (!res.ok) throw new Error("Failed to fetch videos");
      setVideos(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleVideoAdded = (newVideo) => {
    setVideos(prev => [newVideo, ...prev]);
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>🌿 Welcome back, {userId}</h1>
        <p>Your personalized wellness dashboard</p>
      </div>

      {/* Wellness Score */}
      <section className="dashboard-section">
        <h3>Wellness Score</h3>
        {isPremium ? (
          <div className="dashboard-score-card gradient-bg-green">
            <h1>82</h1>
            <p>Excellent Balance</p>
            <small>Based on mood, hydration & activity</small>
          </div>
        ) : (
          <PremiumLock />
        )}
      </section>

      {/* Quick Actions */}
      <section className="dashboard-section">
        <h3>Quick Actions</h3>
        <div className="dashboard-grid">
          <ActionCard title="📚 Articles" desc="Read wellness tips" color="gradient-bg-blue" onClick={() => navigate("/articles")} />
          <ActionCard title="🎥 Videos" desc="Guided sessions" color="gradient-bg-purple" onClick={() => navigate("/videos")} />
          <ActionCard title="📊 Progress" desc="Track wellness" color="gradient-bg-pink" onClick={() => navigate("/progress")} />
          <ActionCard title="📝 Quizzes" desc="Wellness assessments" color="gradient-bg-orange" onClick={() => navigate("/wellness")} />
          <ActionCard title="⚡ Tools" desc="Track & gamify" color="gradient-bg-cyan" onClick={() => navigate("/interactive-tools")} />
        </div>
      </section>

      <DailyTip />
      <HydrationTracker />
      <WellnessChallenge />

      {/* Mood Tracker */}
      <section className="dashboard-section">
        <h3>Mood Tracker 🌱</h3>
        <MoodTracker userId={userId} />
      </section>

      <section className="dashboard-section">
        <h3>Mood Progress 📊</h3>
        <MoodGraph moodData={userMoodData} />
      </section>

      {/* AI Insights */}
      <section className="dashboard-section">
        <h3>AI Wellness Insights</h3>
        <div className="dashboard-insight-card gradient-bg-lightblue">
          🔍 Your mood improves on days with higher hydration. Try drinking water earlier in the day.
        </div>
      </section>

      {/* Coaching */}
      <section className="dashboard-section">
        <h3>1-on-1 Expert Coaching</h3>
        <button className="dashboard-primary-btn gradient-btn" onClick={() => navigate("/coaching")}>
          Book Coaching Session
        </button>
      </section>

      {/* Admin Section */}
      <section className="dashboard-section">
        <h3>Admin: Add Video</h3>
        <VideoUpload onVideoAdded={handleVideoAdded} />
        <VideosList videos={videos} />
      </section>

      <section className="dashboard-section">
        <h3>Admin: Articles</h3>
        {error && <p className="dashboard-error">{error}</p>}
        {articles.map(article => (
          <Link key={article._id} to={`/articles/${article._id}`} className="dashboard-article gradient-bg-white">
            <strong>{article.title}</strong>
            <p>{article.content.substring(0, 80)}...</p>
          </Link>
        ))}
      </section>
    </div>
  );
};

/* Reusable Components */
const PremiumLock = () => (
  <div className="dashboard-lock gradient-bg-pink">
    🔒 Premium Feature
    <button className="dashboard-upgrade-btn gradient-btn">Upgrade Now</button>
  </div>
);

const ActionCard = ({ title, desc, color, onClick }) => (
  <div className={`dashboard-card ${color}`} onClick={onClick}>
    <h4>{title}</h4>
    <p>{desc}</p>
  </div>
);

export default Dashboard;
