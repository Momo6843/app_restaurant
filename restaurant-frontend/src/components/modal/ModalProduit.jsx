import React, { useState, useEffect } from "react";
import { createProduct, updateProduct } from "../../api/api";

const ModalProduit = ({ product, onClose, onSave }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price.toString());
      setCategory(product.category || "");
    } else {
      setName("");
      setPrice("");
      setCategory("");
    }
  }, [product]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!name || !price) {
        setError("Le nom et le prix sont requis");
        return;
      }
      if (isNaN(price) || Number(price) <= 0) {
        setError("Le prix doit être un nombre positif");
        return;
      }
      const productData = { name, price: Number(price), category };
      if (product) {
        await updateProduct(product.id, productData, token);
      } else {
        await createProduct(productData, token);
      }
      onSave();
    } catch (err) {
      setError(err.response?.data?.msg || "Erreur lors de la sauvegarde du produit");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4">{product ? "Modifier" : "Ajouter"} Produit</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            className="w-full border px-3 py-2 rounded mb-2"
            placeholder="Nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="w-full border px-3 py-2 rounded mb-2"
            placeholder="Catégorie"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <input
            className="w-full border px-3 py-2 rounded mb-4"
            placeholder="Prix"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              onClick={onClose}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-blue-500 hover:bg-blue-600 text-white"
            >
              Sauvegarder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalProduit;