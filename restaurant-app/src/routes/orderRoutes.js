import express from 'express';
import { getOrders, createOrder } from '../controllers/orderController.js';
import { auth, adminOnly } from '../middlewares/authMiddleware.js';
import { validateOrder } from '../middlewares/validateOrder.js';

const router = express.Router();

router.get('/', auth, adminOnly, getOrders); // admin
router.post('/', auth, validateOrder, createOrder); // tous les utilisateurs

export default router;
