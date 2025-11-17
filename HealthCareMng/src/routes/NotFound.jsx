// src/pages/NotFound.jsx
import React from "react";
import Button from "../components/common/Button";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center p-6 animate-fade-in">
      <div className="text-center space-y-6">

        {/* Error Number */}
        <h1 className="text-6xl font-extrabold text-blue-600">404</h1>

        {/* Message */}
        <p className="text-gray-700 text-lg">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        {/* Actions */}
        <div className="flex justify-center gap-4">
          <Link to="/dashboard">
            <Button variant="primary" className="px-8 py-3">
              Go to Dashboard
            </Button>
          </Link>

          <Link to="/">
            <Button variant="secondary" className="px-8 py-3">
              Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
