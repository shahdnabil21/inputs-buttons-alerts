import React from "react";

export default function Card({ image, title, children, onClick }) {
  return (
    <div
      onClick={onClick}
      className="max-w-sm bg-white border border-gray-200 rounded-lg shadow hover:shadow-lg transition cursor-pointer flex flex-col items-center mb-4"
    >
      {image && (
        <img className="rounded-t-lg w-full h-40 object-cover" src={image} alt={title} />
      )}
      <div className="p-5 text-center">
        {title && <h5 className="mb-2 text-2xl font-bold text-gray-900">{title}</h5>}
        <div className="font-normal text-gray-700">{children}</div>
      </div>
    </div>
  );
}

