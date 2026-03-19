import { Router } from 'express';
import { getAllOrders, getCustomerOrders, getOrderDetails, getVendorOrders, placeOrder, updateOrderStatus } from '../controllers/orderController';
import { authorize, protect } from '../middleware/authMiddleware';

const router = Router();

router.post('/', protect, authorize('customer'), placeOrder);
router.get('/customer', protect, authorize('customer'), getCustomerOrders);
router.get('/vendor', protect, authorize('vendor', 'admin'), getVendorOrders);
router.get('/admin', protect, authorize('admin'), getAllOrders);
router.get('/:id', protect, getOrderDetails);
router.put('/:id/status', protect, authorize('vendor', 'admin'), updateOrderStatus);

export default router;
