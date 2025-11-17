// src/routes/ProtectedRoute.jsx
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import Loader from "../components/common/Loader";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  // While checking auth state → show loader
  if (loading) return <div></div>;
  if (!user) return <Navigate to="/login" replace />;


  // Authenticated → allow page
  return children;
};

export default ProtectedRoute;
