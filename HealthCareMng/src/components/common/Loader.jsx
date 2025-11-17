// src/components/common/Loader.jsx
import React from "react";

const Loader = ({ size = 48 }) => {
  return (
    <div className="flex items-center justify-center">
      <div
        className="animate-spin rounded-full border-4 border-gray-200 border-t-blue-600 shadow-sm"
        style={{
          width: size,
          height: size,
        }}
      />
    </div>
  );
};

export default Loader;
