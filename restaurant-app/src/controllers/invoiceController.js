// src/controllers/invoiceController.js
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import prisma from "../prisma.js";

export const generateInvoice = async (req, res) => {
  const { orderId } = req.params;

  try {
    const order = await prisma.order.findUnique({
      where: { id: parseInt(orderId) },
      include: { orderProducts: { include: { product: true } } },
    });

    if (!order) return res.status(404).json({ error: "Commande introuvable" });

    const doc = new PDFDocument();
    const invoiceDir = path.join("invoices");
    if (!fs.existsSync(invoiceDir)) fs.mkdirSync(invoiceDir);

    const invoicePath = path.join(invoiceDir, `facture_${order.id}.pdf`);
    const writeStream = fs.createWriteStream(invoicePath);
    doc.pipe(writeStream);

    doc.fontSize(20).text("Facture - Resto", { align: "center" });
    doc.moveDown();
    doc.fontSize(12).text(`Numéro de commande : ${order.id}`);
    doc.text(`Date : ${new Date(order.createdAt).toLocaleString()}`);
    doc.text(`Type : ${order.type}`);
    doc.text(`Total : ${order.total.toFixed(2)} €`);
    doc.moveDown();

    doc.text("Produits :");
    order.orderProducts.forEach((item) => {
      doc.text(
        `${item.product.name} x${item.quantity} — ${(item.product.price * item.quantity).toFixed(2)} €`
      );
    });

    doc.end();

    writeStream.on("finish", () => {
      res.json({ message: "Facture générée", path: `/invoices/facture_${order.id}.pdf` });
    });
  } catch (err) {
    console.error("❌ Erreur génération facture :", err);
    res.status(500).json({ error: err.message });
  }
};
