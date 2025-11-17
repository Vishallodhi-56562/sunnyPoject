// src/routes/DoctorRoute.jsx
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const DoctorRoute = ({ children }) => {
  const { user, role, loading } = useContext(AuthContext);

  if (loading) return null;

  if (!user) return <Navigate to="/login" replace />;

  if (role !== "doctor") return <Navigate to="/no-access" replace />;

  return children;
};

export default DoctorRoute;
