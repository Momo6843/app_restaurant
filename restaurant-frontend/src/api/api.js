import axios from "axios";

// ⚠️ Assure-toi que le backend tourne bien sur ce port :
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Intercepteur pour gérer les erreurs globales
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Rediriger vers la page de connexion si non autorisé
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ======================= AUTH =========================
export const loginUser = async (email, password) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
};

export const registerUser = async (userData) => {
  const res = await api.post("/auth/register", userData);
  return res.data;
};

// ======================= PRODUITS ======================
export const fetchProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

export const createProduct = async (productData, token) => {
  const res = await api.post("/products", productData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateProduct = async (id, productData, token) => {
  const res = await api.put(`/products/${id}`, productData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const deleteProduct = async (id, token) => {
  const res = await api.delete(`/products/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// ======================= COMMANDES ======================
export const fetchOrders = async (token) => {
  const res = await api.get("/orders", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const createOrder = async (orderData, token) => {
  const res = await api.post("/orders", orderData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
// ======================= FACTURE ======================
export const fetchInvoice = async (orderId, token) => {
  const res = await api.get(`/invoice/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// ======================= PAIEMENTS ======================
export const fetchPayments = async (token) => {
  const res = await api.get("/payments", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const createPayment = async (paymentData, token) => {
  const res = await api.post("/payments", paymentData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// ======================= RAPPORTS ======================
export const fetchOrdersReport = async (token) => {
  const res = await api.get("/orders/report", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export default api;