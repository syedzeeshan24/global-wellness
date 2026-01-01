import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DashboardLayout from "./layouts/DashboardLayout";

// Pages
import Home from "./pages/Home";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";
import Dashboard from "./pages/Dashboard";
import Videos from "./pages/Videos";
import Progress from "./pages/Progress";
import WellnessPage from "./pages/Wellnesspage";
import InteractiveToolsPage from "./pages/InteractiveToolsPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminVideos from "./pages/AdminVideos";

// New Content & Learning Pages
import LiveClasses from "./pages/LiveClasses";
import GlobalTips from "./pages/GlobalTips";

// Nutrition
import Recipes from "./pages/nutrition/Recipes";
import RecipeDetail from "./pages/nutrition/RecipeDetail";
import MealPlanner from "./pages/nutrition/MealPlanner";
import GroceryList from "./pages/nutrition/GroceryList";

// Tracking
import SleepTracking from "./pages/tracking/SleepTracking";
import NutritionLogging from "./pages/tracking/NutritionLogging";
import ExerciseTracking from "./pages/tracking/ExerciseTracking";
import ProgressReports from "./pages/tracking/ProgressReports";

// AI
import AIInsights from "./pages/ai/aiInsights";
import AIPersonalization from "./pages/ai/AIPersonalization";
import AIRecommendations from "./pages/ai/AIRecommendations";
import AIReports from "./pages/ai/AIReports";
import AIWellnessCoach from "./pages/ai/AIWellnessCoach";

// Stage 1: Wellness Categories Pages
import MentalWellness from "./pages/Wellness/MentalWellness";
import PhysicalFitness from "./pages/Wellness/PhysicalFitness";
import NutritionHealthyEating from "./pages/Wellness/NutritionHealthyEating";
import SleepRecovery from "./pages/Wellness/SleepRecovery";
import EmotionalBalance from "./pages/Wellness/EmotionalBalance";
import SpiritualWellness from "./pages/Wellness/SpiritualWellness";

// Stage 2: Programs & Journeys Pages
import _7DayReset from "./pages/programs/7DayReset";
import _21DayMindfulness from "./pages/programs/21DayMindfulness";
import StressReliefJourney from "./pages/programs/StressReliefJourney";
import WeightBalanceProgram from "./pages/programs/WeightBalanceProgram";
import HolisticHealingPlans from "./pages/programs/HolisticHealingPlans";

// Stage 3: Traditional & Global Wellness Pages
import Ayurveda from "./pages/wellnessstage3/Ayurveda";
import Vata from "./pages/wellnessstage3/Vata";
import Pitta from "./pages/wellnessstage3/Pitta";
import Kapha from "./pages/wellnessstage3/Kapha";
import YogaMeditation from "./pages/wellnessstage3/YogaMeditation";
import TCM from "./pages/wellnessstage3/TCM";
import IndigenousHealing from "./pages/wellnessstage3/IndigenousHealing";
import HerbalRemedies from "./pages/wellnessstage3/HerbalRemedies";

// Shop Page
import ShopPage from "./pages/shops/ShopPage";

// Wellness Exercises
import ExercisePage from "./pages/Wellness/ExercisePage";

// Components
import AIWellnessChat from "./components/AIWellnessChat";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <Router>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />

          {/* Pages WITHOUT Sidebar */}
          <Route path="/home" element={<Home />} />
          <Route path="/progress" element={<Progress />} />

          {/* Pages WITH Sidebar */}
          <Route
            element={
              <DashboardLayout darkMode={darkMode} setDarkMode={setDarkMode} />
            }
          >
            {/* Dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/wellness" element={<WellnessPage />} />
            <Route path="/interactive-tools" element={<InteractiveToolsPage />} />

            {/* Content & Learning */}
            <Route path="/articles" element={<Articles />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/live-classes" element={<LiveClasses />} />
            <Route path="/global-tips" element={<GlobalTips />} />
            <Route path="/articles/:id" element={<ArticleDetail />} />

            {/* Nutrition */}
            <Route path="/nutrition/recipes" element={<Recipes />} />
            <Route path="/nutrition/recipes/:id/:tab?" element={<RecipeDetail />} />
            <Route path="/nutrition/meal-planner" element={<MealPlanner />} />
            <Route path="/nutrition/grocery-list" element={<GroceryList />} />

            {/* Tracking */}
            <Route path="/tracking/sleep" element={<SleepTracking />} />
            <Route path="/tracking/nutrition" element={<NutritionLogging />} />
            <Route path="/tracking/exercise" element={<ExerciseTracking />} />
            <Route path="/tracking/reports" element={<ProgressReports />} />

            {/* AI */}
            <Route path="/ai/wellness-coach" element={<AIWellnessCoach />} />
            <Route path="/ai/insights" element={<AIInsights />} />
            <Route path="/ai/personalization" element={<AIPersonalization />} />
            <Route path="/ai/recommendations" element={<AIRecommendations />} />
            <Route path="/ai/reports" element={<AIReports />} />

            {/* Stage 1: Wellness Categories */}
            <Route path="/wellness/mental" element={<MentalWellness />} />
            <Route path="/wellness/physical" element={<PhysicalFitness />} />
            <Route path="/wellness/nutrition" element={<NutritionHealthyEating />} />
            <Route path="/wellness/sleep" element={<SleepRecovery />} />
            <Route path="/wellness/emotional" element={<EmotionalBalance />} />
            <Route path="/wellness/spiritual" element={<SpiritualWellness />} />

            {/* Stage 2: Programs & Journeys */}
            <Route path="/programs/7-day-reset" element={<_7DayReset />} />
            <Route path="/programs/21-day-mindfulness" element={<_21DayMindfulness />} />
            <Route path="/programs/stress-relief" element={<StressReliefJourney />} />
            <Route path="/programs/weight-balance" element={<WeightBalanceProgram />} />
            <Route path="/programs/holistic-healing" element={<HolisticHealingPlans />} />

            {/* Stage 3: Traditional & Global Wellness */}
            <Route path="/wellness/ayurveda" element={<Ayurveda />} />
            <Route path="/wellness/ayurveda/vata" element={<Vata />} />
            <Route path="/wellness/ayurveda/pitta" element={<Pitta />} />
            <Route path="/wellness/ayurveda/kapha" element={<Kapha />} />
            <Route path="/wellness/yoga-meditation" element={<YogaMeditation />} />
            <Route path="/wellness/tcm" element={<TCM />} />
            <Route path="/wellness/indigenous" element={<IndigenousHealing />} />
            <Route path="/wellness/herbal" element={<HerbalRemedies />} />

            {/* Wellness Exercise Page */}
            <Route path="/wellness/exercise/:id" element={<ExercisePage />} />

            {/* Shop Routes */}
            <Route path="/shop/supplements" element={<ShopPage category="Supplements" />} />
            <Route path="/shop/equipment" element={<ShopPage category="Equipment" />} />
            <Route path="/shop/books" element={<ShopPage category="Books & Guides" />} />
            <Route path="/shop/giftcards" element={<ShopPage category="Gift Cards" />} />

            {/* Admin */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/videos" element={<AdminVideos />} />
          </Route>
        </Routes>
        <Footer />
        <AIWellnessChat />
      </Router>
    </div>
  );
};

export default App;
