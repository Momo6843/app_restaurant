import prisma from '../prisma.js';

// ✅ GET /orders — récupérer toutes les commandes avec pagination et filtre
export const getOrders = async (req, res) => {
  try {
    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    // Filtre optionnel par status
    const status = req.query.status || undefined;

    const orders = await prisma.order.findMany({
      skip: (page - 1) * limit,
      take: limit,
      where: status ? { status } : {},
      include: {
        orderProducts: {
          include: {
            product: true
          }
        }
      },
      orderBy: { createdAt: 'desc' } // les plus récents en premier
    });

    const total = await prisma.order.count({
      where: status ? { status } : {}
    });

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: orders
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ POST /orders — créer une nouvelle commande
export const createOrder = async (req, res) => {
  const { products, type } = req.body; // ex: type = "à emporter" ou "sur place"

  try {
    if (!products || products.length === 0) {
      return res.status(400).json({ error: "La commande doit contenir au moins un produit." });
    }

    // Vérification des produits et calcul du total
    const productIds = products.map(p => p.productId);
    const existingProducts = await prisma.product.findMany({
      where: { id: { in: productIds } }
    });

    if (existingProducts.length !== products.length) {
      return res.status(400).json({ error: "Certains produits sont introuvables." });
    }

    let total = 0;
    for (const p of products) {
      const prod = existingProducts.find(ep => ep.id === p.productId);
      total += prod.price * p.quantity;
    }

    // Création de la commande
    const order = await prisma.order.create({
      data: {
        total,
        type: type || "sur place",
        userId: req.user?.id || 1, // à adapter si authentification
        orderProducts: {
          create: products.map(p => ({
            productId: p.productId,
            quantity: p.quantity
          }))
        }
      },
      include: {
        orderProducts: {
          include: { product: true }
        }
      }
    });

    res.status(201).json(order);
  } catch (err) {
    console.error("❌ Erreur création commande :", err);
    res.status(500).json({ error: err.message });
  }
};
