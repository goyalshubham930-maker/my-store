import asyncHandler from 'express-async-handler';
import { Response } from 'express';
import Cart from '../models/Cart';
import Product from '../models/Product';
import { AuthRequest } from '../middleware/authMiddleware';

const getOrCreateCart = async (customerId: string) => {
  let cart = await Cart.findOne({ customer: customerId }).populate('items.product');
  if (!cart) cart = await Cart.create({ customer: customerId, items: [] });
  return cart;
};

export const getCart = asyncHandler(async (req: AuthRequest, res: Response) => {
  const cart = await getOrCreateCart(String(req.user._id));
  res.json(cart);
});

export const addToCart = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product || !product.isActive) {
    res.status(404);
    throw new Error('Product unavailable');
  }

  const cart = await getOrCreateCart(String(req.user._id));
  const item = cart.items.find((entry) => String(entry.product) === productId);

  if (item) item.quantity += quantity;
  else cart.items.push({ product: product._id as any, quantity, unitPrice: product.sellingPrice });

  await cart.save();
  await cart.populate('items.product');
  res.json(cart);
});

export const updateCartItem = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { itemId } = req.params;
  const { quantity } = req.body;

  const cart = await getOrCreateCart(String(req.user._id));
  const item = cart.items.id(itemId);
  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  item.quantity = Math.max(1, quantity);
  await cart.save();
  res.json(cart);
});

export const removeCartItem = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { itemId } = req.params;
  const cart = await getOrCreateCart(String(req.user._id));

  cart.items = cart.items.filter((item: any) => String(item._id) !== itemId) as any;
  await cart.save();
  res.json(cart);
});
