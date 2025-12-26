import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/LandingPage/LandingPagepartone";
import DealsOfTheMonth from "./pages/LandingPage/Landingpageparttwo";
import LoginPage from "./pages/Signin/Signin";
import Signup from "./pages/Signup/Signup";
import ForgetPassword from "./pages/Signin/ForgetPassword";
import ResetPassword from "./pages/Signin/ResetPassword";

function App() {
  return (
    <Routes>
      {/* Default */}
      <Route path="/" element={<Navigate to="/home" replace />} />

      {/* Main Pages */}
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/deals" element={<DealsOfTheMonth />} />

      {/* 🔐 Forgot Password Flow */}
      <Route path="/forgot-password" element={<ForgetPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}

export default App;
