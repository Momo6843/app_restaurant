import express from "express";
import { getOrdersReport } from "../controllers/reportController.js";
import { auth, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", auth, adminOnly, getOrdersReport);

export default router;
