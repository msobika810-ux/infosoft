import React from "react";
import { Navigate, Outlet } from "react-router";
import { isLoggedIn } from "./utils/Auth";

export default function ProtectedRoute() {
  return isLoggedIn() ? <Outlet /> : <Navigate to="/login" replace />;
}