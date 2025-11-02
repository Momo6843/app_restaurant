export const validateOrder = (req, res, next) => {
  const { products } = req.body;

  if (!products || !Array.isArray(products) || products.length === 0) {
    return res.status(400).json({ error: "Products doit être un tableau non vide" });
  }

  for (const item of products) {
    if (!item.productId || typeof item.quantity !== "number" || item.quantity <= 0) {
      return res.status(400).json({ error: "Chaque produit doit avoir productId et quantity positif" });
    }
  }

  next();
};
