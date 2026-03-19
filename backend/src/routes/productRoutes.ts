import { Router } from 'express';
import { createProduct, deleteProduct, getFeaturedProducts, getProductById, getProducts, getProductsByCategory, searchProducts, updateProduct } from '../controllers/productController';
import { authorize, protect } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getProducts);
router.get('/featured/list', getFeaturedProducts);
router.get('/search', searchProducts);
router.get('/category/:categoryId', getProductsByCategory);
router.get('/:id', getProductById);
router.post('/', protect, authorize('admin', 'vendor'), createProduct);
router.put('/:id', protect, authorize('admin', 'vendor'), updateProduct);
router.delete('/:id', protect, authorize('admin', 'vendor'), deleteProduct);

export default router;
