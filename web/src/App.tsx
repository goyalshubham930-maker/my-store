import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { CartProvider } from './context/CartContext';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { SellerDashboardPage } from './pages/SellerDashboardPage';

export const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/seller-dashboard" element={<SellerDashboardPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
          </Routes>
        </main>
      </CartProvider>
    </BrowserRouter>
  );
};
