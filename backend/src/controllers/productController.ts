import asyncHandler from 'express-async-handler';
import { Request, Response } from 'express';
import Product from '../models/Product';
import { AuthRequest } from '../middleware/authMiddleware';
import { createSlug } from '../utils/createSlug';

const getProductFilter = (req: Request) => {
  const filter: Record<string, any> = { isActive: true };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.search) filter.name = { $regex: req.query.search as string, $options: 'i' };
  return filter;
};

export const createProduct = asyncHandler(async (req: AuthRequest, res: Response) => {
  const payload = req.body;
  const product = await Product.create({
    ...payload,
    slug: createSlug(payload.name),
    vendor: req.user._id,
    discountPercentage: payload.discountPercentage ?? Math.max(0, Math.round(((payload.mrp - payload.sellingPrice) / payload.mrp) * 100))
  });
  res.status(201).json(product);
});

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const sortMap: Record<string, any> = {
    price_asc: { sellingPrice: 1 },
    price_desc: { sellingPrice: -1 },
    popularity: { popularity: -1 },
    newest: { createdAt: -1 }
  };
  const products = await Product.find(getProductFilter(req))
    .populate('category', 'name slug')
    .sort(sortMap[(req.query.sort as string) || 'newest']);
  res.json(products);
});

export const getFeaturedProducts = asyncHandler(async (_req: Request, res: Response) => {
  const products = await Product.find({ isFeatured: true, isActive: true }).limit(20);
  res.json(products);
});

export const getProductsByCategory = asyncHandler(async (req: Request, res: Response) => {
  const products = await Product.find({ category: req.params.categoryId, isActive: true });
  res.json(products);
});

export const getProductById = asyncHandler(async (req: Request, res: Response) => {
  const product = await Product.findById(req.params.id).populate('category vendor', 'name');
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
});

export const updateProduct = asyncHandler(async (req: AuthRequest, res: Response) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (req.user.role === 'vendor' && String(product.vendor) !== String(req.user._id)) {
    res.status(403);
    throw new Error('Cannot update this product');
  }

  Object.assign(product, req.body);
  if (req.body.name) product.slug = createSlug(req.body.name);
  await product.save();
  res.json(product);
});

export const deleteProduct = asyncHandler(async (req: AuthRequest, res: Response) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (req.user.role === 'vendor' && String(product.vendor) !== String(req.user._id)) {
    res.status(403);
    throw new Error('Cannot delete this product');
  }

  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product removed' });
});

export const searchProducts = asyncHandler(async (req: Request, res: Response) => {
  const q = (req.query.q as string) || '';
  const results = await Product.find({
    isActive: true,
    $or: [{ name: { $regex: q, $options: 'i' } }, { brand: { $regex: q, $options: 'i' } }, { sku: { $regex: q, $options: 'i' } }]
  });
  res.json(results);
});
