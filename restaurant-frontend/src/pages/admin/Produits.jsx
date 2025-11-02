import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import ModalProduit from "../../components/modal/ModalProduit";
import { CubeIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadProducts = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Veuillez vous connecter");
        navigate("/login");
        return;
      }
      const response = await api.get("/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Réponse de fetchProducts :", response.data);
      setProducts(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (err) {
      setError(err.response?.data?.msg || "Erreur lors du chargement des produits");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadProducts();
    } catch (err) {
      setError(err.response?.data?.msg || "Erreur lors de la suppression du produit");
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary border-opacity-75"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-500 text-xl font-semibold animate-pulse bg-red-100 p-4 rounded-xl">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent flex items-center">
          <CubeIcon className="h-10 w-10 mr-3" /> Produits
        </h1>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)" }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg flex items-center transition-all duration-300"
          onClick={() => {
            setEditProduct(null);
            setModalOpen(true);
          }}
        >
          <CubeIcon className="h-6 w-6 mr-2" /> Ajouter un produit
        </motion.button>
      </div>

      {products.length === 0 ? (
        <p className="text-center text-gray-500 text-lg font-medium bg-gray-100 p-4 rounded-xl">
          Aucun produit trouvé
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {products.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <h3 className="font-bold text-xl text-gray-800">{p.name}</h3>
                    <p className="text-gray-600 text-sm">{p.category || "Sans catégorie"}</p>
                    <p className="text-primary font-semibold text-lg mt-2">
                      {p.price.toFixed(2)} €
                    </p>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.1, backgroundColor: "#FEF3C7" }}
                      className="p-2 rounded-full bg-yellow-100 text-yellow-600 hover:bg-yellow-200 transition-colors"
                      onClick={() => {
                        setEditProduct(p);
                        setModalOpen(true);
                      }}
                    >
                      <PencilIcon className="h-5 w-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1, backgroundColor: "#FECACA" }}
                      className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                      onClick={() => handleDelete(p.id)}
                    >
                      <TrashIcon className="h-5 w-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {modalOpen && (
          <ModalProduit
            product={editProduct}
            onClose={() => setModalOpen(false)}
            onSave={() => {
              setModalOpen(false);
              loadProducts();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;