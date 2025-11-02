export const validateProduct = (req, res, next) => {
  const { name, price, category } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ error: "Name, price et category sont requis" });
  }

  if (typeof price !== "number" || price <= 0) {
    return res.status(400).json({ error: "Price doit être un nombre positif" });
  }

  next();
};
