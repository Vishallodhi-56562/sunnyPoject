// src/components/layout/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="w-full py-3 text-center text-sm text-gray-500 border-t">
      © {new Date().getFullYear()} HealthCareMng — All Rights Reserved.
    </footer>
  );
};

export default Footer;
