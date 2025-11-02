import prisma from '../prisma.js';

// GET /products?page=1&limit=10&category=Boissons
export const getProducts = async (req, res) => {
  try {
    // Récupération des paramètres de query pour pagination et filtrage
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const category = req.query.category || undefined;

    const products = await prisma.product.findMany({
      skip: (page - 1) * limit,
      take: limit,
      where: category ? { category } : {},
      orderBy: { createdAt: 'desc' } // optionnel, plus récent d'abord
    });

    // Optionnel : envoyer aussi le total pour le front
    const total = await prisma.product.count({
      where: category ? { category } : {}
    });

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: products
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /products
export const createProduct = async (req, res) => {
  const { name, price, category } = req.body;
  try {
    const product = await prisma.product.create({ data: { name, price, category } });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /products/:id
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, category } = req.body;
  try {
    const existing = await prisma.product.findUnique({ where: { id: parseInt(id) } });
    if (!existing) return res.status(404).json({ error: "Produit introuvable" });

    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data: { name, price, category }
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /products/:id
export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const productId = parseInt(id);

    const existing = await prisma.product.findUnique({ where: { id: productId } });
    if (!existing) return res.status(404).json({ error: "Produit introuvable" });

    // Supprimer toutes les références dans orderProducts
    await prisma.orderProduct.deleteMany({
      where: { productId },
    });

    // Supprimer le produit
    await prisma.product.delete({ where: { id: productId } });

    res.json({ message: 'Produit et ses références dans les commandes ont été supprimés' });
  } catch (err) {
    console.error("Erreur suppression produit :", err);
    res.status(500).json({ error: "Erreur serveur lors de la suppression du produit" });
  }
};

