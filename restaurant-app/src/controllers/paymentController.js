import prisma from '../prisma.js';

// GET /payments
export const getPayments = async (req, res) => {
  try {
    const payments = await prisma.payment.findMany({
      include: { order: { include: { orderProducts: { include: { product: true } } } } }
    });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /payments
export const createPayment = async (req, res) => {
  const { orderId, method, amount } = req.body;

  if (!orderId || !method || !amount) {
    return res.status(400).json({ error: "orderId, method et amount sont requis" });
  }

  try {
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) return res.status(404).json({ error: "Commande introuvable" });

    const payment = await prisma.payment.create({
      data: { orderId, method, amount }
    });

    // Mise à jour du statut de la commande si paiement complet
    if (amount >= order.total) {
      await prisma.order.update({
        where: { id: orderId },
        data: { status: "payé" }
      });
    }

    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
