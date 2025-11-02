import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url"; 
import authRoutes from "./src/routes/authRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import orderRoutes from "./src/routes/orderRoutes.js";
import paymentRoutes from "./src/routes/paymentRoutes.js";
import reportRoutes from "./src/routes/reportRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import invoiceRoutes from "./src/routes/invoiceRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
const dirname = path.resolve();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/invoices", express.static(path.join(__dirname, "invoices")));
app.get("/", (req, res) => {
  res.send("API en ligne 🚀");
});
app.use("/api/auth", authRoutes);
app.use("/api/invoice", invoiceRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use("/api/orders/report", reportRoutes);
app.use("/api/users", userRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur lancé sur le port ${PORT}`);
});
