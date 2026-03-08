import { FormEvent, useEffect, useState } from 'react';
import { sampleProducts } from '../data/sampleProducts';
import { removeProduct, saveProduct, watchProducts } from '../services/firebase';
import type { Product } from '../types';

const emptyForm: Product = {
  id: '',
  title: '',
  category: '',
  price: 0,
  image: '',
  description: '',
  sellerId: 'default-seller',
  stock: 1,
  rating: 4,
};

export const SellerDashboardPage = () => {
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [form, setForm] = useState<Product>(emptyForm);

  useEffect(() => {
    const unsubscribe = watchProducts((cloudProducts) => {
      if (cloudProducts.length > 0) {
        setProducts(cloudProducts);
      }
    });
    return () => unsubscribe();
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const payload = {
      ...form,
      id: form.id || `p-${Date.now()}`,
      price: Number(form.price),
      stock: Number(form.stock),
      rating: Number(form.rating),
    };
    await saveProduct(payload);
    setForm(emptyForm);
  };

  return (
    <section className="dashboard-layout">
      <form className="seller-form" onSubmit={submit}>
        <h2>Seller control panel</h2>
        <p>Add or edit products that are instantly visible to customers.</p>
        {['id', 'title', 'category', 'image', 'description', 'sellerId'].map((field) => (
          <input
            key={field}
            value={String(form[field as keyof Product])}
            placeholder={field}
            onChange={(event) => setForm({ ...form, [field]: event.target.value })}
          />
        ))}
        <input
          type="number"
          value={form.price}
          placeholder="price"
          onChange={(event) => setForm({ ...form, price: Number(event.target.value) })}
        />
        <input
          type="number"
          value={form.stock}
          placeholder="stock"
          onChange={(event) => setForm({ ...form, stock: Number(event.target.value) })}
        />
        <input
          type="number"
          step="0.1"
          value={form.rating}
          placeholder="rating"
          onChange={(event) => setForm({ ...form, rating: Number(event.target.value) })}
        />
        <button type="submit">Save product</button>
      </form>
      <div className="seller-list">
        {products.map((product) => (
          <article key={product.id} className="seller-item">
            <div>
              <strong>{product.title}</strong>
              <p>
                ₹{product.price} • Stock {product.stock}
              </p>
            </div>
            <div>
              <button onClick={() => setForm(product)}>Edit</button>
              <button onClick={() => removeProduct(product.id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
