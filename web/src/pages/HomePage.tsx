import { useEffect, useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { sampleProducts } from '../data/sampleProducts';
import { watchProducts } from '../services/firebase';
import type { Product } from '../types';

export const HomePage = () => {
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    const unsubscribe = watchProducts((cloudProducts) => {
      if (cloudProducts.length > 0) {
        setProducts(cloudProducts);
      }
    });
    return () => unsubscribe();
  }, []);

  const filtered = useMemo(
    () => products.filter((item) => item.title.toLowerCase().includes(search.toLowerCase())),
    [products, search],
  );

  return (
    <section>
      <div className="hero">
        <h1>Flipkart-like shopping experience for web + mobile</h1>
        <input
          placeholder="Search products"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div className="grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addToCart} />
        ))}
      </div>
    </section>
  );
};
