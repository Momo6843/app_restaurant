import express from 'express';
import { auth, adminOnly } from '../middlewares/authMiddleware.js';
import { getPayments, createPayment } from '../controllers/paymentController.js';

const router = express.Router();

router.get('/', auth, adminOnly, getPayments);   // admin seulement
router.post('/', auth, createPayment);           // tout employé peut enregistrer un paiement

export default router;
