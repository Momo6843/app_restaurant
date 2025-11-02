import React, { useState, useEffect } from "react";
import api from "../../api/api";

const ModalUtilisateur = ({ user, onClose, onSave }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employe");
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setPassword("");
      setRole(user.role);
    } else {
      setName("");
      setEmail("");
      setPassword("");
      setRole("employe");
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!name || !email || (!user && !password)) {
        setError("Le nom, l'email et le mot de passe (pour la création) sont requis");
        return;
      }
      if (!email.includes("@")) {
        setError("Email invalide");
        return;
      }
      const userData = { name, email, password, role };
      if (user) {
        await api.put(`/users/${user.id}`, userData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await api.post("/auth/register", userData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      onSave();
    } catch (err) {
      setError(err.response?.data?.msg || "Erreur lors de la sauvegarde de l'utilisateur");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4">
          {user ? "Modifier" : "Ajouter"} Utilisateur
        </h2>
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
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="w-full border px-3 py-2 rounded mb-2"
            placeholder="Mot de passe"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required={!user}
          />
          <select
            className="w-full border px-3 py-2 rounded mb-4"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="employe">Employé</option>
            <option value="admin">Admin</option>
          </select>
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

export default ModalUtilisateur;