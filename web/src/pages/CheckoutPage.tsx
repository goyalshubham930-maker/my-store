import { FormEvent, useState } from 'react';
import { useCart } from '../context/CartContext';
import { placeOrder } from '../services/firebase';

export const CheckoutPage = () => {
  const { items, removeFromCart, totalPrice, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  const submitOrder = async (event: FormEvent) => {
    event.preventDefault();
    await placeOrder({
      customerName,
      customerPhone,
      address,
      items: items.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
        title: item.product.title,
        price: item.product.price,
      })),
      total: totalPrice,
      status: 'placed',
      createdAt: new Date().toISOString(),
    });
    clearCart();
    setMessage('Order placed successfully. Vendor can track this in Firebase orders collection.');
  };

  return (
    <section className="checkout">
      <h2>Secure checkout</h2>
      <ul>
        {items.map((item) => (
          <li key={item.product.id}>
            {item.product.title} x {item.quantity} — ₹{item.product.price * item.quantity}
            <button onClick={() => removeFromCart(item.product.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <h3>Total: ₹{totalPrice}</h3>
      <form onSubmit={submitOrder} className="checkout-form">
        <input required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Name" />
        <input required value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="Phone" />
        <textarea required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Delivery address" />
        <button type="submit" disabled={items.length === 0}>Place order</button>
      </form>
      {message && <p>{message}</p>}
    </section>
  );
};
