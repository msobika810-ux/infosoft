import React from "react";
import { Routes, Route, Navigate } from "react-router";
import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";
import About from "./About";
import Locations from "./Locations";
import Careers from "./Careers";
import Technologies from "./Technologies";
import Explore from "./Explore";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
  return (
    <Routes>
{/* Public pages */}
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected application pages */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/careers" element={<Careers />} />
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/about" replace />} />

    </Routes>
  );
}