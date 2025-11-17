// src/components/common/Toast.jsx
import React from "react";

const COLORS = {
  success: "bg-green-600",
  error: "bg-red-600",
  warning: "bg-yellow-600",
  info: "bg-blue-600",
};

const Toast = ({ notification }) => {
  if (!notification) return null;

  const { message, type } = notification;

  return (
    <div className="fixed top-6 right-6 z-50 animate-fade-in">
      <div
        className={`text-white px-4 py-3 rounded-lg shadow-lg ${COLORS[type] || COLORS.info}`}
      >
        {message}
      </div>
    </div>
  );
};

export default Toast;
