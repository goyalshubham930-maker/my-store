import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Navbar = () => {
  const { items } = useCart();

  return (
    <header className="topbar">
      <Link to="/" className="brand">
        ShopKart Pro
      </Link>
      <nav>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/seller-dashboard">Seller Dashboard</NavLink>
        <NavLink to="/checkout">Checkout ({items.length})</NavLink>
      </nav>
    </header>
  );
};
