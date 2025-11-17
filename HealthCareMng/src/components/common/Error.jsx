// src/components/common/Error.jsx
import React from "react";
import Button from "./Button";

const Error = ({ message = "Something went wrong.", onRetry }) => {
  return (
    <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 shadow-sm animate-fade-in">
      <div className="flex items-start gap-3">
        {/* Icon */}
        <svg
          className="w-6 h-6 text-red-600 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856a2 2 0 001.732-3l-6.928-12a2 2 0 00-3.464 0l-6.928 12a2 2 0 001.732 3z" />
        </svg>

        {/* Message + Button */}
        <div className="flex-1">
          <p className="font-medium">{message}</p>

          {onRetry && (
            <Button
              variant="danger"
              className="mt-3"
              onClick={onRetry}
            >
              Retry
            </Button>
          )}
        </div>
      </div>
      

    </div>
  );
};

export default Error;
