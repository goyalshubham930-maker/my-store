export type UserRole = 'customer' | 'vendor' | 'admin';

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  token: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  icon?: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  brand: string;
  sellingPrice: number;
  mrp: number;
  stockQuantity: number;
  unit: string;
  image: string;
  isFeatured: boolean;
}
