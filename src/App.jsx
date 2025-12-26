import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CareerPaths from "./pages/CareerPaths";
import SkillGap from "./pages/SkillGap";
import CoursesJobs from "./pages/CoursesJobs";
import Profile from "./pages/Profile";
import Signup from "./pages/Signup";
import CareerDetail from "./pages/CareerDetail";

const App = () => {
  return (
    <Router>
      <Routes> 
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/careers" element={<CareerPaths />} />
        <Route path="/skill-gap" element={<SkillGap />} />
        <Route path="/courses-jobs" element={<CoursesJobs />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Home />} /> {/* Fallback to Home for unknown routes */}
        <Route path="/careers/:id" element={<CareerDetail />} />
      </Routes>
    </Router>
  );
};

export default App;
