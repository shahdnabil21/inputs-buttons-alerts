import React from "react";

export default function Input({
  label,
  type = "text",
  placeholder,
  required,
  error,
  success,
  disabled,
  ...props
}) {
  return (
    <div className="w-full max-w-md mb-4 flex flex-col items-center">
      {label && (
        <label className="block mb-2 text-sm font-medium text-gray-900 text-center">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        {...props}
        className={`border text-sm rounded-lg block w-full p-2.5 ${
          error
            ? "border-red-500 focus:ring-red-500 focus:border-red-500"
            : success
            ? "border-green-500 focus:ring-green-500 focus:border-green-500"
            : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
        } ${disabled && "bg-gray-100 cursor-not-allowed"}`}
      />
      {error && <p className="text-red-500 text-xs mt-1 text-center">{error}</p>}
      {success && <p className="text-green-500 text-xs mt-1 text-center">{success}</p>}
    </div>
  );
}
