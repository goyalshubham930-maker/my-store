import asyncHandler from 'express-async-handler';
import { Request, Response } from 'express';
import Category from '../models/Category';
import { createSlug } from '../utils/createSlug';

export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const { name, icon } = req.body;
  const category = await Category.create({ name, icon, slug: createSlug(name) });
  res.status(201).json(category);
});

export const getCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = await Category.find().sort({ createdAt: -1 });
  res.json(categories);
});

export const getCategoryById = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  res.json(category);
});

export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }

  category.name = req.body.name ?? category.name;
  category.slug = req.body.name ? createSlug(req.body.name) : category.slug;
  category.icon = req.body.icon ?? category.icon;
  category.isActive = req.body.isActive ?? category.isActive;
  await category.save();

  res.json(category);
});

export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: 'Category removed' });
});
