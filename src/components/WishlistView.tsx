import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface WishlistViewProps {
  products: Product[];
  onBack: () => void;
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (productId: string) => void;
}

export default function WishlistView({
  products,
  onBack,
  onRemoveFromWishlist,
  onAddToCart,
  onSelectProduct
}: WishlistViewProps) {
  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-luxury-bg flex flex-col items-center justify-center p-8">
        <h2 className="text-2xl font-serif text-zinc-300 mb-4 tracking-wider uppercase">My Favorites</h2>
        <p className="text-zinc-500 mb-8 font-light text-center">Your luxury wishlist is currently empty.</p>
        <button
          onClick={onBack}
          className="border border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-black transition px-6 py-2 uppercase tracking-widest text-xs"
        >
          Discover Collections
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-bg pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12 border-b border-zinc-900 pb-6">
          <div>
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-zinc-400 hover:text-gold-primary transition mb-4 text-xs tracking-widest uppercase"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <h1 className="text-3xl sm:text-4xl font-serif text-zinc-100 uppercase tracking-widest">
              My Favorites
            </h1>
            <p className="text-zinc-500 mt-2 font-light text-sm">Curated selections awaiting your collection.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {products.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-zinc-950/50 border border-zinc-900 hover:border-gold-primary/30 transition-colors rounded-lg overflow-hidden flex flex-col"
              >
                <div className="relative aspect-square p-6 bg-black flex items-center justify-center group cursor-pointer" onClick={() => onSelectProduct(product.id)}>
                  <img src={product.image} alt={product.name} className="object-contain max-h-[90%] max-w-[90%] transition-transform duration-500 group-hover:scale-105" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFromWishlist(product.id);
                    }}
                    className="absolute top-3 right-3 bg-zinc-900/80 hover:bg-red-900/80 text-zinc-400 hover:text-white p-2 rounded-full transition opacity-0 group-hover:opacity-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-serif text-zinc-200 text-sm tracking-wider uppercase line-clamp-2 mb-2 flex-1 cursor-pointer hover:text-gold-primary transition-colors" onClick={() => onSelectProduct(product.id)}>
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-4 border-t border-zinc-900/50 pt-4">
                    <span className="font-mono text-gold-primary text-sm">${product.price.toLocaleString()}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      className="bg-zinc-900 hover:bg-gold-primary hover:text-black text-zinc-300 p-2 rounded transition"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
