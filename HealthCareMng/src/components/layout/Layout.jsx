// src/components/layout/Layout.jsx
import React, { useContext } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { AppContext } from "../../context/AppContext";

const Layout = ({ children }) => {
  const { sidebarOpen } = useContext(AppContext);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Sticky Header */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className={`transition-all duration-300 bg-white border-r shadow-sm
            ${sidebarOpen ? "w-64" : "w-16"} hidden md:block`}
        >
          <Navbar />
        </div>

        {/* Mobile sidebar drawer (only if open) */}
        <div
          className={`fixed inset-y-0 left-0 z-50 bg-white shadow-lg w-64 p-4 md:hidden transition-transform duration-300 
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <Navbar />
        </div>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;
