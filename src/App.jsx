import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import Products from './components/Products';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Cart from './components/Cart';
import './index.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // ➕ Add to Cart (from my logic)
  const addToCart = (product) => {
    setCartOpen(true);

    setCartItems(prev => {
      const exists = prev.find(item => item.id === product.id);

      if (exists) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // 🔄 Update Qty
  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeItem(id);
    } else {
      setCartItems(prev =>
        prev.map(item =>
          item.id === id ? { ...item, qty } : item
        )
      );
    }
  };

  // ❌ Remove Item
  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // 🧹 Clear Cart (after payment)
  const clearCart = () => {
    setCartItems([]);
  };

  // 🛒 Total count (correct one)
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      {/* ✅ Your Website Sections */}
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <Hero />
      <Stats />
      <Features />
      <Products onAddToCart={addToCart} />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />

      {/* ✅ Cart Drawer */}
      {cartOpen && (
        <Cart
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdate={updateQty}
          onRemove={removeItem}
          onClearCart={clearCart}
        />
      )}
    </>
  );
}

export default App;