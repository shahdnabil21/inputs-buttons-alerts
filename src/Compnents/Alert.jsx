import React from "react";

export default function Alert({ type = "info", message, onClose }) {
  const bgColors = {
    success: "bg-green-600 text-white",
    error: "bg-red-500 text-white",
    info: "bg-blue-600 text-white",
  };

  return (
    <div
      className={`p-4 w-full ${bgColors[type]} flex justify-between items-center`}
    >
      <span className="w-full text-center font-medium">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 font-bold text-white"
        >
          ✖
        </button>
      )}
    </div>
  );
}
