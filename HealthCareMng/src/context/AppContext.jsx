// src/context/AppContext.jsx
import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  // Sidebar (saved to localStorage)
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    const saved = localStorage.getItem("sidebarOpen");
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem("sidebarOpen", JSON.stringify(sidebarOpen));
  }, [sidebarOpen]);

  // Global loading (supports multiple async operations)
  const [loadingCount, setLoadingCount] = useState(0);

  const showLoading = () => setLoadingCount((c) => c + 1);
  const hideLoading = () => setLoadingCount((c) => Math.max(0, c - 1));

  const globalLoading = loadingCount > 0;

  // Notification system (type + message)
  const [notification, setNotification] = useState(null);

  const notify = (msg, type = "info") => {
    setNotification({ message: msg, type });

    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  return (
    <AppContext.Provider
      value={{
        // Sidebar
        sidebarOpen,
        setSidebarOpen,

        // Loading
        showLoading,
        hideLoading,
        globalLoading,

        // Notifications
        notification,
        notify,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
