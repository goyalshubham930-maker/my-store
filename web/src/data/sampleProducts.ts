import type { Product } from '../types';

export const sampleProducts: Product[] = [
  {
    id: 'spk1',
    title: 'Noise Cancelling Headphones',
    category: 'Electronics',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
    description: 'Wireless headphones with 30-hour battery and deep bass.',
    sellerId: 'default-seller',
    stock: 32,
    rating: 4.5,
  },
  {
    id: 'spk2',
    title: 'Men Running Shoes',
    category: 'Fashion',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    description: 'Ultra-lightweight comfort shoes for daily training.',
    sellerId: 'default-seller',
    stock: 14,
    rating: 4.2,
  },
  {
    id: 'spk3',
    title: 'Smart LED TV 43 inch',
    category: 'Home Appliances',
    price: 24999,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500',
    description: '4K smart TV with voice assistant and HDR display.',
    sellerId: 'default-seller',
    stock: 7,
    rating: 4.7,
  },
];
