import { Router } from 'express';
import { getAllUsers, getUserById, toggleBlockUser, updateUser } from '../controllers/userController';
import { authorize, protect } from '../middleware/authMiddleware';

const router = Router();

router.use(protect, authorize('admin'));
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.patch('/:id/block-toggle', toggleBlockUser);

export default router;
