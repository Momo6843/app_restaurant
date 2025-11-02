import React from "react";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center">
      <div className="bg-gray-200 w-full h-32 rounded-md mb-4"></div>
      <h2 className="font-semibold text-lg">{product.name}</h2>
      <p className="text-gray-600">Prix: {product.price}€</p>
      <button
        onClick={() => onAdd(product)}
        className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Ajouter
      </button>
    </div>
  );
}
