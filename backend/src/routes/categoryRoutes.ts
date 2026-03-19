import { Router } from 'express';
import { createCategory, deleteCategory, getCategories, getCategoryById, updateCategory } from '../controllers/categoryController';
import { authorize, protect } from '../middleware/authMiddleware';

const router = Router();

router.route('/').get(getCategories).post(protect, authorize('admin', 'vendor'), createCategory);
router.route('/:id').get(getCategoryById).put(protect, authorize('admin', 'vendor'), updateCategory).delete(protect, authorize('admin'), deleteCategory);

export default router;
