import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, ShoppingCart, Fingerprint, Lightbulb, Settings, 
  ChevronDown, ChevronUp, Check, ShieldCheck, Heart, 
  Award, RefreshCw, Cpu, Star, Zap, Ruler, Sparkles,
  ShoppingBag, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface DetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct?: (productId: string) => void;
}

export default function DetailView({
  product,
  onBack,
  onAddToCart,
  onSelectProduct
}: DetailViewProps) {
  
  // Ref and scroll for "Something Else You Might Like"
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Filter out current product for related recommendations
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id);

  // Interactive gallery slide
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Accordion open/close states
  const [isSpecsOpen, setIsSpecsOpen] = useState(true);
  const [isWarrantyOpen, setIsWarrantyOpen] = useState(false);

  // Custom states matching watch winder reference features
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isRotating, setIsRotating] = useState(true);
  const [isLedLighted, setIsLedLighted] = useState(true);
  
  // Custom interactive styling selector
  const [customFinish, setCustomFinish] = useState<string>(product.woodType || 'Ebony Wood Veneer');

  const handleAddToCartClick = () => {
    onAddToCart(product);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
    }, 3000);
  };

  const getSeriesName = (name: string) => {
    if (name.includes('Enigma')) return 'Enigma Flagship Series';
    if (name.includes('Avanti')) return 'Avanti Master Series';
    if (name.includes('Gatsby')) return 'Gatsby Art Deco Series';
    return 'Collector Bespoke Series';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05
      }
    }
  };

  const itemLeftVariants = {
    hidden: { opacity: 0, x: -40, scale: 0.98 },
    show: { 
      opacity: 1, 
      x: 0, 
      scale: 1, 
      transition: { type: "spring", stiffness: 90, damping: 15 } 
    }
  };

  const itemRightVariants = {
    hidden: { opacity: 0, x: 40 },
    show: { 
      opacity: 1, 
      x: 0, 
      transition: { type: "spring", stiffness: 90, damping: 15 } 
    }
  };

  const itemUpVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 14 } 
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit="hidden"
      id="detail-view" 
      className="bg-luxury-bg min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* 1. BREADCRUMBS & NAVIGATION BAR */}
      <motion.div variants={itemUpVariants} className="flex items-center justify-between pb-6 border-b border-zinc-900 mb-8 sm:mb-12">
        <button
          id="detail-back-btn"
          onClick={onBack}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-gold-primary hover:border-gold-primary transition-all duration-300"
          aria-label="Back to Catalog"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="text-center">
          <span className="font-display text-xs uppercase tracking-[0.2em] text-[#cfaf70] block font-light">
            {getSeriesName(product.name)}
          </span>
          <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">
            Professional Watch Calibrator
          </span>
        </div>
        <button
          id="wishlist-detail-btn"
          onClick={() => setIsWishlisted(!isWishlisted)}
          className={`flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900 border border-zinc-850 transition-all duration-300 ${isWishlisted ? 'text-red-500 border-red-500/30' : 'text-zinc-500 hover:text-zinc-200'}`}
          aria-label="Wishlist Item"
        >
          <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </motion.div>

      {/* 2. CORE LAYOUT SPLIT: GALLERY & SELECTION DETAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-20">
        
        {/* GALLERY VIEWER COLUMN (5 cols) */}
        <motion.div variants={itemLeftVariants} className="lg:col-span-6 space-y-6">
          <div className="relative aspect-square w-full rounded-2xl bg-gradient-to-b from-[#111111] to-[#040404] flex items-center justify-center p-8 sm:p-12 border border-zinc-900 overflow-hidden group shadow-2xl">
            {/* LED Glow Backdrop effect */}
            <AnimatePresence>
              {isLedLighted && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.35 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-radial from-[#dfb974]/15 via-transparent to-transparent pointer-events-none"
                />
              )}
            </AnimatePresence>

            {/* Ambient lighting line reflections on premium watch winder casing */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold-primary/20 to-transparent opacity-60" />

            <AnimatePresence mode="wait">
              <motion.img
                key={activeImgIndex}
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0)' }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                src={product.gallery[activeImgIndex] || product.image}
                alt={`${product.name} luxury view`}
                referrerPolicy="no-referrer"
                className={`object-contain max-h-[85%] max-w-[85%] relative z-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-inner ${
                  isRotating ? 'animate-[spin_40s_linear_infinite]' : ''
                }`}
              />
            </AnimatePresence>

            {/* Added success bubble overlay */}
            <AnimatePresence>
              {addedAnimation && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute top-6 inset-x-6 bg-gold-primary text-zinc-950 text-xs font-bold text-center py-3 rounded shadow-2xl flex items-center justify-center gap-2 z-20"
                >
                  <Check className="h-4 w-4 stroke-[2.5]" />
                  <span>ADDED TO LUXURY COLLECTION BAG</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Silent active rotation status badge */}
            <button
              onClick={() => setIsRotating(!isRotating)}
              className="absolute bottom-5 left-5 z-20 flex items-center gap-2 bg-black/60 hover:bg-black/90 px-3 py-1.5 rounded-full border border-zinc-800 hover:border-gold-primary transition duration-300 backdrop-blur-md cursor-pointer"
              title="Toggle Rotation"
            >
              <span className={`h-2 w-2 rounded-full ${isRotating ? 'bg-green-500 animate-pulse' : 'bg-zinc-600'}`} />
              <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-300">
                {isRotating ? 'ROTOR ACTIVE (10dB)' : 'ROTOR WAITING'}
              </span>
            </button>

            {/* Interactive LED control on preview frame */}
            <button
              onClick={() => setIsLedLighted(!isLedLighted)}
              className={`absolute bottom-5 right-5 z-20 h-8 w-8 rounded-full border flex items-center justify-center transition ${isLedLighted ? 'bg-gold-primary/20 border-gold-primary text-gold-primary' : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300'}`}
              title="Toggle Cabinet LED Lighting"
            >
              <Lightbulb className="h-4 w-4" />
            </button>
          </div>

          {/* GALLERY TAB STRIP */}
          {product.gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`aspect-square rounded-lg bg-zinc-950 p-3 border-2 transition overflow-hidden bg-gradient-to-t from-zinc-950 to-[#121212] ${activeImgIndex === idx ? 'border-gold-primary shadow-lg' : 'border-zinc-900 hover:border-zinc-800'}`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* DETAILS CONFIGURATOR COLUMN (6 cols) */}
        <motion.div variants={itemRightVariants} className="lg:col-span-6 space-y-8">
          
          {/* Header titles */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-gold-primary bg-gold-primary/10 border border-gold-primary/20 px-2.5 py-1 rounded text-[9px] font-mono tracking-widest uppercase">
                {product.capacity} Watches Capacity
              </span>
              {product.biometric && (
                <span className="text-cyan-400 bg-cyan-950/40 border border-cyan-800/30 px-2.5 py-1 rounded text-[9px] font-mono tracking-widest uppercase flex items-center gap-1">
                  <Fingerprint className="h-3 w-3" />
                  Biometric Lock
                </span>
              )}
            </div>
            
            <h1 className="font-serif text-3xl sm:text-5xl font-light text-white leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4">
              <p className="text-gold-primary text-2xl sm:text-3.xl font-semibold tracking-wide font-mono">
                USD {product.price.toLocaleString()}
              </p>
              {product.originalPrice && (
                <span className="text-zinc-650 text-base line-through font-mono">
                  USD {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-zinc-400 text-sm leading-relaxed font-light">
            {product.description}
          </p>

          {/* CUSTOM FINISH CHOOSER SECTOR */}
          <div className="p-5 rounded-xl border border-zinc-900 bg-gradient-to-r from-luxury-card to-zinc-950/20 space-y-4">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold block">
              Cabinet Polish Veneer Finish
            </span>
            <div className="flex flex-wrap gap-3">
              {[
                { name: 'Ebony Wood Lacquer', bg: 'bg-zinc-900 border-zinc-750' },
                { name: 'Macassar Ebony', bg: 'bg-[#5c3e21]/40 border-amber-900/40' },
                { name: 'Carbon Fiber Weave', bg: 'bg-zinc-800 border-zinc-700' },
                { name: 'Italian Calfskin Leather', bg: 'bg-[#402d20]/75 border-amber-950' }
              ].map((finish) => (
                <button
                  key={finish.name}
                  onClick={() => setCustomFinish(finish.name)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded text-xs transition border cursor-pointer hover:bg-zinc-900 ${
                    customFinish.toLowerCase() === finish.name.toLowerCase() || (product.woodType === 'Ebony' && finish.name.includes('Ebony') && customFinish.includes('Ebony'))
                      ? 'border-gold-primary text-white bg-gold-primary/5'
                      : 'border-zinc-900/80 text-zinc-400 bg-zinc-950'
                  }`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${finish.bg} border`} />
                  <span>{finish.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* CONCIERGE DIRECT CUSTOM SELECTION ACTIONS */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              id="add-to-bag-cta"
              onClick={handleAddToCartClick}
              className="flex-1 gold-gradient hover:opacity-95 active:scale-95 text-zinc-950 font-semibold font-display tracking-widest py-4.5 px-8 rounded-full shadow-2xl hover:shadow-gold-primary/30 transition-all duration-300 flex items-center justify-center gap-3 uppercase cursor-pointer text-sm"
            >
              <span>Add to Cart - Bag</span>
              <ShoppingCart className="h-5 w-5" />
            </button>
            
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-watch-care-chat'));
              }}
              className="border border-[#cfaf70]/40 text-[#cfaf70] hover:bg-gold-primary/5 hover:border-gold-primary tracking-widest font-display text-xs uppercase px-8 py-4.5 rounded-full transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Award className="h-4 w-4" />
              <span>Bespoke Consultation</span>
            </button>
          </div>

          {/* ACCORDIONS SECTOR (SPECS & WARRANTY) */}
          <div className="space-y-3">
            
            {/* ACCORDION 1: SPECIFICATIONS */}
            <div className="border border-zinc-900 rounded-lg overflow-hidden bg-zinc-950/20">
              <button
                id="specs-accordion-btn"
                onClick={() => setIsSpecsOpen(!isSpecsOpen)}
                className="w-full flex items-center justify-between text-left px-5 py-4 font-serif text-base text-zinc-200 hover:text-gold-primary transition"
              >
                <div className="flex items-center gap-2.5">
                  <Ruler className="h-4.5 w-4.5 text-[#cfaf70]" />
                  <span className="font-light tracking-wide">Technical Specifications</span>
                </div>
                {isSpecsOpen ? <ChevronUp className="h-4 w-4 text-zinc-500" /> : <ChevronDown className="h-4 w-4 text-[#cfaf70]" />}
              </button>

              <AnimatePresence initial={false}>
                {isSpecsOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 text-xs text-zinc-400 space-y-2 font-light">
                      {product.specs ? (
                        <div className="grid grid-cols-1 gap-1.5 divide-y divide-zinc-900/60">
                          {product.specs.map((spec, i) => (
                            <div key={i} className="flex justify-between items-center py-2.5">
                              <span className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider">{spec.label}</span>
                              <span className="text-zinc-300 font-medium text-right max-w-xs">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p>Winder capability program rotates perfectly. Beautiful heavy wooden housing with modular micro-controllers.</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ACCORDION 2: WARRANTY */}
            <div className="border border-zinc-900 rounded-lg overflow-hidden bg-zinc-950/20">
              <button
                id="warranty-accordion-btn"
                onClick={() => setIsWarrantyOpen(!isWarrantyOpen)}
                className="w-full flex items-center justify-between text-left px-5 py-4 font-serif text-base text-zinc-200 hover:text-gold-primary transition"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4.5 w-4.5 text-[#cfaf70]" />
                  <span className="font-light tracking-wide">Manufacturer Warranty</span>
                </div>
                {isWarrantyOpen ? <ChevronUp className="h-4 w-4 text-zinc-500" /> : <ChevronDown className="h-4 w-4 text-[#cfaf70]" />}
              </button>

              <AnimatePresence initial={false}>
                {isWarrantyOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-3 text-xs text-zinc-400 leading-relaxed font-light flex gap-3 items-start">
                      <ShieldCheck className="h-5 w-5 text-gold-primary shrink-0 stroke-[1.5]" />
                      <p>{product.warranty}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </motion.div>

      </div>

      {/* 3. HOROLOGICAL COCKPIT SPECIAL FEATURES STRIP: THE MASTER CABINET SECRETS */}
      <motion.section variants={itemUpVariants} className="border-t border-zinc-900 pt-16 mt-12">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="font-display text-[9px] text-[#cfaf70] uppercase tracking-[0.25em] block">
            Craftsmanship Blueprint
          </span>
          <h2 className="font-serif text-xl sm:text-2.5xl font-light tracking-wide text-zinc-200">
            Why Absolute Experts Choose Billstone Systems
          </h2>
          <p className="text-zinc-500 text-xs font-light font-sans max-w-md mx-auto">
            Harnessing precise Swiss watchmaking parameters, built with materials destined to secure value across centuries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Section Detail module 1 */}
          <div className="p-6 rounded-lg bg-zinc-950/40 border border-zinc-900 space-y-4">
            <div className="h-10 w-10 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary">
              <Zap className="h-5 w-5 stroke-[1.5]" />
            </div>
            <h3 className="font-serif text-base font-semibold text-zinc-100">
              Whisper-Silent Japanese Rotors
            </h3>
            <p className="text-zinc-500 text-xs leading-relaxed font-light">
              Meticulously engineered brush-less Japanese micro-rotors operate practically soundlessly (sub 10dB). You can place the cabinet safely besides your bedroom bed headboards without any hum or vibration.
            </p>
          </div>

          {/* Section Detail module 2 */}
          <div className="p-6 rounded-lg bg-zinc-950/40 border border-zinc-900 space-y-4">
            <div className="h-10 w-10 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary">
              <Ruler className="h-5 w-5 stroke-[1.5]" />
            </div>
            <h3 className="font-serif text-base font-semibold text-zinc-100">
              Adapts to Heavy Grand Complications
            </h3>
            <p className="text-zinc-500 text-xs leading-relaxed font-light">
              We provide wide, padded cushions tailored to lock in chunky chronometers with dimensions up to 58mm class (Audemars Piguet, Rolex Deepsea, Richard Mille) as well as soft flex bands for petite diamonds lady watches.
            </p>
          </div>

          {/* Section Detail module 3 */}
          <div className="p-6 rounded-lg bg-zinc-950/40 border border-zinc-900 space-y-4">
            <div className="h-10 w-10 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary">
              <Fingerprint className="h-5 w-5 stroke-[1.5]" />
            </div>
            <h3 className="font-serif text-base font-semibold text-zinc-100">
              Multi-signature Biometric Scan Secure
            </h3>
            <p className="text-zinc-500 text-xs leading-relaxed font-light">
              On select Enigma models, access is guarded via biological military-grade silicon scanners. Program up to 5 independent family finger profiles, with an emergency double-key override cylinder included.
            </p>
          </div>
        </div>
      </motion.section>

      {/* 4. SOMETHING ELSE YOU MIGHT LIKE (RECOMMENDATIONS SLIDER) */}
      <motion.section variants={itemUpVariants} className="border-t border-zinc-900/80 pt-20 mt-20 pb-12">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif text-2xl sm:text-3.5xl font-light tracking-widest text-[#cfaf70] uppercase gold-text-shadow">
            Something Else You Might Like
          </h2>
          <div className="h-px w-16 bg-gold-primary/30 mx-auto" />
        </div>

        {/* CAROUSEL WRAPPER WITH SIDE BUTTONS */}
        <div className="relative group/carousel max-w-6xl mx-auto px-4 sm:px-12">
          
          {/* Left Arrow */}
          <button
            onClick={() => handleScroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 flex items-center justify-center rounded bg-zinc-950 border border-zinc-850 hover:border-gold-primary text-zinc-400 hover:text-gold-primary/95 transition duration-300 shadow-xl cursor-pointer"
            aria-label="Previous Products"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => handleScroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 flex items-center justify-center rounded bg-zinc-950 border border-zinc-850 hover:border-gold-primary text-zinc-400 hover:text-gold-primary/95 transition duration-300 shadow-xl cursor-pointer"
            aria-label="Next Products"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Scrollable grid container */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar pb-6 overscroll-contain snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                className="min-w-[75vw] sm:min-w-[45vw] md:min-w-[32vw] lg:min-w-[23%] snap-start group/card flex flex-col bg-[#121212]/30 border border-zinc-900/80 rounded-lg overflow-hidden transition-all duration-300"
              >
                {/* Image panel with zoom on hover */}
                <div 
                  onClick={() => onSelectProduct?.(p.id)}
                  className="aspect-square w-full bg-[#090909]/60 flex items-center justify-center p-6 relative overflow-hidden border-b border-zinc-950 cursor-pointer"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="object-contain max-h-[82%] max-w-[82%] group-hover/card:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition duration-300" />
                </div>

                {/* Text area */}
                <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                  <div className="space-y-1.5 flex justify-between items-start gap-2">
                    <h4 
                      onClick={() => onSelectProduct?.(p.id)}
                      className="font-serif text-sm font-light text-zinc-200 hover:text-gold-primary leading-normal transition duration-350 cursor-pointer line-clamp-2 min-h-[40px]"
                    >
                      {p.name}
                    </h4>
                    
                    {/* Compact add to cart button matching reference bags */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(p);
                      }}
                      className="p-1.5 rounded-full bg-zinc-900 border border-zinc-805 hover:border-gold-primary text-zinc-400 hover:text-gold-primary/95 transition duration-300 cursor-pointer shrink-0 mt-0.5"
                      title="Quick Add to Bag"
                    >
                      <ShoppingBag className="h-4.5 w-4.5 stroke-[1.5]" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-950">
                    <p className="text-gold-primary text-xs font-mono font-medium tracking-wider">
                      USD {p.price.toLocaleString()}
                    </p>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">
                      {p.capacity} Winder{p.capacity > 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </motion.section>

    </motion.div>
  );
}
