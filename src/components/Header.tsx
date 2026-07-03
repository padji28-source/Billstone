import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, Search, ShoppingCart, X, MapPin, ExternalLink, ChevronRight, Compass,
  ChevronDown, Shield, Award, Gem, Briefcase, Gift, Sparkles, Heart
} from 'lucide-react';
import { CATEGORIES } from '../data';
import { ViewState } from '../types';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSelectCategory: (catId: string) => void;
  onSelectProduct: (productId: string) => void; // For instant search suggestion
  products: any[];
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const COLLECTION_ITEMS = [
  { id: 'watch-winder', label: 'Watch Winder', desc: 'Precision multi-axis automatic winding systems with biometric locks.', icon: Compass },
  { id: 'watch-safe', label: 'Watch Safe', desc: 'Japanese steel heavy-duty security safes wrapped in hand-polished wood veneer.', icon: Shield },
  { id: 'watch-case', label: 'Watch Case', desc: 'Exquisite tabletop presentation boxes with micro-suede lining.', icon: Award },
  { id: 'jewelry-storage', label: 'Jewelry Storage', desc: 'Symmetrical grids and velvet custom trays for fine accessories.', icon: Gem },
  { id: 'luggage', label: 'Luxury Luggage', desc: 'Carbon-reinforced travel armor cases for international voyages.', icon: Briefcase },
  { id: 'gifts', label: 'Gift Ideas', desc: 'Gold-embossed gift chests, watch rolls, and connoisseur bundles.', icon: Gift }
];

const SHOWROOM_ITEMS = [
  { city: 'Jakarta' as const, label: 'Jakarta & Tangerang', desc: 'IDD PIK 2, Seibu Grand Indonesia, Sogo Plaza Senayan, Sogo Kelapa Gading & Sogo PIM 2.', landmark: 'Premium Galleries' },
  { city: 'Surabaya' as const, label: 'Surabaya Showrooms', desc: 'Tunjungan Plaza 3 Level 3 & Sogo Pakuwon Mall Level G.', landmark: 'East Java Suites' },
  { city: 'Medan' as const, label: 'Medan Showrooms', desc: 'Sun Plaza Level 1 Desk & Sogo Deli Park Mall Level 3.', landmark: 'Sumatra Galleries' },
  { city: 'Singapore' as const, label: 'Singapore Salon', desc: 'Mandarin Gallery, Orchard Road Room #03-08.', landmark: 'VIP Boutique' }
];

export default function Header({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onSelectCategory,
  onSelectProduct,
  products,
  currentView,
  onChangeView
 }: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredNav, setHoveredNav] = useState<'collections' | 'showrooms' | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const filteredSearch = searchQuery.trim() === ''
    ? []
    : products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleSearchResultClick = (productId: string) => {
    onSelectProduct(productId);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <>
      {/* LUXURY MICRO PRE-HEADER */}
      <div className="w-full bg-black border-b border-zinc-950 py-2 px-4 flex justify-between items-center text-[7.5px] sm:text-[9px] tracking-[0.25em] font-mono text-zinc-500 max-w-7xl mx-auto uppercase select-none">
        <div className="hidden md:flex items-center gap-4">
          <span className="flex items-center gap-1.5"><Sparkles className="h-2.5 w-2.5 text-gold-primary animate-pulse" /> FREE GLOBAL SECURED COURIER</span>
          <span className="text-zinc-850">|</span>
          <span>COMPLIMENTARY 10-YEAR WARRANTY</span>
        </div>
        <div className="mx-auto md:mx-0 flex items-center gap-3">
          <span className="text-[#cfaf70] font-sans font-semibold">ESTABLISHED 1996 IN MUNICH & JAKARTA</span>
        </div>
      </div>

      {/* HEADER BAR */}
      <header id="app-header" className="sticky top-0 z-40 w-full border-b border-[#cfaf70]/10 bg-[#060606]/90 backdrop-blur-xl relative">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Mobile responsive luxury menu toggle */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-zinc-800/80 bg-zinc-950/40 text-zinc-400 hover:text-[#cfaf70] hover:border-[#cfaf70]/40 transition duration-300 group cursor-pointer"
            >
              <div className="flex flex-col gap-1 w-4 shrink-0">
                <span className={`h-[1px] w-full bg-current transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
                <span className={`h-[1px] w-3/4 bg-current transition-all duration-300 ml-auto group-hover:w-full ${isMobileMenuOpen ? '-rotate-45 -translate-y-[5px] w-full' : ''}`} />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] select-none text-zinc-300 group-hover:text-gold-primary transition duration-300">
                {isMobileMenuOpen ? 'Close' : 'Menu'}
              </span>
            </button>
          </div>

          {/* Desktop Links (lg:flex, hidden on smaller screens) */}
          <div className="hidden lg:flex items-center gap-6 select-none h-full">
            
            <nav id="desktop-mega-nav" className="flex items-center gap-6 h-full">
              
              {/* Home */}
              <button 
                onClick={() => { onChangeView('home'); setIsMobileMenuOpen(false); }}
                className={`group relative py-1 text-[10px] uppercase font-bold tracking-[0.2em] transition cursor-pointer ${currentView === 'home' ? 'text-gold-primary' : 'text-zinc-400 hover:text-[#cfaf70]'}`}
              >
                <span>Home</span>
                <span className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[1px] bg-[#cfaf70] transition-all duration-300 ${currentView === 'home' ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </button>

              {/* Collections with hover dropdown */}
              <div 
                className="relative h-full flex items-center"
                onMouseEnter={() => setHoveredNav('collections')}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <button 
                  onClick={() => { onSelectCategory('all'); onChangeView('listing'); }}
                  className={`group relative py-1 text-[10px] uppercase font-bold tracking-[0.2em] transition cursor-pointer flex items-center gap-1 ${currentView === 'listing' ? 'text-gold-primary' : 'text-zinc-400 hover:text-[#cfaf70]'}`}
                >
                  <span>Collections</span>
                  <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${hoveredNav === 'collections' ? 'rotate-180 text-[#cfaf70]' : 'text-zinc-500'}`} />
                  <span className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[1px] bg-[#cfaf70] transition-all duration-300 ${currentView === 'listing' ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </button>

                <AnimatePresence>
                  {hoveredNav === 'collections' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-16 left-0 w-[580px] border border-[#cfaf70]/35 rounded-xl p-5 shadow-[0_25px_60px_rgba(0,0,0,0.95)] z-50 pointer-events-auto overflow-hidden text-zinc-100"
                      style={{
                        backgroundImage: "url('https://billstoneofficial.com/wp-content/uploads/2024/06/Oxford-5-Macassar-Lifestyle-Image-2j-1024x1024.jpg')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    >
                      {/* Deep premium black satin & gold-tinged vignette overlay for elite contrast */}
                      <div className="absolute inset-0 bg-gradient-to-br from-black/94 via-[#070707]/95 to-[#15110a]/94 z-0" />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-transparent to-transparent z-0" />

                      {/* Artistic Top Glowing Micro Line decoration */}
                      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#cfaf70] to-transparent z-10" />
                      
                      <div className="grid grid-cols-2 gap-3 pb-3 border-b border-zinc-900/60 relative z-10">
                        {COLLECTION_ITEMS.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => {
                              onSelectCategory(item.id);
                              onChangeView('listing');
                              setHoveredNav(null);
                            }}
                            className="group/item flex items-start gap-3 p-2.5 rounded-lg border border-transparent hover:border-[#cfaf70]/25 hover:bg-black/50 text-left transition duration-300 w-full"
                          >
                            <div className="h-8 w-8 rounded bg-zinc-950/90 border border-zinc-800/80 flex items-center justify-center shrink-0 text-[#cfaf70] group-hover/item:border-[#cfaf70] group-hover/item:bg-black transition duration-300">
                              <item.icon className="h-4 w-4" />
                            </div>
                            <div className="space-y-0.5">
                              <span className="text-xs font-semibold text-zinc-100 group-hover/item:text-[#cfaf70] transition duration-300 block">
                                {item.label}
                              </span>
                              <span className="text-[10px] text-zinc-400 group-hover/item:text-zinc-300 transition duration-300 leading-tight block line-clamp-2 select-none">
                                {item.desc}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>

                      <div className="pt-3.5 flex items-center justify-between relative z-10">
                        <span className="text-[9px] uppercase tracking-widest text-[#cfaf70]/80 font-mono">
                          Perfected Engineering Since 1996
                        </span>
                        <button
                          onClick={() => {
                            onSelectCategory('all');
                            onChangeView('listing');
                            setHoveredNav(null);
                          }}
                          className="text-[10px] font-bold uppercase tracking-widest text-[#cfaf70] hover:text-white transition flex items-center gap-1 group/btn"
                        >
                          <span>All Collections</span>
                          <ChevronRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition duration-200" />
                        </button>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* TPD Finder */}
              <button 
                onClick={() => { onChangeView('tpd-finder'); setIsMobileMenuOpen(false); }}
                className={`group relative py-1 text-[10px] uppercase font-bold tracking-[0.2em] transition cursor-pointer ${currentView === 'tpd-finder' ? 'text-gold-primary' : 'text-zinc-400 hover:text-[#cfaf70]'}`}
              >
                <span>TPD Finder</span>
                <span className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[1px] bg-gold-primary transition-all duration-300 ${currentView === 'tpd-finder' ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </button>

              {/* Showrooms with hover dropdown */}
              <div 
                className="relative h-full flex items-center"
                onMouseEnter={() => setHoveredNav('showrooms')}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <button 
                  onClick={() => onChangeView('showrooms')}
                  className={`group relative py-1 text-[10px] uppercase font-bold tracking-[0.2em] transition cursor-pointer flex items-center gap-1 ${currentView === 'showrooms' ? 'text-gold-primary' : 'text-zinc-400 hover:text-[#cfaf70]'}`}
                >
                  <span>Showrooms</span>
                  <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${hoveredNav === 'showrooms' ? 'rotate-180 text-[#cfaf70]' : 'text-zinc-500'}`} />
                  <span className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[1px] bg-[#cfaf70] transition-all duration-300 ${currentView === 'showrooms' ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </button>

                <AnimatePresence>
                  {hoveredNav === 'showrooms' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-16 left-0 w-[520px] bg-zinc-950/98 backdrop-blur-xl border border-[#cfaf70]/35 rounded-xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-50 pointer-events-auto"
                    >
                      {/* Artistic Top Glowing Micro line */}
                      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#cfaf70] to-transparent" />
                      
                      <div className="grid grid-cols-2 gap-3 pb-3 border-b border-zinc-900">
                        {SHOWROOM_ITEMS.map((item) => (
                          <button
                            key={item.city}
                            onClick={() => {
                              onChangeView('showrooms');
                              // Allow immediate city selection via our decoupled event!
                              setTimeout(() => {
                                window.dispatchEvent(new CustomEvent('set-showroom-city', { detail: item.city }));
                              }, 50);
                              setHoveredNav(null);
                            }}
                            className="group/item flex items-start gap-3 p-2.5 rounded-lg border border-transparent hover:border-[#cfaf70]/20 hover:bg-zinc-900/40 text-left transition duration-300 w-full"
                          >
                            <div className="h-8 w-8 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 text-[#cfaf70] group-hover/item:border-[#cfaf70] group-hover/item:bg-black transition duration-300">
                              <MapPin className="h-4 w-4" />
                            </div>
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-semibold text-zinc-100 group-hover/item:text-[#cfaf70] transition duration-300 block">
                                  {item.label}
                                </span>
                                <span className="text-[7px] bg-[#cfaf70]/10 border border-[#cfaf70]/25 text-gold-primary px-1 rounded-sm tracking-wide font-mono">
                                  {item.landmark}
                                </span>
                              </div>
                              <span className="text-[10px] text-zinc-500 leading-tight block line-clamp-2 select-none">
                                {item.desc}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>

                      <div className="pt-3.5 flex items-center justify-between">
                        <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-mono">
                          VIP Private Consultations Scheduled Daily
                        </span>
                        <button
                          onClick={() => {
                            onChangeView('showrooms');
                            setHoveredNav(null);
                          }}
                          className="text-[10px] font-bold uppercase tracking-widest text-[#cfaf70] hover:text-white transition flex items-center gap-1 group/btn"
                        >
                          <span>Interactive Map</span>
                          <ChevronRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition duration-200" />
                        </button>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Billstone Circle */}
              <button 
                onClick={() => { onChangeView('circle'); setIsMobileMenuOpen(false); }}
                className={`group relative py-1 text-[10px] uppercase font-bold tracking-[0.2em] transition cursor-pointer ${currentView === 'circle' ? 'text-gold-primary' : 'text-zinc-400 hover:text-[#cfaf70]'}`}
              >
                <span>Circle</span>
                <span className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[1px] bg-gold-primary transition-all duration-300 ${currentView === 'circle' ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </button>

            </nav>
          </div>

          {/* Logo Center - Billstone Official Logo */}
          <div 
            id="logo-container"
            onClick={() => { onChangeView('home'); setIsMobileMenuOpen(false); }} 
            className="flex items-center justify-center cursor-pointer select-none group py-1 transition duration-500 gap-2.5 z-10"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-[#cfaf70]/25 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS_VfQazrf7YcM3IQRJXS26q2o_pT5hw2N_w&s" 
                alt="Billstone Official Logo"
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full border border-[#cfaf70]/40 object-contain transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:border-[#cfaf70] group-hover:shadow-[0_0_15px_rgba(207,175,112,0.4)] bg-black p-0.5"
              />
            </div>
            <div className="flex flex-col items-start -space-y-1">
              <span className="font-display font-medium tracking-[0.3em] text-sm sm:text-base text-zinc-100 group-hover:text-gold-primary transition duration-300">
                BILLSTONE
              </span>
              <span className="text-[7.5px] tracking-[0.45em] text-zinc-500 font-mono uppercase group-hover:text-zinc-300 transition duration-300">
                L U X U R Y
              </span>
            </div>
          </div>

          {/* User Right Controls (Search and Cart) */}
          <div className="flex items-center gap-1 sm:gap-3 z-10">
            <button
              id="search-open-btn"
              onClick={() => setIsSearchOpen(true)}
              className="rounded-full p-2.5 text-zinc-400 bg-transparent hover:bg-zinc-900/30 hover:text-[#cfaf70] transition duration-300 cursor-pointer border border-transparent hover:border-zinc-800/60"
              aria-label="Search Catalog"
            >
              <Search className="h-4.5 w-4.5 sm:h-5.5 sm:w-5.5" />
            </button>

            <button
              id="wishlist-btn"
              onClick={onOpenWishlist}
              className="relative rounded-full p-2.5 text-zinc-400 bg-transparent hover:bg-zinc-900/30 hover:text-[#cfaf70] transition duration-300 cursor-pointer border border-transparent hover:border-zinc-800/60"
              aria-label="Open Wishlist"
            >
              <Heart className="h-4.5 w-4.5 sm:h-5.5 sm:w-5.5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-gold-primary text-[9px] font-bold text-zinc-950 font-mono ring-2 ring-[#060606] shadow-[0_0_8px_rgba(207,175,112,0.5)]">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              id="cart-drawer-toggle-btn"
              onClick={onOpenCart}
              className="relative rounded-full p-2.5 text-zinc-400 bg-transparent hover:bg-zinc-900/30 hover:text-[#cfaf70] transition duration-300 cursor-pointer border border-transparent hover:border-zinc-800/60"
              aria-label="Open Shopping Cart"
            >
              <ShoppingCart className="h-4.5 w-4.5 sm:h-5.5 sm:w-5.5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-gold-primary text-[9px] font-bold text-zinc-950 font-mono ring-2 ring-[#060606] shadow-[0_0_8px_rgba(207,175,112,0.5)]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULL-SCREEN MEGAMENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed top-24 left-0 w-full bg-zinc-950/98 backdrop-blur-3xl border-b border-[#cfaf70]/20 z-40 overflow-y-auto max-h-[calc(100vh-6rem)] shadow-[0_35px_80px_rgba(0,0,0,0.98)]"
          >
            {/* Top golden accent line */}
            <div className="h-[2px] bg-gradient-to-r from-transparent via-[#cfaf70]/70 to-transparent w-full" />
            
            <div className="p-6 space-y-6">
              
              {/* Category selector */}
              <div className="space-y-4">
                <div className="text-[8.5px] uppercase tracking-[0.3em] font-mono text-zinc-500 border-b border-zinc-900 pb-2 flex items-center justify-between">
                  <span>Browse Collections</span>
                  <Sparkles className="h-3 w-3 text-gold-primary" />
                </div>
                
                <div className="grid grid-cols-2 gap-2.5">
                  {COLLECTION_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelectCategory(item.id);
                        onChangeView('listing');
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-zinc-900/40 border border-zinc-850/60 text-left active:bg-zinc-900/90 transition hover:border-[#cfaf70]/20 cursor-pointer"
                    >
                      <div className="h-7 w-7 rounded bg-black/60 border border-[#cfaf70]/10 flex items-center justify-center shrink-0 text-[#cfaf70]">
                        <item.icon className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-[11px] font-semibold text-zinc-200 tracking-wide font-sans truncate">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Main routing list layout */}
              <div className="space-y-3">
                <div className="text-[8.5px] uppercase tracking-[0.3em] font-mono text-zinc-500 border-b border-zinc-900 pb-2">
                  Destinations & Services
                </div>
                
                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      onChangeView('home');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition text-left text-xs uppercase tracking-widest font-bold font-sans cursor-pointer ${
                      currentView === 'home' 
                        ? 'bg-gold-primary/10 border-gold-primary/30 text-gold-primary' 
                        : 'bg-zinc-900/20 border-transparent text-zinc-300 hover:bg-zinc-900/50'
                    }`}
                  >
                    <span>Home Page</span>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </button>

                  <button
                    onClick={() => {
                      onSelectCategory('all');
                      onChangeView('listing');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition text-left text-xs uppercase tracking-widest font-bold font-sans cursor-pointer ${
                      currentView === 'listing' 
                        ? 'bg-gold-primary/10 border-gold-primary/30 text-gold-primary' 
                        : 'bg-zinc-900/20 border-transparent text-zinc-300 hover:bg-zinc-900/50'
                    }`}
                  >
                    <span>All Masterpieces</span>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </button>

                  <button
                    onClick={() => {
                      onChangeView('tpd-finder');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition text-left text-xs uppercase tracking-widest font-bold font-sans cursor-pointer ${
                      currentView === 'tpd-finder' 
                        ? 'bg-gold-primary/10 border-gold-primary/30 text-gold-primary' 
                        : 'bg-zinc-900/20 border-transparent text-zinc-300 hover:bg-zinc-900/50'
                    }`}
                  >
                    <span>TPD Calculator</span>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </button>

                  <button
                    onClick={() => {
                      onChangeView('showrooms');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition text-left text-xs uppercase tracking-widest font-bold font-sans cursor-pointer ${
                      currentView === 'showrooms' 
                        ? 'bg-gold-primary/10 border-gold-primary/30 text-gold-primary' 
                        : 'bg-zinc-900/20 border-transparent text-zinc-300 hover:bg-zinc-900/50'
                    }`}
                  >
                    <span>Our Boutiques</span>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </button>

                  <button
                    onClick={() => {
                      onChangeView('circle');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition text-left text-xs uppercase tracking-widest font-bold font-sans cursor-pointer ${
                      currentView === 'circle' 
                        ? 'bg-gold-primary/10 border-gold-primary/30 text-gold-primary' 
                        : 'bg-zinc-900/20 border-transparent text-zinc-300 hover:bg-zinc-900/50'
                    }`}
                  >
                    <span>Billstone Circle Club</span>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </button>
                </div>
              </div>

              {/* Exclusive VIP Action Area */}
              <div className="bg-gradient-to-br from-zinc-950 to-zinc-900 p-4 rounded-2xl border border-[#cfaf70]/20 space-y-2.5 text-center">
                <span className="text-[8px] tracking-[0.3em] font-mono text-[#cfaf70] block">
                  CRAFTSMAN CONSULTATION
                </span>
                <p className="text-[10px] text-zinc-400 leading-normal max-w-xs mx-auto">
                  Private consultations on heavy watch safes, customized biometric modules, and multi-axis watch winder arrays.
                </p>
                <div className="pt-1.5 flex gap-2.5">
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onChangeView('showrooms');
                    }}
                    className="flex-1 bg-zinc-900 text-zinc-200 font-sans text-[10px] uppercase font-bold tracking-widest py-2.5 rounded-xl border border-zinc-800 hover:border-gold-primary transition cursor-pointer"
                  >
                    Boutiques
                  </button>
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      window.dispatchEvent(new CustomEvent('open-watch-care-chat'));
                    }}
                    className="flex-1 bg-gradient-to-r from-[#cfaf70] to-[#f3d9a5] text-zinc-950 font-sans text-[10px] uppercase font-bold tracking-widest py-2.5 rounded-xl hover:brightness-110 transition cursor-pointer"
                  >
                    Bespoke Chat
                  </button>
                </div>
              </div>

              <div className="text-center text-[8.5px] text-zinc-600 font-mono py-1 border-t border-zinc-900/60 tracking-wider">
                PERPETUAL ENGINEERING &bull; ESTABLISHED 1996
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* OVERLAY SEARCH PANEL */}
      {isSearchOpen && (
        <div id="search-overlay" className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/95 p-4 pt-20 sm:p-10 sm:pt-32">
          <div className="relative w-full max-w-2xl rounded-2xl border border-zinc-900 bg-luxury-card p-6 shadow-2xl">
            
            {/* Close Search */}
            <button
              id="search-close-btn"
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery('');
              }}
              className="absolute right-4 top-4 rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
              aria-label="Close Search"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Input */}
            <div className="relative flex items-center mb-6">
              <Search className="absolute left-3 h-5 w-5 text-gold-primary" />
              <input
                id="search-input"
                type="text"
                autoFocus
                placeholder="Search premium collections (e.g., Enigma, Macassar, Fingerprint)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 py-3 pl-10 pr-4 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-gold-primary focus:ring-1 focus:ring-gold-primary transition"
              />
            </div>

            {/* Search Suggestions & Results */}
            <div className="max-h-96 overflow-y-auto">
              {searchQuery.trim() === '' ? (
                <div>
                  <h4 className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500 mb-3">Popular Searches</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Enigma', 'Macassar', 'Fingerprint', 'Biometric', 'Avanti', 'Watch Safe'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="rounded-full bg-zinc-900 px-3 py-1 text-xs text-zinc-300 hover:bg-gold-primary/10 hover:text-gold-primary hover:border-gold-primary border border-transparent transition"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : filteredSearch.length > 0 ? (
                <div className="space-y-4">
                  <h4 className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                    Results ({filteredSearch.length})
                  </h4>
                  <div className="divide-y divide-zinc-900">
                    {filteredSearch.map((product: any) => (
                      <div
                        key={product.id}
                        id={`search-res-${product.id}`}
                        onClick={() => handleSearchResultClick(product.id)}
                        className="flex items-center gap-4 py-3 cursor-pointer hover:bg-zinc-900/40 rounded-lg px-2 transition group"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="h-12 w-12 rounded-md object-contain bg-zinc-950 p-1 border border-zinc-900"
                        />
                        <div className="flex-1">
                          <h5 className="text-sm font-medium text-zinc-200 group-hover:text-gold-primary transition line-clamp-1">
                            {product.name}
                          </h5>
                          <span className="text-xs text-zinc-500 uppercase tracking-wider font-mono">
                            {product.category.replace('-', ' ')}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-gold-primary font-mono">
                          USD {product.price.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-center text-sm text-zinc-600 py-6">
                  No luxury items matched &ldquo;{searchQuery}&rdquo;. Try another search.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
