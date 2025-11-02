import React, { useState } from "react";
import Products from "./Produits";
import CommandesAdmin from "./CommandesAdmin";
import Utilisateurs from "./Utilisateurs";
import {
  CubeIcon,
  ShoppingCartIcon,
  UsersIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";

const Dashboard = () => {
  const [activePage, setActivePage] = useState("Produits");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Produits", icon: CubeIcon },
    { name: "Commandes", icon: ShoppingCartIcon },
    { name: "Utilisateurs", icon: UsersIcon },
  ];

  const sidebarWidth = 288; // largeur en px (72 * 4)

  return (
    <div className="relative flex min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 overflow-x-hidden">
      {/* ---------------- SIDEBAR ---------------- */}
      <motion.aside
        initial={{ x: -sidebarWidth }}
        animate={{ x: sidebarOpen ? 0 : -sidebarWidth }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="fixed top-0 left-0 h-full z-50 w-72 bg-white/90 backdrop-blur-md border-r border-gray-200 shadow-lg flex flex-col"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-extrabold text-indigo-600">🛠️ Admin Panel</h2>
          <button
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            onClick={() => setSidebarOpen(false)}
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col p-6 space-y-4">
          {menuItems.map((item) => (
            <motion.button
              key={item.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center px-4 py-3 rounded-xl font-semibold text-lg transition-all duration-300 ${
                activePage === item.name
                  ? "bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => {
                setActivePage(item.name);
                setSidebarOpen(false);
              }}
            >
              <item.icon className="h-6 w-6 mr-3" />
              {item.name}
            </motion.button>
          ))}
        </nav>

        <div className="mt-auto p-6 text-gray-500 text-sm border-t border-gray-200">
          © 2025 Admin Dashboard
        </div>
      </motion.aside>

      {/* ---------------- CONTENU PRINCIPAL ---------------- */}
      <motion.main
        animate={{ marginLeft: sidebarOpen ? sidebarWidth : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="flex-1 p-8"
      >
        {/* Bouton pour ouvrir la sidebar si elle est fermée */}
        {!sidebarOpen && (
          <button
            className="fixed top-4 left-4 z-40 p-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg hover:scale-105 transition-transform"
            onClick={() => setSidebarOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        )}

        {/* Titre dynamique */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 flex items-center gap-3"
        >
          {activePage === "Produits" && <CubeIcon className="h-10 w-10 text-indigo-500" />}
          {activePage === "Commandes" && <ShoppingCartIcon className="h-10 w-10 text-indigo-500" />}
          {activePage === "Utilisateurs" && <UsersIcon className="h-10 w-10 text-indigo-500" />}
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent tracking-tight">
            {activePage}
          </h1>
        </motion.div>

        {/* Contenu animé */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100"
          >
            {activePage === "Produits" && <Products />}
            {activePage === "Commandes" && <CommandesAdmin />}
            {activePage === "Utilisateurs" && <Utilisateurs />}
          </motion.div>
        </AnimatePresence>
      </motion.main>
    </div>
  );
};

export default Dashboard;
