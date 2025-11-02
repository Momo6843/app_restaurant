import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import ModalUtilisateur from "../../components/modal/ModalUtilisateur";
import { PlusIcon, PencilIcon, TrashIcon, UsersIcon } from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";

const Utilisateurs = () => {
  const [users, setUsers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadUsers = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Veuillez vous connecter");
        navigate("/login");
        return;
      }
      const response = await api.get("/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Réponse de fetchUsers :", response.data);
      setUsers(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(err.response?.data?.msg || "Erreur lors du chargement des utilisateurs");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.msg || "Erreur lors de la suppression de l'utilisateur");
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
          <UsersIcon className="h-10 w-10 mr-3" /> Utilisateurs
        </h1>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)" }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg flex items-center transition-all duration-300"
          onClick={() => {
            setEditUser(null);
            setModalOpen(true);
          }}
        >
          <PlusIcon className="h-6 w-6 mr-2" /> Ajouter un utilisateur
        </motion.button>
      </div>

      {users.length === 0 ? (
        <p className="text-center text-gray-500 text-lg font-medium bg-gray-100 p-4 rounded-xl">
          Aucun utilisateur trouvé
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {users.map((u) => (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 backdrop-blur-sm bg-opacity-95"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-xl text-gray-800">{u.name}</h3>
                    <p className="text-gray-600 text-sm">{u.email}</p>
                    <p className="text-gray-500 text-sm font-medium mt-1">Rôle: {u.role}</p>
                  </div>
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.1, backgroundColor: "#FEF3C7" }}
                      className="p-2 rounded-full bg-yellow-100 text-yellow-600 hover:bg-yellow-200 transition-colors"
                      onClick={() => {
                        setEditUser(u);
                        setModalOpen(true);
                      }}
                    >
                      <PencilIcon className="h-5 w-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1, backgroundColor: "#FECACA" }}
                      className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                      onClick={() => handleDelete(u.id)}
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
          <ModalUtilisateur
            user={editUser}
            onClose={() => setModalOpen(false)}
            onSave={() => {
              setModalOpen(false);
              loadUsers();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Utilisateurs;