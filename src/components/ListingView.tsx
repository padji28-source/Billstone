import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, ArrowUpDown, Check, X, ShieldAlert, Award, Heart, ListPlus } from 'lucide-react';
import { Product, FilterState, SortOption } from '../types';
import { CATEGORIES } from '../data';

interface ListingViewProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  onSelectProduct: (productId: string) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  compareList: string[];
  onToggleCompare: (productId: string) => void;
  onGoToCompare: () => void;
}

export default function ListingView({
  products,
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  wishlist,
  onToggleWishlist,
  compareList,
  onToggleCompare,
  onGoToCompare
}: ListingViewProps) {
  
  // Filtering & Sorting Panel states
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);

  // Filters State
  const [capacityFilter, setCapacityFilter] = useState<string>('all');
  const [woodFilter, setWoodFilter] = useState<string>('all');
  const [biometricFilter, setBiometricFilter] = useState<boolean | null>(null);

  // Sort State
  const [currentSort, setCurrentSort] = useState<SortOption>('featured');

  // Clear all filters
  const resetFilters = () => {
    setCapacityFilter('all');
    setWoodFilter('all');
    setBiometricFilter(null);
  };

  // Check how many filters are active
  const activeFiltersCount = 
    (capacityFilter !== 'all' ? 1 : 0) + 
    (woodFilter !== 'all' ? 1 : 0) + 
    (biometricFilter !== null ? 1 : 0);

  // Apply filters
  const filteredProducts = products.filter((product) => {
    // 1. Category Filter
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false;
    }
    // 2. Capacity Filter
    if (capacityFilter !== 'all') {
      if (capacityFilter === '1-2' && (product.capacity < 1 || product.capacity > 2)) return false;
      if (capacityFilter === '4-8' && (product.capacity < 4 || product.capacity > 8)) return false;
      if (capacityFilter === '12+' && product.capacity < 12) return false;
    }
    // 3. Wood type Filter
    if (woodFilter !== 'all' && product.woodType !== woodFilter) {
      return false;
    }
    // 4. Biometric biometric
    if (biometricFilter !== null && product.biometric !== biometricFilter) {
      return false;
    }
    return true;
  });

  // Apply Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (currentSort === 'price-asc') {
      return a.price - b.price;
    }
    if (currentSort === 'price-desc') {
      return b.price - a.price;
    }
    if (currentSort === 'name-asc') {
      return a.name.localeCompare(b.name);
    }
    return 0; // 'featured' keeps original order
  });

  const getSortLabel = (opt: SortOption) => {
    switch (opt) {
      case 'featured': return 'Featured';
      case 'price-asc': return 'Price: Low to High';
      case 'price-desc': return 'Price: High to Low';
      case 'name-asc': return 'Name: A - Z';
    }
  };

  return (
    <div id="listing-view" className="bg-luxury-bg min-h-screen">
      
      {/* Dynamic Collection Hero Banner with original brand asset */}
      <div className="relative h-[250px] sm:h-[320px] w-full overflow-hidden flex items-center justify-center border-b border-[#cfaf70]/25 bg-black">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-102"
          style={{
            backgroundImage: "url('https://billstoneofficial.com/wp-content/uploads/2024/06/Oxford-5-Macassar-Lifestyle-Image-2j-1024x1024.jpg')",
          }}
        />
        {/* Soft, deep black and golden vignette overlays for readability and luxury context */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-black/90 z-10" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-zinc-950 to-transparent z-10" />
        
        {/* Micro lighting accent */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-20" />
        
        <div className="relative z-20 text-center px-4 max-w-3xl mx-auto space-y-3 mt-4">
          <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.45em] text-[#cfaf70] uppercase font-bold block bg-black/75 backdrop-blur-md py-1.5 px-3.5 rounded border border-[#cfaf70]/25 w-fit mx-auto select-none">
            COSMIC HOROLOGY SELECTIONS
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-zinc-100 tracking-[0.12em] uppercase font-light drop-shadow-md">
            {CATEGORIES.find(c => c.id === selectedCategory)?.label || 'Watch Winders'}
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm font-sans tracking-wide max-w-lg mx-auto leading-relaxed font-light">
            The collection of premium automatic watch keeping and secure luxury storage systems.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">

        {/* COMPREHENSIVE HORIZONTAL CATEGORY NAVIGATION STRIP */}
        <div id="category-scroller" className="flex overflow-x-auto gap-2 pb-6 scrollbar-thin border-b border-zinc-900 justify-start md:justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              id={`cat-strip-btn-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-display tracking-wider border transition whitespace-nowrap cursor-pointer uppercase ${
                selectedCategory === cat.id
                  ? 'border-gold-primary bg-gold-primary text-zinc-950 font-semibold'
                  : 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-gold-primary/50 hover:text-gold-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* CONTROLS AREA (FILTER AND SORT TOOLBAR BASED ON SC 2) */}
        <div id="toolbar" className="relative flex flex-col sm:flex-row gap-4 items-center justify-between py-6 z-20">
          
          {/* FILTER ACTION TRIGGER */}
          <button
            id="filter-action-toggle"
            onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
            className={`w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 border rounded text-xs font-display tracking-widest uppercase transition cursor-pointer ${
              activeFiltersCount > 0 || isFilterPanelOpen
                ? 'border-gold-primary bg-zinc-900 text-gold-primary font-semibold'
                : 'border-gold-primary/40 bg-transparent text-[#b5a37f] hover:border-gold-primary hover:text-white'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filter {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}</span>
          </button>

          {/* SORT ACTION DROPDOWN TRIGGER */}
          <div className="relative w-full sm:w-auto">
            <button
              id="sort-action-toggle"
              onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 border border-gold-primary/40 text-[#b5a37f] hover:border-gold-primary hover:text-white rounded text-xs font-display tracking-widest uppercase transition cursor-pointer"
            >
              <ArrowUpDown className="h-4 w-4" />
              <span>Sort: {getSortLabel(currentSort)}</span>
            </button>

            {/* SORT DROPDOWN PANEL matching Image 2 perfectly */}
            {isSortDropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsSortDropdownOpen(false)} 
                />
                <div 
                  id="sort-dropdown-menu" 
                  className="absolute right-0 mt-2 z-20 w-64 bg-zinc-950 font-sans border-2 border-[#b5a37f] text-zinc-200 text-xs shadow-2xl rounded"
                >
                  <div className="p-3 border-b border-zinc-900">
                    <span className="font-serif italic text-gold-primary font-normal text-[11px] block text-center">Options</span>
                  </div>
                  
                  <div className="p-2 flex flex-col space-y-1">
                    <button
                      onClick={() => { setCurrentSort('featured'); setIsSortDropdownOpen(false); }}
                      className={`flex items-center justify-between px-3 py-2 rounded text-left transition ${currentSort === 'featured' ? 'bg-gold-primary/10 text-gold-primary font-semibold' : 'hover:bg-zinc-900 text-zinc-300'}`}
                    >
                      <span>Featured Curation</span>
                      {currentSort === 'featured' && <Check className="h-3 w-3" />}
                    </button>
                    <button
                      onClick={() => { setCurrentSort('price-asc'); setIsSortDropdownOpen(false); }}
                      className={`flex items-center justify-between px-3 py-2 rounded text-left transition ${currentSort === 'price-asc' ? 'bg-gold-primary/10 text-gold-primary font-semibold' : 'hover:bg-zinc-900 text-zinc-300'}`}
                    >
                      <span>Price: Low to High</span>
                      {currentSort === 'price-asc' && <Check className="h-3 w-3" />}
                    </button>
                    <button
                      onClick={() => { setCurrentSort('price-desc'); setIsSortDropdownOpen(false); }}
                      className={`flex items-center justify-between px-3 py-2 rounded text-left transition ${currentSort === 'price-desc' ? 'bg-gold-primary/10 text-gold-primary font-semibold' : 'hover:bg-zinc-900 text-zinc-300'}`}
                    >
                      <span>Price: High to Low</span>
                      {currentSort === 'price-desc' && <Check className="h-3 w-3" />}
                    </button>
                    <button
                      onClick={() => { setCurrentSort('name-asc'); setIsSortDropdownOpen(false); }}
                      className={`flex items-center justify-between px-3 py-2 rounded text-left transition ${currentSort === 'name-asc' ? 'bg-gold-primary/10 text-gold-primary font-semibold' : 'hover:bg-zinc-900 text-zinc-300'}`}
                    >
                      <span>Name: A to Z</span>
                      {currentSort === 'name-asc' && <Check className="h-3 w-3" />}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* EXPANDABLE FILTER OPTIONS PANEL */}
        {isFilterPanelOpen && (
          <div id="filter-options-panel" className="bg-luxury-card border border-gold-primary/20 rounded-lg p-5 mb-8 animate-[fadeIn_0.3s_ease]">
            <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-4">
              <h3 className="font-serif text-sm font-semibold text-gold-primary uppercase tracking-wider flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                <span>Specify Filter Metrics</span>
              </h3>
              <div className="flex gap-4">
                {activeFiltersCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-[10px] text-zinc-500 hover:text-gold-primary underline transition"
                  >
                    Reset All
                  </button>
                )}
                <button
                  onClick={() => setIsFilterPanelOpen(false)}
                  className="rounded bg-zinc-900 p-1 text-zinc-500 hover:text-zinc-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Capacity Filter */}
              <div>
                <h4 className="text-zinc-300 text-xs font-semibold mb-2.5">Winder Capacity</h4>
                <div className="flex flex-wrap gap-2">
                  {['all', '1-2', '4-8', '12+'].map((cap) => (
                    <button
                      key={cap}
                      onClick={() => setCapacityFilter(cap)}
                      className={`px-3 py-1.5 rounded text-xs transition border cursor-pointer ${
                        capacityFilter === cap
                          ? 'bg-gold-primary/15 border-gold-primary text-gold-primary font-medium'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {cap === 'all' ? 'All sizes' : `${cap} rotors`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Wood veneer Options */}
              <div>
                <h4 className="text-zinc-300 text-xs font-semibold mb-2.5">Structure & Wood</h4>
                <div className="flex flex-wrap gap-2">
                  {['all', 'Ebony', 'Macassar', 'Carbon Fiber', 'Leather'].map((wood) => (
                    <button
                      key={wood}
                      onClick={() => setWoodFilter(wood)}
                      className={`px-3 py-1.5 rounded text-xs transition border cursor-pointer ${
                        woodFilter === wood
                          ? 'bg-gold-primary/15 border-gold-primary text-gold-primary font-medium'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {wood}
                    </button>
                  ))}
                </div>
              </div>

              {/* Biometrics */}
              <div>
                <h4 className="text-zinc-300 text-xs font-semibold mb-2.5">Biometric Level Security</h4>
                <div className="flex gap-2">
                  <button
                    onClick={() => setBiometricFilter(true)}
                    className={`px-4 py-1.5 rounded text-xs transition border cursor-pointer ${
                      biometricFilter === true
                        ? 'bg-gold-primary/15 border-gold-primary text-gold-primary font-medium'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    Fingerprint Sensor Required
                  </button>
                  <button
                    onClick={() => setBiometricFilter(null)}
                    className={`px-4 py-1.5 rounded text-xs transition border cursor-pointer ${
                      biometricFilter === null
                        ? 'bg-gold-primary/15 border-gold-primary text-gold-primary font-medium'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    Any security type
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCT GRID DISPLAY */}
        {sortedProducts.length > 0 ? (
          <motion.div 
            id="product-grid" 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            <AnimatePresence mode="popLayout">
              {sortedProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ 
                    y: -12, 
                    scale: 1.03,
                    borderColor: 'rgba(207, 175, 112, 1)',
                    boxShadow: '0 20px 40px rgba(207, 175, 112, 0.22)'
                  }}
                  transition={{ 
                    type: 'spring', 
                    stiffness: 300, 
                    damping: 20, 
                    mass: 0.8
                  }}
                  id={`winder-card-${product.id}`}
                  onClick={() => onSelectProduct(product.id)}
                  className="group flex flex-col bg-zinc-950/70 border-2 border-[#cfb070]/30 rounded-lg overflow-hidden transition-all duration-300 cursor-pointer relative"
                >
                  {/* Luxury Reflection Sweep Shine */}
                  <motion.div 
                    className="absolute inset-x-0 top-0 h-full w-[150%] bg-gradient-to-r from-transparent via-gold-primary/15 to-transparent pointer-events-none z-20"
                    initial={{ x: '-150%', skewX: -25 }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                  />

                  {/* Subtle ambient blur glow card background on hover */}
                  <div className="absolute -inset-1 bg-gradient-to-b from-gold-primary/20 to-transparent rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />
                  
                  {/* Photo with zoom background */}
                  <div className="aspect-square w-full bg-[#080808] flex items-center justify-center p-8 overflow-hidden relative border-b border-zinc-900/60 transition duration-500 group-hover:bg-[#0c0c0c]">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="object-contain max-h-[85%] max-w-[85%] relative z-10 origin-center"
                      whileHover={{ scale: 1.25 }}
                      transition={{ type: 'tween', duration: 0.4, ease: 'easeOut' }}
                    />
                    
                    {/* Glowing premium indicators */}
                    {product.biometric && (
                      <span className="absolute bottom-3 right-3 bg-zinc-900/90 border border-gold-primary/20 group-hover:border-gold-primary text-gold-primary text-[9px] font-mono py-1 px-2.5 rounded flex items-center gap-1 transition-all duration-350 z-20 shadow-md">
                        <Award className="h-3 w-3 animate-pulse" />
                        Biometric Access
                      </span>
                    )}
                  </div>

                  {/* Info Area matches Screen 2 card titles */}
                  <div className="p-6 flex flex-col justify-between flex-1 text-center bg-zinc-950/90 transition-colors duration-500 group-hover:bg-zinc-900/40">
                    <h3 className="font-serif text-sm sm:text-base font-light text-zinc-100 group-hover:text-gold-primary leading-relaxed min-h-[44px] transition-colors duration-300 line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="mt-4 pt-3 border-t border-zinc-900 flex justify-between items-center">
                      <p className="text-gold-primary text-sm font-semibold tracking-wider font-mono">
                        - ${product.price.toLocaleString()} USD
                      </p>
                      
                      {/* Action buttons (Wishlist & Compare) */}
                      <div className="flex gap-2 relative z-30" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onToggleCompare(product.id)}
                          className={`p-2 rounded-full border transition-colors ${
                            compareList.includes(product.id)
                              ? 'bg-gold-primary text-black border-gold-primary'
                              : 'bg-zinc-900/80 text-zinc-400 border-zinc-800 hover:text-gold-primary hover:border-gold-primary/50'
                          }`}
                          aria-label="Compare Product"
                        >
                          <ListPlus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onToggleWishlist(product.id)}
                          className={`p-2 rounded-full border transition-colors ${
                            wishlist.includes(product.id)
                              ? 'bg-red-500/10 text-red-500 border-red-500/30'
                              : 'bg-zinc-900/80 text-zinc-400 border-zinc-800 hover:text-red-400 hover:border-red-400/50'
                          }`}
                          aria-label="Add to Wishlist"
                        >
                          <Heart className={`w-3.5 h-3.5 ${wishlist.includes(product.id) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center border border-zinc-900 rounded-lg bg-luxury-card/30">
            <ShieldAlert className="h-12 w-12 text-zinc-600 mb-4 stroke-[1.5]" />
            <h3 className="font-serif text-lg font-light text-zinc-300 mb-1">No Premium Matches Found</h3>
            <p className="text-zinc-500 text-xs max-w-sm">
              None of our current hand-crafted custom models fit the exact specifications specified. Modify your filters to explore standard editions.
            </p>
            <button
              onClick={resetFilters}
              className="mt-6 gold-gradient hover:opacity-90 active:scale-95 text-zinc-950 text-xs font-bold font-display uppercase tracking-widest py-2 px-5 rounded-md transition hover:shadow-lg"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Floating Compare Bar */}
      <AnimatePresence>
        {compareList.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-0 inset-x-0 z-40 bg-zinc-950/95 backdrop-blur-xl border-t border-gold-primary/30 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="font-serif text-gold-primary text-sm uppercase tracking-widest">
                  Compare Models
                </span>
                <span className="text-zinc-400 text-xs font-mono">
                  {compareList.length} of 3 selected
                </span>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={onGoToCompare}
                  className="bg-gold-primary hover:bg-[#b5a37f] text-black font-semibold text-xs uppercase tracking-widest px-6 py-2.5 rounded transition"
                >
                  View Comparison
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
