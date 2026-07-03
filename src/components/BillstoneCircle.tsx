import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, Calendar, Sparkles, Send, Check, Award, Compass, Users, 
  Star, ArrowRight, Play, Globe, Tv, X, ExternalLink 
} from 'lucide-react';

interface BillstoneCircleProps {
  onDiscoverMore?: () => void;
}

export default function BillstoneCircle({ onDiscoverMore }: BillstoneCircleProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [activeRegion, setActiveRegion] = useState<string>('all');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    socialHandle: '',
    collectionSize: '1-5 Watches',
    interest: 'Bespoke Watch Safe',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const influencerVideos = [
    {
      creator: "Supercar Blondie",
      handle: "@supercarblondie",
      location: "United States",
      region: "US",
      videoId: "WlIxU4kSi1g",
      thumbnail: "https://img.youtube.com/vi/WlIxU4kSi1g/hqdefault.jpg",
      tagline: "Unveiling the $3 Million Bespoke Safe Core",
      desc: "Step inside the future of biometric protective enclosures. Discover why the world's most high-profile luxury creators trust Billstone's futuristic integration."
    },
    {
      creator: "Elizabeth Hugen",
      handle: "@lizzieinlace",
      location: "United States",
      region: "US",
      videoId: "NH5Iu8QFz6c",
      thumbnail: "https://img.youtube.com/vi/NH5Iu8QFz6c/hqdefault.jpg",
      tagline: "Discerning Jewelry & Timepiece Organization",
      desc: "An elegant, comprehensive review highlighting custom-designed felt sliding shelves, secret partitions, and luxurious vanity combinations."
    },
    {
      creator: "Manny Khoshbin",
      handle: "@Mannykhoshbin",
      location: "United States",
      region: "US",
      videoId: "bOWqefybDmc",
      thumbnail: "https://img.youtube.com/vi/bOWqefybDmc/hqdefault.jpg",
      tagline: "Hypercar Mansion Vault System Integration",
      desc: "Billionaire car collector Manny Khoshbin gives an intimate walkthrough from his personal garage vault, showcasing his high-capacity Enigma custom safes."
    },
    {
      creator: "Ben Sumadiwiria",
      handle: "@supercoolben",
      location: "Indonesia",
      region: "ID",
      videoId: "FqUPIWem1VM",
      thumbnail: "https://img.youtube.com/vi/FqUPIWem1VM/hqdefault.jpg",
      tagline: "Jakarta Collector Absolute Tour & Review",
      desc: "A hands-on, high-vibe journey with Ben Sumadiwiria exploring premium leather-milled watch winders and individual motors calibration."
    },
    {
      creator: "Watches Arabized",
      handle: "@watchesarabized",
      location: "United Arab Emirates",
      region: "INT",
      videoId: "RobpQiwS0Ao",
      thumbnail: "https://img.youtube.com/vi/RobpQiwS0Ao/hqdefault.jpg",
      tagline: "The Art of Anti-Magnetic Armor in Dubai",
      desc: "A highly sophisticated technical analysis covering rotational programs (TPD) and Japanese carbon steel core shield properties."
    },
    {
      creator: "Jeff Ouellette",
      handle: "@ffjeffo",
      location: "United States",
      region: "US",
      videoId: "tac7mPuVJMU",
      thumbnail: "https://img.youtube.com/vi/tac7mPuVJMU/hqdefault.jpg",
      tagline: "Preventing Calibration Wear & Spring Fatigue",
      desc: "Expert watchmaker level review analyzing silent rotational cycles and constant kinetic gravity alignment variables."
    },
    {
      creator: "Ari Lasso",
      handle: "@ari_lasso",
      location: "Indonesia",
      region: "ID",
      videoId: "vry_xqjINDA",
      thumbnail: "https://img.youtube.com/vi/vry_xqjINDA/hqdefault.jpg",
      tagline: "Ari Lasso's Personal Music Suite Safe",
      desc: "Legendary Indonesian artist Ari Lasso invites you to his private music studio where he secure-locks his precious heirloom timepieces."
    },
    {
      creator: "Asoong",
      handle: "@the.batikguy",
      location: "Indonesia",
      region: "ID",
      videoId: "TmOnprZqroA",
      thumbnail: "https://img.youtube.com/vi/TmOnprZqroA/hqdefault.jpg",
      tagline: "Cultural Elegance Meets Kinetic Innovation",
      desc: "Deep exploration matching premium hand-woven batik vanity aesthetic lines with modern Japanese mechanical watch rotor speed engineering."
    },
    {
      creator: "Deb Wong",
      handle: "@luxecoffer",
      location: "Singapore",
      region: "INT",
      videoId: "ezf-6yPPgRU",
      thumbnail: "https://img.youtube.com/vi/ezf-6yPPgRU/hqdefault.jpg",
      tagline: "Selecting Safe Linings for Multi-Million Portfolios",
      desc: "Luxury Singapore curator walkthrough sharing guidelines on keeping moisture out and managing valuable sapphire gems elegantly."
    }
  ];

  const members = [
    {
      name: "Manny Khoshbin",
      tag: "Real Estate Mogul & Car Collector",
      quote: "My luxury watches aren't just tools, they are mechanical art. Billstone winders keep my timepieces wound perfectly, safely, and looking majestic in my vault rooms.",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Supercar Blondie",
      tag: "Global Automotive Icon & Creator",
      quote: "When you have variables of highly complicated tourbillons, regular storage isn't enough. Billstone provides beautiful, highly secure biometric safes matching my passion for hypercars.",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Ari Lasso",
      tag: "Legendary Musician & Watch Enthusiast",
      quote: "Setiap jam adalah rekaman perjalanan hidup. Menyimpannya di Billstone memberikan ketenangan pikiran karena motornya sangat sunyi dan dilindungi sidik jari saya sendiri.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
    }
  ];

  const perks = [
    {
      title: "Direct Clockmaster Hotline",
      desc: "Instant privilege chat line to our master watchmaking chronometer engineers to calibrate Rotations Per Day (TPD) for custom calibers.",
      icon: <Award className="h-6 w-6 text-gold-primary" />
    },
    {
      title: "Limited Release Selections",
      desc: "First rights to secure individual numbered prototypes, rare timber custom batches, and special high-capacity safes before general reveal.",
      icon: <Sparkles className="h-6 w-6 text-gold-primary" />
    },
    {
      title: "Bespoke Mansion Tailoring",
      desc: "Tailored design matching your interior architecture. Includes on-site laser measurement and fingerprint registry setup by global security experts.",
      icon: <ShieldCheck className="h-6 w-6 text-gold-primary" />
    },
    {
      title: "VIP International Galas",
      desc: "Personal VIP passes to our private collectors cocktail dinners, held annually in Beverly Hills, Geneva, St. Moritz, Tokyo, and Jakarta.",
      icon: <Calendar className="h-6 w-6 text-gold-primary" />
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-luxury-bg text-zinc-100 min-h-screen font-sans"
    >
      {/* 1. CINEMATIC HERO */}
      <section className="relative h-[65vh] sm:h-[75vh] flex items-center justify-center overflow-hidden border-b border-zinc-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg via-black/70 to-black/30 z-10" />
          <img
            src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1600"
            alt="Billstone Circle Luxury Environment"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-105 animate-[pulse_12s_infinite_alternate]"
          />
        </div>

        <div className="relative z-15 text-center px-4 max-w-4xl mx-auto space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 border border-gold-primary/30 px-3 py-1.5 rounded-full bg-gold-primary/5 text-gold-primary text-[10px] tracking-[0.2em] uppercase font-display mb-2"
          >
            <Users className="h-3 w-3" />
            The Private Collective
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-3.5xl sm:text-6xl font-light tracking-tight text-white leading-tight"
          >
            Welcome to the <br />
            <span className="font-normal italic text-gold-primary">Billstone Circle</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto text-zinc-350 text-sm sm:text-base leading-relaxed font-light"
          >
            An elite global community where passionate chronometer collectors, masters of horology, and state guardians come together to celebrate mechanical mastery.
          </motion.p>
        </div>
      </section>

      {/* 2. CIRCLE THE COLLECTIVE (TESTIMONIAL GRID) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-serif text-2xl sm:text-4xl font-light tracking-widest text-gold-primary uppercase gold-text-shadow">
            THE COLLECTIVE VOICES
          </h2>
          <div className="h-px w-20 bg-gold-primary/40 mx-auto" />
          <p className="text-zinc-400 text-xs sm:text-sm font-sans max-w-lg mx-auto">
            From premier Beverly Hills garages to Swiss ateliers, hear from visionaries who entrust their lifelong assets to Billstone systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {members.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, borderColor: 'rgba(212,178,111,0.3)' }}
              className="bg-[#121212]/70 rounded-lg p-8 border border-zinc-900 flex flex-col justify-between relative overflow-hidden group transition-all duration-300"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Star className="h-24 w-24 text-gold-primary" />
              </div>
              
              <div className="space-y-6">
                <span className="text-zinc-650 font-serif text-5xl font-light block">&ldquo;</span>
                <p className="text-zinc-350 text-sm italic font-light leading-relaxed relative z-10">
                  {member.quote}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4 border-t border-zinc-900/60 pt-6">
                <div className="h-12 w-12 rounded-full overflow-hidden border border-gold-primary/30">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="h-full w-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-zinc-200">{member.name}</h4>
                  <p className="text-[10px] text-[#cfaf70] tracking-wider uppercase">{member.tag}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2B. THE GLOBAL INSIDER BROADCASTS (YOUTUBE VIDEOS SHIELD) */}
      <section className="py-24 bg-zinc-950/40 border-t border-b border-zinc-900/60 relative overflow-hidden">
        {/* Subtle decorative gold light vector shadows */}
        <div className="absolute top-1/4 left-1/2 w-96 h-96 bg-gold-primary/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-primary/10 border border-gold-primary/20 rounded-full text-[9px] uppercase tracking-[0.2em] font-mono text-gold-primary font-bold">
              <Tv className="h-3 w-3" /> Live Showcases & Reviews
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-light tracking-widest text-[#cfaf70] uppercase gold-text-shadow">
              CHRONO BROADCASTS
            </h2>
            <div className="h-px w-20 bg-gold-primary/40 mx-auto" />
            <p className="text-zinc-400 text-xs sm:text-sm font-sans max-w-lg mx-auto font-light leading-relaxed">
              Witness world-class collectors, expert horologists, and distinguished creators walk through their legendary acquisitions secured by Billstone bespoke systems.
            </p>

            {/* Premium Category Filter Tabs */}
            <div className="pt-8 flex flex-wrap justify-center gap-2">
              {[
                { id: 'all', label: 'All Dispatches' },
                { id: 'US', label: 'United States' },
                { id: 'ID', label: 'Indonesia' },
                { id: 'INT', label: 'Singapore & UAE' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveRegion(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-widest border transition duration-300 cursor-pointer ${
                    activeRegion === tab.id 
                    ? 'bg-gold-primary text-zinc-950 font-bold border-gold-primary shadow-[0_0_15px_rgba(207,175,112,0.25)]' 
                    : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Videos Grid with staggered entry animations */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {influencerVideos
                .filter(video => activeRegion === 'all' ? true : video.region === activeRegion)
                .map((video, idx) => (
                  <motion.div
                    key={video.videoId}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    whileHover={{ y: -6, borderColor: 'rgba(207,175,112,0.4)' }}
                    className="group bg-[#0d0d0d] rounded-xl border border-zinc-900/90 overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl"
                  >
                    {/* Thumbnail representation */}
                    <div 
                      onClick={() => setSelectedVideoId(video.videoId)}
                      className="relative overflow-hidden aspect-video bg-zinc-950 cursor-pointer"
                    >
                      {/* Thumbnail background */}
                      <img 
                        src={video.thumbnail} 
                        alt={video.creator}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover brightness-75 group-hover:brightness-95 group-hover:scale-105 transition-all duration-500"
                        onError={(e) => {
                          // Fallback to high quality or default if maxres isn't present
                          const target = e.target as HTMLImageElement;
                          if (target.src.includes('hqdefault')) {
                            target.src = `https://img.youtube.com/vi/${video.videoId}/0.jpg`;
                          }
                        }}
                      />
                      
                      {/* Premium Gold overlay screen */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity" />

                      {/* Video source / Live Tag */}
                      <div className="absolute top-3 left-3 bg-red-6 stroke-[1.5] bg-red-600/90 text-white font-mono text-[8px] font-bold tracking-widest uppercase px-2 py-0.5 rounded shadow">
                        Live Review
                      </div>

                      {/* Central breathing play trigger button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-12 w-12 rounded-full bg-black/70 backdrop-blur-md border border-[#cfaf70]/40 flex items-center justify-center text-[#cfaf70] shadow-[0_0_15px_rgba(207,175,112,0.2)] group-hover:scale-110 group-hover:bg-[#cfaf70] group-hover:text-zinc-950 group-hover:border-[#cfaf70] transition-all duration-300">
                          <Play className="h-4 w-4 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>

                    {/* Metadata details block */}
                    <div className="p-6 space-y-3.5 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold tracking-[0.16em] text-gold-primary">
                            {video.creator}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[9px] font-mono text-zinc-500">
                            <Globe className="h-2.5 w-2.5 text-zinc-650" />
                            {video.location}
                          </span>
                        </div>
                        
                        <h3 className="font-serif text-sm font-normal text-zinc-100 group-hover:text-gold-primary transition duration-300 leading-snug line-clamp-1">
                          {video.tagline}
                        </h3>

                        <p className="text-[11px] text-zinc-450 leading-relaxed font-light line-clamp-2">
                          {video.desc}
                        </p>
                      </div>

                      {/* Dispatch footer button */}
                      <div className="pt-3 border-t border-zinc-900/50 flex items-center justify-between">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">{video.handle}</span>
                        <button 
                          onClick={() => setSelectedVideoId(video.videoId)}
                          className="inline-flex items-center gap-1 text-[9px] uppercase font-bold tracking-widest text-[#cfaf70] group-hover:text-white transition duration-300 cursor-pointer"
                        >
                          <span>Play Theater</span>
                          <ArrowRight className="h-2.5 w-2.5 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Embedded Theater Blackout Video Pop-Up Modal */}
      <AnimatePresence>
        {selectedVideoId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-10"
          >
            {/* Backdrop click closer */}
            <div className="absolute inset-0 cursor-crosshair" onClick={() => setSelectedVideoId(null)} />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-w-4xl bg-zinc-950 border border-[#cfaf70]/30 rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(207,175,112,0.15)] z-10"
            >
              {/* Premium Top Bar */}
              <div className="px-5 py-4 bg-zinc-900/60 border-b border-zinc-900/80 flex justify-between items-center select-none">
                <div className="flex items-center gap-2.5">
                  <div className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
                  <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 font-semibold">
                    Exclusive Collector Stream
                  </span>
                </div>
                <button 
                  onClick={() => setSelectedVideoId(null)}
                  className="px-3.5 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition text-[10px] font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Close Stream</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* YouTube 16:9 Iframe Wrapper */}
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideoId}?autoplay=1&rel=0&modestbranding=1`}
                  title="Billstone Official Showcase Review"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-none"
                />
              </div>

              {/* Modal elegant footer */}
              <div className="p-4 bg-zinc-950 text-center select-none">
                <p className="text-[9px] uppercase tracking-[0.25em] text-zinc-500 font-mono">
                  Bespoke Security Architecture By Billstone &bull; Confidentiality Protected
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. PRIVILEGES */}
      <section className="py-24 bg-gradient-to-b from-[#090909] to-luxury-bg border-t border-b border-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-serif text-2xl sm:text-4xl font-light tracking-widest text-gold-primary uppercase gold-text-shadow">
              CIRCLE PRIVILEGES
            </h2>
            <div className="h-px w-20 bg-gold-primary/40 mx-auto" />
            <p className="text-zinc-400 text-xs sm:text-sm max-w-lg mx-auto">
              Membership in the Billstone Circle unlocks an ecosystem of bespoke options designed to pamper absolute masterpieces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {perks.map((perk, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="bg-luxury-card/30 p-6 rounded-lg border border-zinc-900 flex flex-col gap-4 text-center md:text-left hover:bg-luxury-card/60 transition"
              >
                <div className="mx-auto md:mx-0 p-3 rounded-full bg-zinc-900 w-fit border border-zinc-800">
                  {perk.icon}
                </div>
                <h3 className="font-serif text-base font-medium text-zinc-100">{perk.title}</h3>
                <p className="text-zinc-450 text-xs leading-relaxed font-light">{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BE AN OFFICIAL PARTNER / COLLABORATE FORM */}
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-[#121212] border border-gold-primary/20 rounded-2xl p-6 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-radial from-gold-primary/5 to-transparent rounded-full pointer-events-none" />

          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <motion.div
                key="circle-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="text-center space-y-4">
                  <span className="font-display text-[10px] text-gold-primary tracking-[0.25em] uppercase font-bold">Request Invitation</span>
                  <h3 className="font-serif text-2xl sm:text-4xl font-light text-zinc-100">
                    Want to collaborate with Billstone?
                  </h3>
                  <p className="text-zinc-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                    Submit your details. Our private client relations team will assess your collection and contact you under premium discretion.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider block">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Robert Sterling"
                        className="w-full bg-zinc-950/80 border border-zinc-850 rounded px-4 py-3 text-sm text-zinc-200 outline-none focus:border-gold-primary transition"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider block">Direct Email Address</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. robert@sterlingholdings.com"
                        className="w-full bg-zinc-950/80 border border-zinc-850 rounded px-4 py-3 text-sm text-zinc-200 outline-none focus:border-gold-primary transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider block">Phone / WhatsApp Number</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +1 (310) 555-0199"
                        className="w-full bg-zinc-950/80 border border-zinc-850 rounded px-4 py-3 text-sm text-zinc-200 outline-none focus:border-gold-primary transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider block">Instagram / LinkedIn / Website</label>
                      <input
                        type="text"
                        required
                        value={formData.socialHandle}
                        onChange={(e) => setFormData({ ...formData, socialHandle: e.target.value })}
                        placeholder="e.g. @robert_sterling"
                        className="w-full bg-zinc-950/80 border border-zinc-850 rounded px-4 py-3 text-sm text-zinc-200 outline-none focus:border-gold-primary transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider block">Primary Watch Collection Volume</label>
                      <select
                        value={formData.collectionSize}
                        onChange={(e) => setFormData({ ...formData, collectionSize: e.target.value })}
                        className="w-full bg-zinc-950/80 border border-zinc-850 rounded px-4 py-3 text-sm text-zinc-200 outline-none focus:border-gold-primary transition"
                      >
                        <option>1-5 Watches</option>
                        <option>6-15 Watches</option>
                        <option>16-30 Watches</option>
                        <option>30+ Grand Complications</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider block">Primary Systems Interest</label>
                      <select
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full bg-[#080808] border border-zinc-850 rounded px-4 py-3 text-sm text-zinc-200 outline-none focus:border-gold-primary transition"
                      >
                        <option>Bespoke Custom Watch Safe</option>
                        <option>Flagship Enigma Series 16-24 Winders</option>
                        <option>Collaborative Partnership / Influencer Program</option>
                        <option>Corporate Gifting Custom Cabinetry</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider block">Bespoke Requirements / Private Comments</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify wood requests, bulletproof lock requirements, custom sizes, or partnership ideas..."
                      className="w-full bg-zinc-950/80 border border-zinc-850 rounded px-4 py-3 text-sm text-zinc-200 outline-none focus:border-gold-primary transition resize-none"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full gold-gradient hover:opacity-95 active:scale-98 text-zinc-950 font-bold font-display tracking-widest text-xs py-4 rounded-xl shadow-xl transition-all duration-300 flex items-center justify-center gap-2 uppercase cursor-pointer hover:shadow-gold-primary/10"
                    >
                      <span>Submit Membership Request</span>
                      <Send className="h-4 w-4" />
                    </button>
                    <p className="text-center text-[9px] text-zinc-650 font-mono mt-3 uppercase tracking-wider">
                      Subject to strict client confidentiality. No records are shared with third parties.
                    </p>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="circle-success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-8"
              >
                <div className="mx-auto rounded-full bg-gold-primary/10 border border-gold-primary/30 h-16 w-16 flex items-center justify-center text-gold-primary">
                  <Check className="h-8 w-8 stroke-[1.5]" />
                </div>
                
                <div className="space-y-3">
                  <span className="font-display text-[10px] text-gold-primary tracking-[0.25em] uppercase font-bold">Request Logged</span>
                  <h3 className="font-serif text-3xl font-light text-zinc-100">
                    Application Under Review
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-light">
                    Thank you, <span className="font-medium text-white">{formData.name}</span>. Your requirements for <span className="text-gold-primary italic font-serif">{formData.interest}</span> have been routed to the Director of Client Relations.
                  </p>
                </div>

                <div className="p-4 rounded border border-zinc-900 bg-zinc-950 text-left max-w-md mx-auto">
                  <span className="text-[9px] text-zinc-650 font-mono block uppercase tracking-wider mb-2">Private Ticket ID</span>
                  <p className="text-xs text-gold-primary font-mono tracking-widest uppercase">
                    BS-CIRC-{(Math.random() * 100000).toFixed(0)}
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-2">
                    A secure email or WhatsApp thread will be established in approximately 12 to 24 hours. Please keep your ticket ID ready for verification.
                  </p>
                </div>

                <button
                  onClick={() => setFormSubmitted(false)}
                  className="font-display text-[10px] tracking-widest uppercase text-[#cfaf70] hover:text-white transition cursor-pointer"
                >
                  Apply with another entity
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </motion.div>
  );
}
