import React from 'react';
import { motion } from 'motion/react';
import { X, ArrowLeft, Check, Minus } from 'lucide-react';
import { Product } from '../types';

interface CompareViewProps {
  products: Product[];
  onBack: () => void;
  onRemoveFromCompare: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function CompareView({
  products,
  onBack,
  onRemoveFromCompare,
  onAddToCart
}: CompareViewProps) {
  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-luxury-bg flex flex-col items-center justify-center p-8">
        <h2 className="text-2xl font-serif text-zinc-300 mb-4 tracking-wider uppercase">Comparison Empty</h2>
        <p className="text-zinc-500 mb-8 font-light text-center">You haven't selected any models to compare.</p>
        <button
          onClick={onBack}
          className="border border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-black transition px-6 py-2 uppercase tracking-widest text-xs"
        >
          Return to Collection
        </button>
      </div>
    );
  }

  // Get all unique spec labels from the selected products
  const allSpecLabels = Array.from(
    new Set(products.flatMap((p) => p.specs.map((s) => s.label)))
  );

  return (
    <div className="min-h-screen bg-luxury-bg pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-zinc-400 hover:text-gold-primary transition mb-4 text-xs tracking-widest uppercase"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <h1 className="text-3xl sm:text-4xl font-serif text-zinc-100 uppercase tracking-widest">
              Model Comparison
            </h1>
          </div>
        </div>

        <div className="overflow-x-auto scrollbar-thin pb-8">
          <div className="min-w-[800px] flex">
            {/* Left Header Column for Spec Names */}
            <div className="w-48 shrink-0 flex flex-col pt-[300px]">
              <div className="font-serif text-gold-primary uppercase tracking-widest text-sm mb-4 border-b border-zinc-800 pb-2">
                Specifications
              </div>
              <div className="space-y-4">
                <div className="text-zinc-400 text-xs tracking-wider uppercase h-10 flex items-center">Price</div>
                <div className="text-zinc-400 text-xs tracking-wider uppercase h-10 flex items-center">Capacity</div>
                <div className="text-zinc-400 text-xs tracking-wider uppercase h-10 flex items-center">Wood Type</div>
                <div className="text-zinc-400 text-xs tracking-wider uppercase h-10 flex items-center">Biometric</div>
                <div className="text-zinc-400 text-xs tracking-wider uppercase h-10 flex items-center">LED Illumination</div>
                <div className="text-zinc-400 text-xs tracking-wider uppercase h-10 flex items-center">Silent Motor</div>
                <div className="text-zinc-400 text-xs tracking-wider uppercase h-10 flex items-center">Warranty</div>
                {allSpecLabels.map((label) => (
                  <div key={label} className="text-zinc-400 text-xs tracking-wider uppercase min-h-[40px] flex items-center pr-4">
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Product Columns */}
            <div className="flex flex-1 gap-6">
              {products.map((product) => (
                <div key={product.id} className="flex-1 min-w-[250px] relative">
                  <button 
                    onClick={() => onRemoveFromCompare(product.id)}
                    className="absolute top-0 right-0 z-10 bg-zinc-900/80 hover:bg-red-900/80 text-zinc-400 hover:text-white p-2 rounded-bl-lg transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="h-[280px] bg-zinc-950 flex flex-col items-center p-6 border border-zinc-900 rounded-t-lg mb-4">
                    <img src={product.image} alt={product.name} className="h-32 object-contain mb-4" />
                    <h3 className="font-serif text-center text-sm text-zinc-100 uppercase tracking-widest line-clamp-2 h-10 mb-2">{product.name}</h3>
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="mt-auto w-full border border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-black py-2 text-xs uppercase tracking-widest transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                  
                  <div className="space-y-4 px-4 bg-zinc-950/30 py-4 rounded-b-lg">
                    <div className="text-zinc-200 text-sm font-mono h-10 flex items-center">
                      ${product.price.toLocaleString()}
                    </div>
                    <div className="text-zinc-200 text-sm h-10 flex items-center">
                      {product.capacity} Rotors
                    </div>
                    <div className="text-zinc-200 text-sm h-10 flex items-center">
                      {product.woodType}
                    </div>
                    <div className="text-zinc-200 text-sm h-10 flex items-center">
                      {product.biometric ? <Check className="w-5 h-5 text-gold-primary" /> : <Minus className="w-5 h-5 text-zinc-700" />}
                    </div>
                    <div className="text-zinc-200 text-sm h-10 flex items-center">
                      {product.led ? <Check className="w-5 h-5 text-gold-primary" /> : <Minus className="w-5 h-5 text-zinc-700" />}
                    </div>
                    <div className="text-zinc-200 text-sm h-10 flex items-center">
                      {product.silentMotor ? <Check className="w-5 h-5 text-gold-primary" /> : <Minus className="w-5 h-5 text-zinc-700" />}
                    </div>
                    <div className="text-zinc-200 text-sm h-10 flex items-center">
                      {product.warranty}
                    </div>
                    {allSpecLabels.map((label) => {
                      const spec = product.specs.find(s => s.label === label);
                      return (
                        <div key={label} className="text-zinc-300 text-sm min-h-[40px] flex items-center font-light border-t border-zinc-900/50 pt-2 mt-2">
                          {spec ? spec.value : <Minus className="w-4 h-4 text-zinc-700" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
