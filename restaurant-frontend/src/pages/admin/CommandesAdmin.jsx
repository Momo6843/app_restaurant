import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { fetchOrders, fetchPayments } from "../../api/api";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";

const CommandesAdmin = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadOrders = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Veuillez vous connecter");
        navigate("/login");
        return;
      }

      const [orderResponse, paymentResponse] = await Promise.all([
        fetchOrders(token),
        fetchPayments(token),
      ]);
      console.log("Réponse de fetchOrders :", orderResponse);
      console.log("Réponse de fetchPayments :", paymentResponse);

      const ordersData = Array.isArray(orderResponse.data) ? orderResponse.data : [];
      const paymentsData = Array.isArray(paymentResponse) ? paymentResponse : [];

      const ordersWithPayments = ordersData.map((order) => ({
        ...order,
        payment: paymentsData.find((p) => p.orderId === order.id)?.method || "Non payé",
        orderProducts: Array.isArray(order.orderProducts) ? order.orderProducts : [],
      }));

      setOrders(ordersWithPayments);
    } catch (err) {
      setError(err.response?.data?.msg || "Erreur lors du chargement des commandes");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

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
      <div className="flex items-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent flex items-center">
          <ShoppingCartIcon className="h-10 w-10 mr-3" /> Commandes
        </h1>
      </div>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500 text-lg font-medium bg-gray-100 p-4 rounded-xl">
          Aucune commande trouvée
        </p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence>
            {orders.map((o) => (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <h3 className="font-bold text-xl text-gray-800 mb-3">
                  Commande #{o.id}
                </h3>
                <div className="space-y-2">
                  <p className="text-gray-600">
                    <span className="font-semibold">Type:</span> {o.type}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Mode de paiement:</span>{" "}
                    {o.payment}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Total:</span>{" "}
                    {o.total.toFixed(2)} €
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Date:</span>{" "}
                    {new Date(o.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="mt-4">
                  <h4 className="font-semibold text-gray-700">Produits :</h4>
                  {o.orderProducts.length === 0 ? (
                    <p className="text-gray-500 text-sm">Aucun produit</p>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {o.orderProducts.map((item, i) => (
                        <li
                          key={i}
                          className="flex justify-between items-center bg-gray-50 p-2 rounded-lg"
                        >
                          <span>
                            {item.product?.name || "Produit inconnu"} (x
                            {item.quantity})
                          </span>
                          <span className="text-primary font-semibold">
                            {(item.product?.price * item.quantity).toFixed(2)} €
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default CommandesAdmin;