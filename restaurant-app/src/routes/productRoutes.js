import express from 'express';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import { auth, adminOnly } from '../middlewares/authMiddleware.js';
import { validateProduct } from '../middlewares/validateProduct.js';

const router = express.Router();

router.get('/', getProducts); // public
router.post('/', auth, adminOnly, validateProduct, createProduct); // admin
router.put('/:id', auth, adminOnly, validateProduct, updateProduct); // admin
router.delete('/:id', auth, adminOnly, deleteProduct); // admin

export default router;
