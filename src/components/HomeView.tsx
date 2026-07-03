import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Clock, Eye, Video } from 'lucide-react';
import { Product } from '../types';

const WATCH_LOGOS = [
  {
    name: "Panerai",
    url: "https://billstoneofficial.com/wp-content/uploads/2024/06/Panerai.png",
    alt: "Officine Panerai classic watch brand logo"
  },
  {
    name: "Richard Mille",
    url: "https://billstoneofficial.com/wp-content/uploads/2024/06/Richard.png",
    alt: "Richard Mille high-performance watch brand logo"
  },
  {
    name: "Jaeger-LeCoultre",
    url: "https://billstoneofficial.com/wp-content/uploads/2024/06/Jaeger.png",
    alt: "Jaeger-LeCoultre traditional watch brand logo"
  },
  {
    name: "Vacheron Constantin",
    url: "https://billstoneofficial.com/wp-content/uploads/2024/06/Vacheron.png",
    alt: "Vacheron Constantin expert watch brand logo"
  },
  {
    name: "Hublot",
    url: "https://billstoneofficial.com/wp-content/uploads/2024/06/Hublot.png",
    alt: "Hublot contemporary watch brand logo"
  },
  {
    name: "Patek Philippe",
    url: "https://billstoneofficial.com/wp-content/uploads/2024/06/Patek.png",
    alt: "Patek Philippe luxury watch brand logo"
  },
  {
    name: "Rolex",
    url: "https://billstoneofficial.com/wp-content/uploads/2024/06/Rolex.png",
    alt: "Rolex premium brand watch logo"
  },
  {
    name: "Audemars Piguet",
    url: "https://billstoneofficial.com/wp-content/uploads/2024/06/Audemars.png",
    alt: "Audemars Piguet prestigious watch brand logo"
  }
];

interface HomeViewProps {
  products: Product[];
  onSelectCategory: (catId: string) => void;
  onSelectProduct: (productId: string) => void;
  onDiscoverMore: () => void;
  onGoToPrivateVault: () => void;
}

export default function HomeView({
  products,
  onSelectCategory,
  onSelectProduct,
  onDiscoverMore,
  onGoToPrivateVault
}: HomeViewProps) {
  
  // Slide state for New Arrivals - show index offset
  const [sliderIndex, setSliderIndex] = useState(0);

  // Community Video Modal state
  const [activeStoryVideo, setActiveStoryVideo] = useState<string | null>(null);

  // FAQ state - active open index (starts centered on item 3: Why Choose Billstone?, index 2)
  const [activeFaqIndex, setActiveFaqIndex] = useState<number>(2);

  const faqItems = [
    {
      question: "Why Do I Need a Watch Winder?",
      answer: "An automatic watch has a mechanism that winds the watch when it is worn. When not worn, the watch will stop running after its power reserve is depleted. A watch winder mimics the natural human wrist movement to keep your automatic watch running continuously, preventing the lubricants from congealing and ensuring it is always ready to wear with accurate time."
    },
    {
      question: "How to choose a watch winder ?",
      answer: "When choosing a watch winder, consider the number of rotors/slots needed, the Turns Per Day (TPD) settings matching your watch specifications, the rotation direction (clockwise, counter-clockwise, or bi-directional), and the build materials. Premium watch winders like Billstone offer individually programmable rotors and state-of-the-art silent motors to protect your collection with ultimate precision."
    },
    {
      question: "Why Choose Billstone?",
      answer: "At Billstone, we boast over four decades of expertise since 1977 in providing high-quality watch winders, jewelry boxes, and luxurious safes. Our commitment to safety and quality craftsmanship ensures that your valuable items are stored and displayed with elegance and security, making us the trusted choice for safeguarding your treasures. Additionally, we provide a 3 year international warranty for our watch winders, ensuring peace of mind and reliability in your investment."
    }
  ];

  // New Arrivals Filter
  const newArrivals = products.filter(p => p.category === 'watch-winder').slice(0, 5);

  const nextSlide = () => {
    setSliderIndex((prev) => (prev + 1) % (newArrivals.length - 2));
  };

  const prevSlide = () => {
    setSliderIndex((prev) => (prev - 1 + (newArrivals.length - 2)) % (newArrivals.length - 2));
  };

  // Selections layout maps
  const selectionCards = [
    {
      id: 'watch-safe',
      title: 'Watch Safe',
      image: 'https://images.unsplash.com/photo-1601597111158-2fceff270190?q=80&w=800',
      gridClass: 'col-span-1 lg:col-span-3'
    },
    {
      id: 'watch-case',
      title: 'Watch Case',
      image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800',
      gridClass: 'col-span-1 lg:col-span-3'
    },
    {
      id: 'jewelry-storage',
      title: 'Jewelry Storage',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800',
      gridClass: 'col-span-1 md:col-span-1 lg:col-span-2'
    },
    {
      id: 'luggage',
      title: 'Luggage',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800',
      gridClass: 'col-span-1 md:col-span-1 lg:col-span-2'
    },
    {
      id: 'gifts',
      title: 'Gifts Ideas',
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800',
      gridClass: 'col-span-1 md:col-span-1 lg:col-span-2'
    }
  ];

  const communityStories = [
    {
      id: 'story-0',
      title: 'Billstone Official Promotional Video',
      duration: 'Promotional',
      thumbnail: 'https://billstoneofficial.com/wp-content/uploads/2026/04/BillstoneSonarUkiyo-2212-1.webp',
      videoId: 'instagram_DaMp0kOMCub',
      by: 'Billstone Official'
    },
    {
      id: 'story-1',
      title: 'Manny Khoshbin\'s Enigma Watch Safes Walkthrough & Review',
      duration: '5:50',
      thumbnail: 'https://img.youtube.com/vi/bOWqefybDmc/hqdefault.jpg',
      videoId: 'bOWqefybDmc',
      by: 'Manny Khoshbin'
    },
    {
      id: 'story-2',
      title: 'Supercar Blondie Unveils the Ultimate $3M Chrome Safe',
      duration: '4:15',
      thumbnail: 'https://img.youtube.com/vi/WlIxU4kSi1g/hqdefault.jpg',
      videoId: 'WlIxU4kSi1g',
      by: 'Supercar Blondie'
    }
  ];



  return (
    <div id="home-view" className="bg-luxury-bg">
      
      {/* 1. HERO BANNER */}
      <section id="hero-banner-section" className="relative h-[65vh] sm:h-[80vh] overflow-hidden flex items-center bg-black">
        {/* Background dark wood winder overlay with immersive cinema mode looping YouTube video */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/H873HVlIV_o?autoplay=1&mute=1&controls=0&loop=1&playlist=H873HVlIV_o&showinfo=0&rel=0&iv_load_policy=3&playsinline=1&enablejsapi=1&autoplay=1"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="absolute top-1/2 left-1/2 w-[177.77vh] h-[56.25vw] min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-50 scale-[1.15]"
              style={{ filter: "brightness(0.65) contrast(1.1) saturate(0.85)" }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-bg via-luxury-bg/60 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg via-transparent to-transparent" />
          <div className="absolute inset-0 bg-black/15 pointer-events-none" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-left space-y-6 sm:space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.12]"
            >
              Watch Winder.<br />
              <span className="font-normal italic text-gold-primary">Home for your</span><br />
              valuables.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-md font-sans font-light"
            >
              Crafted in bespoke hardwoods, wrapped in Italian leatherette, and protected by advanced fingerprint biometric access controls.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                id="discover-more-hero-btn"
                onClick={onDiscoverMore}
                className="gold-gradient hover:opacity-95 active:scale-95 text-zinc-950 font-semibold font-display tracking-widest text-xs sm:text-sm px-8 py-3.5 sm:py-4 rounded shadow-2xl transition-all duration-300 hover:shadow-gold-primary/20 hover:scale-105 uppercase cursor-pointer"
              >
                Discover more
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMPATIBLE WITH FINE TIMEPIECES - LIGHT LUXURY */}
      <section className="bg-white py-14 border-b border-zinc-100 select-none overflow-hidden relative">
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes marquee-large {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee-large {
            display: flex;
            width: max-content;
            animation: marquee-large 35s linear infinite;
          }
          .animate-marquee-large:hover {
            animation-play-state: paused;
          }
        `}} />

        <div className="mx-auto text-center space-y-10">
          <p className="text-[11px] sm:text-xs font-sans tracking-[0.18em] text-zinc-800 uppercase font-medium px-4">
            COMPATIBLE WITH THE WORLD'S FINEST TIMEPIECES
          </p>
          
          {/* Continuous sliding marquee with faded side masks */}
          <div className="relative w-full overflow-hidden py-4">
            {/* Left and Right ambient smooth edge fades */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white via-white/70 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white via-white/70 to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee-large flex items-center gap-16 sm:gap-24 md:gap-32">
              {/* Duplicate the array perfectly to support a seamless 50% translation loop */}
              {[...WATCH_LOGOS, ...WATCH_LOGOS].map((logo, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="flex-shrink-0 flex items-center justify-center cursor-pointer px-4"
                >
                  <img 
                    src={logo.url} 
                    alt={logo.alt} 
                    referrerPolicy="no-referrer"
                    className="h-16 sm:h-24 md:h-32 lg:h-[140px] w-auto max-w-[200px] sm:max-w-[280px] md:max-w-[340px] object-contain transition-all duration-300 filter brightness-100 hover:brightness-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const textLabel = target.nextSibling as HTMLSpanElement;
                      if (textLabel) {
                        textLabel.style.display = 'block';
                      }
                    }}
                  />
                  <span className="hidden font-serif text-xs font-bold tracking-[0.2em] text-zinc-800 uppercase text-center">
                    {logo.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRIVATE VAULT COMPACT PRESENTATION BANNER */}
      <section className="relative py-24 bg-[#0a0a09] border-b border-zinc-950 overflow-hidden text-zinc-100">
        <div className="absolute inset-0 z-0 text-center">
          <img 
            src="https://billstoneofficial.com/wp-content/uploads/2026/05/Private-Vault-Cognar-1.webp" 
            alt="Luxury Wood Panelroom Wall background" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-[0.22] scale-101"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a09] via-transparent to-[#0a0a09]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column (5 Cols) */}
            <div className="lg:col-span-5 text-left space-y-6">
              <h2 className="font-serif text-2xl sm:text-4xl text-white font-bold leading-tight uppercase tracking-wider">
                PRIVATE VAULT
              </h2>
              <p className="text-zinc-350 text-xs sm:text-sm leading-relaxed font-light">
                Billstone Private Vault is where your collection gets its own system designed around how you collect, store, and display.
              </p>
              <div className="pt-2">
                <button
                  onClick={onGoToPrivateVault}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#a6936d] hover:bg-[#93815c] text-white text-[13px] font-sans font-medium uppercase tracking-wider rounded-sm transition-all duration-300 transform hover:scale-[1.03] shadow-md cursor-pointer"
                >
                  <span>Discover more</span>
                  <span className="text-sm font-semibold">&rarr;</span>
                </button>
              </div>
            </div>

            {/* Right Side-by-side Images Column (7 Cols) with elegant gold borders */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              
              {/* Drawer Detail */}
              <div className="group relative rounded-sm border border-[#cfaf70] bg-zinc-950 overflow-hidden aspect-[1.12/1] sm:aspect-square flex flex-col justify-end shadow-xl transition-all duration-500 hover:scale-[1.02]">
                <img 
                  src="https://billstoneofficial.com/wp-content/uploads/2026/05/Cognac-7.webp" 
                  alt="Precision bespoke watch drawer storage" 
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Private Safe Room */}
              <div className="group relative rounded-sm border border-[#cfaf70] bg-zinc-950 overflow-hidden aspect-[1.12/1] sm:aspect-square flex flex-col justify-end shadow-xl transition-all duration-500 hover:scale-[1.02]">
                <img 
                  src="https://billstoneofficial.com/wp-content/uploads/2026/05/cognac-16.webp" 
                  alt="Private heavy vault safety doors layout" 
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. NEW ARRIVALS */}
      <section id="new-arrivals-section" className="py-20 border-b border-zinc-100 bg-white relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Section title with Scroll Entrance */}
          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-2xl sm:text-3xl text-zinc-900 font-bold tracking-[0.18em]">
              NEW ARRIVALS
            </h2>
            <div className="h-[1.5px] w-20 bg-[#a6936d]/40 mx-auto mt-3.5" />
          </motion.div>

          {/* Carousel controls with elements layout */}
          <div className="relative flex items-center justify-center">
            
            {/* Left Button */}
            <button
              id="slider-prev-btn"
              onClick={prevSlide}
              className="absolute left-0 sm:-left-3 lg:-left-6 z-10 p-3 bg-white border border-zinc-200 text-zinc-700 hover:bg-[#a6936d] hover:text-white rounded-full shadow-md active:scale-95 transition cursor-pointer"
              aria-label="Previous Product"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Slider window */}
            <div className="w-full overflow-hidden px-1 sm:px-12">
              <div className="flex gap-4 sm:gap-6 justify-center md:justify-start lg:justify-center items-stretch transition-transform duration-500 ease-in-out">
                {newArrivals.slice(sliderIndex, sliderIndex + 3).map((product, idx) => (
                  <motion.div
                    key={product.id}
                    layoutId={`arrival-card-${product.id}`}
                    initial={{ opacity: 0, y: 30, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ 
                      y: -12, 
                      scale: 1.03,
                      borderColor: 'rgba(166, 147, 109, 1)',
                      boxShadow: '0 20px 40px rgba(166, 147, 109, 0.12)'
                    }}
                    transition={{ 
                      type: 'spring', 
                      stiffness: 300, 
                      damping: 18, 
                      mass: 0.8 
                    }}
                    className="w-full sm:w-[45%] md:w-[31%] flex-shrink-0 bg-white rounded-lg max-w-[340px] border border-zinc-200/80 overflow-hidden cursor-pointer group relative shadow-sm"
                    onClick={() => onSelectProduct(product.id)}
                  >
                    {/* Luxury Reflection Sweep Shine */}
                    <motion.div 
                      className="absolute inset-x-0 top-0 h-full w-[150%] bg-gradient-to-r from-transparent via-[#a6936d]/10 to-transparent pointer-events-none z-20"
                      initial={{ x: '-150%', skewX: -25 }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                    />

                    {/* Subtle ambient blur glow card background on hover */}
                    <div className="absolute -inset-1 bg-gradient-to-b from-[#a6936d]/10 to-transparent rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />

                    {/* Item Image */}
                    <div className="relative aspect-square w-full bg-[#fafaf9]/70 p-6 flex items-center justify-center overflow-hidden transition duration-500 group-hover:bg-[#f6f5f3]/80">
                      <motion.img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="object-contain max-h-[85%] max-w-[85%] relative z-10"
                        whileHover={{ scale: 1.07, rotate: 1.5 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      />
                      <div className="absolute top-3 left-3 bg-[#a6936d]/10 border border-[#a6936d]/30 text-[#a6936d] text-[10px] font-semibold tracking-wider font-mono py-1 px-2.5 rounded-full uppercase z-20">
                        Limited Series
                      </div>
                    </div>

                    {/* Detailed info */}
                    <div className="p-5 flex flex-col justify-between transition-colors duration-500 group-hover:bg-[#fafaf8]/50">
                      <div>
                        <h3 className="font-serif text-sm sm:text-base font-medium text-zinc-800 group-hover:text-[#a6936d] line-clamp-2 min-h-[44px] transition duration-300">
                          {product.name}
                        </h3>
                        <p className="text-[#a6936d] text-sm font-semibold tracking-wider mt-3 font-mono">
                          USD {product.price.toLocaleString()}
                        </p>
                      </div>
                      
                      <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500 font-medium font-mono border-t border-zinc-150 pt-3">
                        <Clock className="h-3 w-3 text-[#a6936d]" />
                        <span>{product.capacity} programmed rotors</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Button */}
            <button
              id="slider-next-btn"
              onClick={nextSlide}
              className="absolute right-0 sm:-right-3 lg:-right-6 z-10 p-3 bg-white border border-zinc-200 text-zinc-700 hover:bg-[#a6936d] hover:text-white rounded-full shadow-md active:scale-95 transition cursor-pointer"
              aria-label="Next Product"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>
      </section>

      {/* 3. BILLSTONE SELECTIONS */}
      <section id="billstone-selections-section" className="py-24 bg-luxury-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Title */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-2xl sm:text-3.5xl font-light tracking-widest text-[#cfaf70] uppercase gold-text-shadow">
              BILLSTONE SELECTIONS
            </h2>
            <div className="h-[1px] w-24 bg-gold-primary/30 mx-auto mt-3" />
          </motion.div>

          {/* Bento-grid */}
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
            {selectionCards.map((card, i) => (
              <motion.div
                key={card.id}
                id={`selection-card-${card.id}`}
                className={`${card.gridClass} relative h-[280px] sm:h-[350px] rounded-lg overflow-hidden group border border-zinc-900 cursor-pointer`}
                onClick={() => onSelectCategory(card.id)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ 
                  y: -6,
                  borderColor: 'rgba(207, 175, 112, 0.4)',
                  boxShadow: '0 15px 30px rgba(0,0,0,0.5)'
                }}
              >
                {/* Background image & gradient */}
                <div className="absolute inset-0 z-0 text-center">
                  <img
                    src={card.image}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-[0.5] group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </div>

                {/* Card details */}
                <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 sm:p-8 text-center sm:text-left">
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-white mb-4">
                    {card.title}
                  </h3>
                  <div>
                    <button
                      id={`discover-${card.id}-btn`}
                      className="gold-gradient text-zinc-950 text-[10px] font-bold font-display uppercase tracking-widest py-2 px-5 rounded-md hover:brightness-110 shadow transition"
                    >
                      Browse Product
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. BILLSTONE CIRCLE & COMMUNITY STORY */}
      <section id="billstone-circle-section" className="py-20 border-y border-[#f0eee9] bg-white relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-3"
          >
            <div className="flex items-center gap-3 justify-center text-zinc-900">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.18em] text-zinc-900">
                BILLSTONE CIRCLE
              </span>
              <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#a6936d] text-white hover:bg-[#93815c] active:scale-95 transition shadow cursor-pointer">
                <Play className="h-4 w-4 fill-current sm:h-5 sm:w-5 translate-x-[1px]" />
              </div>
            </div>
            <p className="text-[#a6936d] text-sm sm:text-base italic font-serif">
              Watch Our Community's Stories
            </p>
            <p className="text-zinc-500 text-xs sm:text-sm font-sans max-w-md">
              A private circle of elite automatic watch collectors sharing exclusive access, bespoke Safe customized cabinets, and premium curation storage techniques.
            </p>
          </motion.div>

          {/* Cards for videos block */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {communityStories.map((story, idx) => (
              <motion.div
                key={story.id}
                id={`story-card-${story.id}`}
                onClick={() => setActiveStoryVideo(story.videoId)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ 
                  y: -5,
                  borderColor: 'rgba(166, 147, 109, 0.4)',
                  boxShadow: '0 12px 25px rgba(166, 147, 109, 0.12)'
                }}
                className="flex flex-col bg-white rounded border border-zinc-200/80 overflow-hidden cursor-pointer group transition duration-300 shadow-sm"
              >
                {/* Thumb with Play hover overlay */}
                <div className="relative aspect-video w-full bg-zinc-100 flex items-center justify-center overflow-hidden">
                  <img
                    src={story.thumbnail}
                    alt={story.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-[0.8] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity">
                    <Video className="h-10 w-10 text-white drop-shadow-md stroke-[1.5]" />
                  </div>
                  <span className="absolute bottom-2 right-2 bg-zinc-900 text-white font-mono text-[10px] py-0.5 px-2 rounded">
                    {story.duration}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <h4 className="font-serif text-sm text-zinc-800 group-hover:text-[#a6936d] line-clamp-2 leading-relaxed transition font-normal mb-3">
                    &ldquo;{story.title}&rdquo;
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a6936d]" />
                    <span>{story.by}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. FREQUENTLY ASKED QUESTIONS WITH LUXURY LIFESTYLE BACKGROUND */}
      <section 
        id="faq-section" 
        className="py-24 border-b border-zinc-950 relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('https://billstoneofficial.com/wp-content/uploads/2024/06/Copy-of-Billstone-Studio-III-1468-1024x683.jpg')"
        }}
      >
        {/* Elite multi-layered dark vignette shading to guarantee high contrast and supreme readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-black/95 z-0" />
        <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,_transparent_20%,_#000000_100%) opacity-90 z-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80 z-0" />
        
        {/* Subtle glass reflection effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-10" />

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Centered Premium Glass Panel Card */}
          <div className="backdrop-blur-xl bg-black/75 border border-[#cfaf70]/25 p-8 sm:p-12 rounded-lg shadow-[0_30px_70px_rgba(0,0,0,0.95)]">
            
            {/* Top glowing bar */}
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#cfaf70] to-transparent mx-auto mb-6" />

            <div className="text-center space-y-3 mb-10">
              <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-[#cfaf70] font-bold">
                Bespeak Mastery Detail FAQ
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif tracking-[0.2em] text-zinc-100 font-light uppercase leading-relaxed text-shadow-md">
                Frequently Asked Questions
              </h2>
            </div>

            {/* FAQ Accordion List with elite status markers */}
            <div className="space-y-1 border-t border-zinc-800/65">
              {faqItems.map((item, index) => {
                const isOpen = activeFaqIndex === index;
                return (
                  <motion.div
                    key={index}
                    className={`transition-all duration-350 border-b border-zinc-800/40 overflow-hidden ${
                      isOpen 
                        ? 'border border-[#cfaf70]/30 bg-zinc-950/90 rounded p-5 my-4 shadow-xl' 
                        : 'py-4 px-1 hover:bg-white/3 rounded transition-all duration-300'
                    }`}
                    layout
                  >
                    <button
                      onClick={() => setActiveFaqIndex(isOpen ? -1 : index)}
                      className="w-full flex items-center justify-between text-left text-zinc-100 hover:text-[#cfaf70] transition-colors focus:outline-none cursor-pointer group"
                    >
                      <span className="font-sans text-[13px] sm:text-[14px] font-normal tracking-wide group-hover:translate-x-0.5 transition-transform duration-300">
                        {item.question}
                      </span>
                      
                      {/* Premium caret indicators */}
                      <span className="text-[11px] font-mono text-[#cfaf70] tracking-widest pl-4 shrink-0 font-bold">
                        {isOpen ? 'v' : '^'}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: "auto", opacity: 1, marginTop: 14 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-zinc-300 text-xs sm:text-[13px] leading-relaxed font-sans font-light pr-4 bg-black/20 p-2.5 rounded border-l border-[#cfaf70]/20">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* STORY MOOCKUP PLAYER MODAL */}
      <AnimatePresence>
        {activeStoryVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl rounded-xl border border-zinc-805 bg-luxury-card p-4 overflow-hidden shadow-2xl"
            >
              <div className="flex justify-between items-center pb-2 mb-4 border-b border-zinc-900">
                <span className="text-xs font-mono text-gold-primary tracking-widest uppercase">Billstone Cinema &bull; Selected Review</span>
                <button
                  id="close-video-modal"
                  onClick={() => setActiveStoryVideo(null)}
                  className="rounded bg-zinc-900/80 px-3 py-1 text-xs text-zinc-400 hover:text-zinc-100 transition cursor-pointer"
                >
                  Close Cinema &times;
                </button>
              </div>

              {/* Real YouTube Embed Player Aspect */}
              <div className="relative aspect-video w-full bg-black rounded-lg overflow-hidden shadow-inner">
                {activeStoryVideo.startsWith('instagram_') ? (
                  <iframe
                    src={`https://www.instagram.com/p/${activeStoryVideo.replace('instagram_', '')}/embed`}
                    title="Billstone Promotional Video"
                    frameBorder="0"
                    scrolling="no"
                    allow="encrypted-media"
                    className="w-full h-full absolute inset-0"
                  />
                ) : (
                  <iframe
                    src={`https://www.youtube.com/embed/${activeStoryVideo}?autoplay=1`}
                    title="Billstone Ambassador Video Reviews"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full absolute inset-0"
                  />
                )}
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Stream Source: YouTube Official Live Reviews</span>
                <span className="text-[#cfaf70]">Protected &bull; Billstone Atelier Network</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
