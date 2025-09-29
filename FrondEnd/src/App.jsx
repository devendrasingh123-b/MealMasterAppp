import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import ProfileDashboard from './pages/ProfileDashboard.jsx';
import ProfileSetup from './pages/ProfileSetup.jsx';
import MealPlanner from './pages/MealPlanner.jsx';
import Goals from "./pages/Goals.jsx";
import Nutrition from "./pages/Nutrition.jsx";

export default function App() {
  const token = localStorage.getItem("token"); // check if user logged in

  return (
    <div className="container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to={token ? "/profile" : "/signup"} replace />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={token ? <ProfileDashboard /> : <Navigate to="/login" replace />} />
        <Route path="/profile/setup" element={token ? <ProfileSetup /> : <Navigate to="/login" replace />} />
        <Route path="/planner" element={token ? <MealPlanner /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/goals" element={token ? <Goals /> : <Navigate to="/login" replace />} />
        <Route path="/nutrition" element={token ? <Nutrition /> : <Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}
