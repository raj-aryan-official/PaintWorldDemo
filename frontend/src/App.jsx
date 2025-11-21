import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { CartDrawer } from './components/CartDrawer';
import { Toast } from './components/Toast';
import { useToast } from './hooks/useToast';
import { Home } from './pages/Home';
import { ColorUniverse } from './pages/ColorUniverse';
import { ProductCatalog } from './pages/ProductCatalog';
import { OrderHistory } from './pages/OrderHistory';
import { Account } from './pages/Account';
import { Checkout } from './pages/Checkout';
import './styles/App.css';

function AppContent() {
  const navigate = useNavigate();
  const { toasts, addToast, removeToast } = useToast();
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (item) => {
    const existingItem = cartItems.find(ci => ci._id === item._id);
    if (existingItem) {
      setCartItems(cartItems.map(ci =>
        ci._id === item._id
          ? { ...ci, quantity: (ci.quantity || 1) + 1 }
          : ci
      ));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
    addToast('Item added to cart!', 'success');
  };

  const handleRemoveFromCart = (itemId) => {
    setCartItems(cartItems.filter(item => item._id !== itemId));
    addToast('Item removed from cart', 'info');
  };

  const handleUpdateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      handleRemoveFromCart(itemId);
      return;
    }
    setCartItems(cartItems.map(item =>
      item._id === itemId ? { ...item, quantity } : item
    ));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      addToast('Cart is empty', 'warning');
      return;
    }
    setCartOpen(false);
    navigate('/checkout', { state: { cartItems } });
  };

  return (
    <div className="app-wrapper">
      <Toast toasts={toasts} onRemove={removeToast} />
      <Navigation 
        cartCount={cartItems.length} 
        onCartClick={() => setCartOpen(true)}
      />
      <CartDrawer 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onCheckout={handleCheckout}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
      />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/colors" element={<ColorUniverse />} />
          <Route path="/products" element={<ProductCatalog onAddToCart={handleAddToCart} />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/account" element={<Account />} />
          <Route path="/checkout" element={<Checkout cartItems={cartItems} />} />
          <Route path="/visualizer" element={<Home />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <div className="footer-container">
          <div className="footer-section">
            <h4>About PaintWorld</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#shipping">Shipping Info</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Policies</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#returns">Returns</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#facebook">f</a>
              <a href="#twitter">𝕏</a>
              <a href="#instagram">📷</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 PaintWorld. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
