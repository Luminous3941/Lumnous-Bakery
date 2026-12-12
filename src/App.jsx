import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import CheckOut from './components/CheckOut';
import CartPage from './components/CartPage';
import Header from './components/Header';
import { readCart, saveCart } from './cart';

const App = () => {
  const [cartItems, setCartItems] = useState(readCart);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  return (
    <Router>
      <Header cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<ProductCard setCartItems={setCartItems} />} />
        <Route path="/cart" element={<CartPage cartItems={cartItems} updateCart={setCartItems} />} />
        <Route path="/checkout" element={<CheckOut cartItems={cartItems} onOrderPlaced={() => setCartItems([])} />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
