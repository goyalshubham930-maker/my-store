import asyncHandler from 'express-async-handler';
import { Response } from 'express';
import Cart from '../models/Cart';
import Order from '../models/Order';
import Product from '../models/Product';
import { AuthRequest } from '../middleware/authMiddleware';

const generateOrderNumber = () => `QK-${Date.now()}`;

export const placeOrder = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { deliveryAddress, contactNumber, paymentMethod = 'COD' } = req.body;
  const cart = await Cart.findOne({ customer: req.user._id }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error('Cart is empty');
  }

  const items = await Promise.all(
    cart.items.map(async (item: any) => {
      const product = await Product.findById(item.product._id);
      if (!product || product.stockQuantity < item.quantity) {
        throw new Error(`Insufficient stock for ${item.product.name}`);
      }
      product.stockQuantity -= item.quantity;
      product.popularity += item.quantity;
      await product.save();

      return {
        product: product._id,
        quantity: item.quantity,
        unitPrice: product.sellingPrice,
        subtotal: product.sellingPrice * item.quantity,
        vendor: product.vendor
      };
    })
  );

  const subtotal = items.reduce((sum, i) => sum + i.subtotal, 0);
  const deliveryCharges = subtotal > 500 ? 0 : 25;
  const tax = Math.round(subtotal * 0.05);

  const order = await Order.create({
    customer: req.user._id,
    items,
    deliveryCharges,
    tax,
    totalAmount: subtotal + deliveryCharges + tax,
    paymentMethod,
    paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Paid',
    deliveryAddress,
    contactNumber,
    orderNumber: generateOrderNumber()
  });

  cart.items = [];
  await cart.save();

  res.status(201).json(order);
});

export const getCustomerOrders = asyncHandler(async (req: AuthRequest, res: Response) => {
  const orders = await Order.find({ customer: req.user._id }).sort({ createdAt: -1 }).populate('items.product', 'name image');
  res.json(orders);
});

export const getVendorOrders = asyncHandler(async (req: AuthRequest, res: Response) => {
  const orders = await Order.find({ 'items.vendor': req.user._id }).sort({ createdAt: -1 }).populate('customer', 'name email');
  res.json(orders);
});

export const getAllOrders = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const orders = await Order.find().sort({ createdAt: -1 }).populate('customer', 'name email');
  res.json(orders);
});

export const getOrderDetails = asyncHandler(async (req: AuthRequest, res: Response) => {
  const order = await Order.findById(req.params.id).populate('items.product customer', 'name image email');
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  res.json(order);
});

export const updateOrderStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { orderStatus, paymentStatus } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (orderStatus) order.orderStatus = orderStatus;
  if (paymentStatus) order.paymentStatus = paymentStatus;
  await order.save();

  res.json(order);
});
