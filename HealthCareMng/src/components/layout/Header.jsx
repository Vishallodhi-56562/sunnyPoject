// src/components/layout/Header.jsx
import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { AuthContext } from "../../context/AuthContext.jsx";

const Header = () => {
  const { sidebarOpen, setSidebarOpen } = useContext(AppContext);
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      {/* Left: Toggle Sidebar */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="p-2 rounded hover:bg-gray-100 active:scale-95 transition md:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Title */}
      <h1 className="text-xl font-bold text-blue-600">HealthCareMng</h1>

      {/* Right: User Menu */}
      {user ? (
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 p-1 rounded hover:bg-gray-100"
          >
            <img
              src={user.photoURL || "/default-avatar.png"}
              alt="user"
              className="w-9 h-9 rounded-full border"
            />
          </button>

          {/* Dropdown */}
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border shadow-md rounded-lg p-2 z-50 animate-fade-in">
              <div className="px-2 py-1 text-sm text-gray-600 border-b">
                {user.email}
              </div>
              <button
                onClick={logout}
                className="w-full text-left px-2 py-2 text-sm text-red-600 hover:bg-gray-100 rounded"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      ) : null}
    </header>
  );
};

export default Header;
