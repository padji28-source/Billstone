/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ListingView from './components/ListingView';
import DetailView from './components/DetailView';
import TpdFinder from './components/TpdFinder';
import Showrooms from './components/Showrooms';
import BillstoneCircle from './components/BillstoneCircle';
import PrivateVaultView from './components/PrivateVaultView';
import CartDrawer from './components/CartDrawer';
import WatchCareChat from './components/WatchCareChat';
import { PRODUCTS } from './data';
import { Product, CartItem, ViewState } from './types';

export default function App() {
  // Navigation View states
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Cart States (Using localStorage for persistent luxurious bag)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('billstone_luxury_bag_data');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync cart storage
  useEffect(() => {
    localStorage.setItem('billstone_luxury_bag_data', JSON.stringify(cart));
  }, [cart]);

  // Scroll to absolute top on view transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedCategory, selectedProductId]);

  // CATEGORY SELECT
  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
    setSelectedProductId(null);
    setCurrentView('listing');
  };

  // PRODUCT SELECT
  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('detail');
  };

  // DISCOVER MORE CALL TO ACTION
  const handleDiscoverMore = () => {
    setSelectedCategory('watch-winder');
    setSelectedProductId(null);
    setCurrentView('listing');
  };

  // CART HANDLERS
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += 1;
        return copy;
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart((prev) => prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item)));
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Find currently selected product object
  const activeProduct = selectedProductId 
    ? PRODUCTS.find((p) => p.id === selectedProductId) 
    : null;

  // Cart Count Badge value
  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-luxury-bg text-zinc-100 selection:bg-gold-primary selection:text-zinc-950">
      
      {/* 1. HEADER (STIKCY) */}
      <Header
        cartCount={cartTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={handleSelectCategory}
        onSelectProduct={handleSelectProduct}
        products={PRODUCTS}
        currentView={currentView}
        onChangeView={(view) => {
          setCurrentView(view);
          setSelectedProductId(null);
          if (view === 'home') {
            setSelectedCategory('all');
          }
        }}
      />

      {/* 2. MAIN WORKSPACE / VIEWS TRANSITION */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <HomeView
                products={PRODUCTS}
                onSelectCategory={handleSelectCategory}
                onSelectProduct={handleSelectProduct}
                onDiscoverMore={handleDiscoverMore}
                onGoToPrivateVault={() => setCurrentView('private-vault')}
              />
            </motion.div>
          )}

          {currentView === 'listing' && (
            <motion.div
              key="listing-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ListingView
                products={PRODUCTS}
                selectedCategory={selectedCategory}
                onSelectCategory={(catId) => setSelectedCategory(catId)}
                onSelectProduct={handleSelectProduct}
              />
            </motion.div>
          )}

          {currentView === 'detail' && activeProduct && (
            <motion.div
              key={`detail-screen-${activeProduct.id}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <DetailView
                product={activeProduct}
                onBack={() => {
                  // Direct back to dynamic list
                  setCurrentView('listing');
                }}
                onAddToCart={handleAddToCart}
                onSelectProduct={handleSelectProduct}
              />
            </motion.div>
          )}

          {currentView === 'tpd-finder' && (
            <motion.div
              key="tpd-finder-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <TpdFinder />
            </motion.div>
          )}

          {currentView === 'showrooms' && (
            <motion.div
              key="showrooms-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <Showrooms />
            </motion.div>
          )}

          {currentView === 'circle' && (
            <motion.div
              key="circle-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <BillstoneCircle onDiscoverMore={handleDiscoverMore} />
            </motion.div>
          )}

          {currentView === 'private-vault' && (
            <motion.div
              key="private-vault-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <PrivateVaultView onBackToHome={() => setCurrentView('home')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. FOOTER */}
      <Footer onChangeView={setCurrentView} />

      {/* 4. SHOPPING BAG DRAWER SLIDE-OUT */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* 5. WATCH CARE FLOATING ASSIStANT & WHATSAPP */}
      <WatchCareChat />
    </div>
  );
}
