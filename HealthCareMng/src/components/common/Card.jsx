// src/components/common/Card.jsx
import React from "react";

const Card = ({
  children,
  className = "",
  hover = true,
  padding = "p-5",
}) => {
  return (
    <div
      className={`
        bg-white rounded-xl shadow-sm 
        ${hover ? "hover:shadow-md transition-shadow" : ""} 
        ${padding} 
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;
