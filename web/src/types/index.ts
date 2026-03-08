export type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  description: string;
  sellerId: string;
  stock: number;
  rating: number;
};

export type Order = {
  id: string;
  customerName: string;
  customerPhone: string;
  address: string;
  items: Array<{ productId: string; quantity: number; title: string; price: number }>;
  total: number;
  status: 'placed' | 'packed' | 'shipped' | 'delivered';
  createdAt: string;
};
