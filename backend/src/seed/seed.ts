import mongoose from 'mongoose';
import { connectDB } from '../config/db';
import Category from '../models/Category';
import Product from '../models/Product';
import User from '../models/User';
import { createSlug } from '../utils/createSlug';

const categories = ['Fruits','Vegetables','Dairy','Snacks','Beverages','Household','Personal Care','Bakery','Frozen Food','Groceries'];
const units = ['kg', 'ltr', 'pcs', 'pack'];

const run = async () => {
  await connectDB();
  await Promise.all([Category.deleteMany({}), Product.deleteMany({}), User.deleteMany({})]);

  const [, vendor] = await User.create([
    { name: 'Admin User', email: 'admin@quickkart.com', password: 'Admin@123', role: 'admin', phone: '9999990001' },
    { name: 'Vendor User', email: 'vendor@quickkart.com', password: 'Vendor@123', role: 'vendor', phone: '9999990002' },
    { name: 'Customer User', email: 'customer@quickkart.com', password: 'Customer@123', role: 'customer', phone: '9999990003' }
  ]);

  const createdCategories = await Category.create(categories.map((name) => ({ name, slug: createSlug(name), icon: `https://placehold.co/128x128?text=${encodeURIComponent(name)}` })));

  const sampleProducts = Array.from({ length: 36 }).map((_, i) => {
    const category = createdCategories[i % createdCategories.length];
    const mrp = 80 + i * 5;
    const sellingPrice = mrp - ((i % 5) + 1) * 4;
    return {
      name: `${category.name} Item ${i + 1}`,
      slug: createSlug(`${category.name} Item ${i + 1}`),
      description: `Fresh and quality ${category.name.toLowerCase()} product ${i + 1}.`,
      brand: `QuickBrand ${((i % 4) + 1).toString()}`,
      category: category._id,
      subcategory: `${category.name} Essentials`,
      mrp,
      sellingPrice,
      discountPercentage: Math.round(((mrp - sellingPrice) / mrp) * 100),
      stockQuantity: 10 + (i % 30),
      unit: units[i % units.length],
      sku: `QK-SKU-${1000 + i}`,
      image: `https://placehold.co/600x600?text=Product+${i + 1}`,
      images: [`https://placehold.co/600x600?text=Product+${i + 1}+A`, `https://placehold.co/600x600?text=Product+${i + 1}+B`],
      rating: 3.8 + ((i % 12) / 10),
      isFeatured: i % 4 === 0,
      isActive: true,
      vendor: vendor._id,
      popularity: Math.floor(Math.random() * 200)
    };
  });

  await Product.insertMany(sampleProducts);
  console.log('Seed complete');
  await mongoose.connection.close();
};

run().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
