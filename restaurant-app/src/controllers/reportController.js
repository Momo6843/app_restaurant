import prisma from "../prisma.js";

// GET /orders/report
export const getOrdersReport = async (req, res) => {
  try {
    // Total CA
    const totalRevenue = await prisma.order.aggregate({
      _sum: { total: true }
    });

    // Nombre de commandes
    const totalOrders = await prisma.order.count();

    // Commandes par status
    const statusStats = await prisma.order.groupBy({
      by: ["status"],
      _count: { status: true }
    });

    // Top produits vendus
    const topProducts = await prisma.orderProduct.groupBy({
      by: ["productId"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5
    });

    // Récupérer noms des produits
    const topProductsWithNames = await Promise.all(
      topProducts.map(async (p) => {
        const prod = await prisma.product.findUnique({ where: { id: p.productId } });
        return { name: prod.name, totalQuantity: p._sum.quantity };
      })
    );

    res.json({
      totalRevenue: totalRevenue._sum.total || 0,
      totalOrders,
      statusStats,
      topProducts: topProductsWithNames
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
