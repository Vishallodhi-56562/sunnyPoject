// src/components/common/Input.jsx
import React from "react";

const Input = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  className = "",
  error = "",
  disabled = false,
}) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        disabled={disabled}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-lg border bg-white shadow-sm 
          focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition-all 
          ${disabled ? "bg-gray-100 cursor-not-allowed opacity-70" : ""}`}
      />

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Input;
