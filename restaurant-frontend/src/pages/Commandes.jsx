import { useEffect, useState } from "react";
import { fetchProducts, createOrder, fetchInvoice } from "../api/api";

export default function CommandesEmploye() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState(""); // nouvel état pour la recherche
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProducts().then((res) => {
      setProducts(res.data || []);
    });
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  

  const handleOrder = async () => {
    if (cart.length === 0) {
      alert("Votre panier est vide !");
      return;
    }

    try {
      // Préparer les données de la commande
      const orderData = {
        products: cart.map((p) => ({ productId: p.id, quantity: p.quantity })),
        total: cart.reduce((sum, p) => sum + p.price * p.quantity, 0),
        type: "sur place",
      };

      // 1️⃣ Créer la commande
      const resOrder = await createOrder(orderData, token);

      // Vider le panier après la commande
      setCart([]);
      alert("✅ Commande enregistrée !");

      // 2️⃣ Générer la facture via la route backend
      // ⚠️ Utiliser l'URL complète du backend pour éviter l'erreur React Router
      const invoiceRes = await fetchInvoice(resOrder.id, token);
      if (invoiceRes?.path) {
        window.open(`http://localhost:5000${invoiceRes.path}`, "_blank");
      } else {
        alert("⚠️ Facture introuvable");
      }
    } catch (err) {
      console.error("Erreur lors de la commande ou génération de facture :", err);
      alert("❌ Une erreur est survenue. Vérifiez la console.");
    }
  };



  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

  // Filtrer les produits selon la recherche
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-2 gap-6 p-6">
      {/* Liste des produits */}
      <div>
        <h2 className="text-xl font-bold mb-4">🛍 Produits</h2>

        {/* Barre de recherche */}
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mb-4 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.length === 0 && (
            <p className="text-gray-500 col-span-2 text-center">
              Aucun produit trouvé
            </p>
          )}
          {filteredProducts.map((p) => (
            <button
              key={p.id}
              onClick={() => addToCart(p)}
              className="border p-3 rounded hover:bg-gray-100"
            >
              <div className="font-semibold">{p.name}</div>
              <div>{p.price.toFixed(2)} €</div>
            </button>
          ))}
        </div>
      </div>

      {/* Ticket */}
      <div>
        <h2 className="text-xl font-bold mb-4">🧾 Billet</h2>
        <div className="bg-white rounded shadow p-4 mb-4">
          {cart.length === 0 && (
            <p className="text-gray-500 text-center">Votre panier est vide</p>
          )}
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center py-1 border-b"
            >
              <span>
                {item.name} x{item.quantity}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="px-2 bg-red-500 text-white rounded"
                >
                  −
                </button>
                <span>{(item.price * item.quantity).toFixed(2)} €</span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="px-2 bg-green-500 text-white rounded"
                >
                  +
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-2 bg-gray-300 text-black rounded"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
          <div className="font-bold mt-2 text-right">
            Prix total : {total.toFixed(2)} €
          </div>
        </div>
        <button
          onClick={handleOrder}
          className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700"
        >
          Valider la commande
        </button>
      </div>
    </div>
  );
}
