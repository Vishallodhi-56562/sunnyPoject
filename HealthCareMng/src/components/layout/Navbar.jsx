import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Navbar = () => {
  const { role } = useContext(AuthContext);

  const baseLinks = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/patients", label: "Patients" },
    { path: "/appointments", label: "Appointments" },
    { path: "/history", label: "Medical History" },
    { path: "/contact", label: "Contact" },
  ];

  if (role === "admin") {
    baseLinks.unshift({ path: "/admin/panel", label: "Admin Panel" });
  }

  if (role === "doctor") {
    baseLinks.unshift({ path: "/doctor/home", label: "Doctor Home" });
  }

  return (
    <nav className="h-full bg-gray-100 border-r p-4 w-60">
      <ul className="flex flex-col gap-2">
        {baseLinks.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `block p-2 rounded-md ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-blue-100"
                }`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
