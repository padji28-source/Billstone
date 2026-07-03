import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, Key, Lock, Layers, Eye, Smartphone, Cpu, Check, ArrowRight, 
  MapPin, Calendar, Clock, Crown, Sparkles, ChevronRight, CornerDownRight 
} from 'lucide-react';

interface PrivateVaultViewProps {
  onBackToHome: () => void;
}

export default function PrivateVaultView({ onBackToHome }: PrivateVaultViewProps) {
  // Configurator Hook States
  const [vaultType, setVaultType] = useState<'walk-in' | 'master' | 'executive'>('master');
  const [winderCount, setWinderCount] = useState<number>(16);
  const [armorGrade, setArmorGrade] = useState<'Grade-I' | 'Grade-III' | 'Grade-V'>('Grade-III');
  const [finish, setFinish] = useState<'macassar' | 'carbon' | 'crimson-leather' | 'alcantara'>('macassar');
  const [ledColor, setLedColor] = useState<'warm' | 'amber' | 'royal-blue' | 'ruby'>('amber');
  const [drawerOpenIndex, setDrawerOpenIndex] = useState<number | null>(null);

  // Consultation Form States
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<'Jakarta' | 'Singapore' | 'Surabaya' | 'Manila'>('Jakarta');
  const [notes, setNotes] = useState('');

  // Calculate customized estimate price based on premium attributes
  const calculatePrice = () => {
    let base = 25000;
    if (vaultType === 'walk-in') base = 75000;
    if (vaultType === 'executive') base = 48000;

    const winderCost = winderCount * 450;
    const armorMultiplier = armorGrade === 'Grade-I' ? 1 : armorGrade === 'Grade-III' ? 1.4 : 1.9;
    const finishAdd = finish === 'macassar' || finish === 'crimson-leather' ? 3500 : 2000;

    return Math.round((base + winderCost + finishAdd) * armorMultiplier);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setFormSubmitted(true);
  };

  const finishLabels = {
    macassar: 'Classic Macassar Ebony wood veneer',
    carbon: 'T300 Matte Structural Carbon fiber',
    'crimson-leather': 'Crimson Tuscan milled leather',
    alcantara: 'Imperial Sandstone Alcantara upholstery'
  };

  const ledAccentClasses = {
    warm: 'bg-yellow-100/90 shadow-[0_0_15px_rgba(254,243,199,0.7)]',
    amber: 'bg-amber-500/90 shadow-[0_0_15px_rgba(245,158,11,0.7)]',
    'royal-blue': 'bg-blue-500/90 shadow-[0_0_15px_rgba(59,130,246,0.7)]',
    ruby: 'bg-rose-600/90 shadow-[0_0_15px_rgba(225,29,72,0.7)]'
  };

  return (
    <div id="private-vault-view" className="bg-[#050505] text-zinc-100 min-h-screen">
      
      {/* 1. HERO BANNER WITH LUXURY OVERLAYS */}
      <section className="relative h-[55vh] md:h-[65vh] flex items-center justify-center overflow-hidden border-b border-zinc-900 bg-black">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://billstoneofficial.com/wp-content/uploads/2026/05/Private-Vault-Cognar-1.webp" 
            alt="Luxury Vault Room Interior Architecture" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-[0.35] scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
          {/* Subtle gold grid light effect */}
          <div className="absolute inset-0 bg-[radial-gradient(#cfaf70_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <button 
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-[0.25em] text-[#cfaf70] hover:text-white transition duration-300 group"
          >
            <span className="group-hover:-translate-x-1 transition duration-200">&larr;</span> Back to Collections
          </button>

          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.4em] font-mono text-gold-primary uppercase font-bold block">
              Bespoke Security Architecture
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-tight">
              BILLSTONE <span className="font-normal italic text-gold-primary">PRIVATE VAULT</span>
            </h1>
            <div className="h-[1px] w-28 bg-gold-primary/40 mx-auto mt-4" />
          </div>

          <p className="text-zinc-400 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-light">
            Billstone Private Vault is where your world-class investment gets its own custom-engineered display system. Designed around the precise metrics of how you collect, preview, secure, and experience your horological masterpieces.
          </p>
        </div>
      </section>

      {/* 2. THE THREE CORE MANIFESTATIONS SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-zinc-900/60">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-zinc-950/40 border border-zinc-900/80 p-8 rounded-2xl space-y-4 hover:border-[#cfaf70]/20 transition duration-300">
            <div className="h-10 w-10 bg-[#cfaf70]/5 border border-[#cfaf70]/20 rounded-xl flex items-center justify-center text-[#cfaf70]">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="font-serif text-lg text-zinc-100">Bespoke Architectural Integration</h3>
            <p className="text-zinc-400 text-xs leading-relaxed font-light">
              We seamlessly integrate watch winders, jewelry compartmentalization, and high-security safes directly inside your existing walk-in closets, cabinet wardrobes, or secure vault rooms without altering room lines.
            </p>
          </div>

          <div className="bg-zinc-950/40 border border-zinc-900/80 p-8 rounded-2xl space-y-4 hover:border-[#cfaf70]/20 transition duration-300">
            <div className="h-10 w-10 bg-[#cfaf70]/5 border border-[#cfaf70]/20 rounded-xl flex items-center justify-center text-[#cfaf70]">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="font-serif text-lg text-zinc-100">Grade High-Security Armoring</h3>
            <p className="text-zinc-400 text-xs leading-relaxed font-light">
              From heavy Japanese carbon steel cores to advanced anti-seismic anchoring, drill-proof Manganese plate shields, and complex active deadbolts designed to defy specialized mechanical intrusions.
            </p>
          </div>

          <div className="bg-zinc-950/40 border border-zinc-900/80 p-8 rounded-2xl space-y-4 hover:border-[#cfaf70]/20 transition duration-300">
            <div className="h-10 w-10 bg-[#cfaf70]/5 border border-[#cfaf70]/20 rounded-xl flex items-center justify-center text-[#cfaf70]">
              <Cpu className="h-5 w-5" />
            </div>
            <h3 className="font-serif text-lg text-zinc-100">Dynamic Biometric Safeguard</h3>
            <p className="text-zinc-400 text-xs leading-relaxed font-light">
              Secured by multi-spectral fingerprint bio-scanners, electronic heavy lock pads, and optional API smart home controller ties that log access events in absolute secrecy and discretion.
            </p>
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE VAULT CONFIGURATOR (THE HERO WORKSPACE) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        <div className="text-center space-y-3 mb-16">
          <span className="text-[9px] tracking-[0.3em] font-mono text-zinc-500 uppercase block">Interactive Studio</span>
          <h2 className="font-serif text-2xl sm:text-3.5xl font-light text-white">
            DESIGN YOUR <span className="text-[#cfaf70] italic">PRIVATE VAULT</span>
          </h2>
          <p className="text-zinc-400 text-xs max-w-md mx-auto leading-relaxed">
            Customize layout size, rotor capacity, structural armoring grade, drawer materials, and premium lighting tones to view instant layout previews.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LEFT: Configurator Options (5 Cols) */}
          <div className="col-span-1 lg:col-span-5 bg-zinc-950/60 border border-zinc-900/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              {/* Option 1: Layout Core Type */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-widest text-[#cfaf70] block">1. Form Factor & Class</label>
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => { setVaultType('master'); setWinderCount(16); }}
                    className={`p-3 rounded-xl border text-center transition cursor-pointer ${vaultType === 'master' ? 'bg-[#cfaf70]/10 border-[#cfaf70] text-white' : 'border-zinc-850 bg-black/40 text-zinc-400 hover:text-white'}`}
                  >
                    <span className="block text-xs font-semibold">Master</span>
                    <span className="text-[9px] text-zinc-500 font-mono block mt-1">Mid Cabinet</span>
                  </button>

                  <button 
                    onClick={() => { setVaultType('executive'); setWinderCount(32); }}
                    className={`p-3 rounded-xl border text-center transition cursor-pointer ${vaultType === 'executive' ? 'bg-[#cfaf70]/10 border-[#cfaf70] text-white' : 'border-zinc-850 bg-black/40 text-zinc-400 hover:text-white'}`}
                  >
                    <span className="block text-xs font-semibold">Executive</span>
                    <span className="text-[9px] text-zinc-500 font-mono block mt-1">Tall Cabinet</span>
                  </button>

                  <button 
                    onClick={() => { setVaultType('walk-in'); setWinderCount(64); }}
                    className={`p-3 rounded-xl border text-center transition cursor-pointer ${vaultType === 'walk-in' ? 'bg-[#cfaf70]/10 border-[#cfaf70] text-white' : 'border-zinc-850 bg-black/40 text-zinc-400 hover:text-white'}`}
                  >
                    <span className="block text-xs font-semibold">Armored Room</span>
                    <span className="text-[9px] text-zinc-500 font-mono block mt-1">Walk-In</span>
                  </button>
                </div>
              </div>

              {/* Option 2: Winder Capacity */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-widest text-[#cfaf70] block">2. Watch Winder Cores ({winderCount} Rotors)</label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min={vaultType === 'master' ? 8 : vaultType === 'executive' ? 16 : 32}
                    max={vaultType === 'master' ? 24 : vaultType === 'executive' ? 48 : 128}
                    step={8}
                    value={winderCount}
                    onChange={(e) => setWinderCount(Number(e.target.value))}
                    className="flex-1 accent-[#cfaf70] cursor-ew-resize h-1 bg-zinc-800 rounded-lg outline-none"
                  />
                  <span className="w-12 text-center text-xs font-mono font-bold bg-zinc-900 border border-zinc-850 py-1 rounded inline-block text-white">
                    {winderCount}
                  </span>
                </div>
              </div>

              {/* Option 3: Heavy Armoring Grade */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-widest text-[#cfaf70] block">3. Ballstone Security Level</label>
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => setArmorGrade('Grade-I')}
                    className={`p-2.5 rounded-xl border text-center text-xs transition cursor-pointer font-medium ${armorGrade === 'Grade-I' ? 'bg-[#cfaf70]/15 border-[#cfaf70] text-white' : 'border-zinc-850 bg-black/40 text-zinc-500 hover:text-zinc-200'}`}
                  >
                    Grade I Armor
                  </button>
                  <button 
                    onClick={() => setArmorGrade('Grade-III')}
                    className={`p-2.5 rounded-xl border text-center text-xs transition cursor-pointer font-medium ${armorGrade === 'Grade-III' ? 'bg-[#cfaf70]/15 border-[#cfaf70] text-white' : 'border-zinc-850 bg-black/40 text-zinc-500 hover:text-zinc-200'}`}
                  >
                    Grade III Elite
                  </button>
                  <button 
                    onClick={() => setArmorGrade('Grade-V')}
                    className={`p-2.5 rounded-xl border text-center text-xs transition cursor-pointer font-medium ${armorGrade === 'Grade-V' ? 'bg-[#cfaf70]/15 border-[#cfaf70] text-white' : 'border-zinc-850 bg-black/40 text-zinc-500 hover:text-zinc-200'}`}
                  >
                    Grade V Vault
                  </button>
                </div>
              </div>

              {/* Option 4: Drawer Finishes */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-widest text-[#cfaf70] block">4. Atelier Hand-Finishes</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'macassar', label: 'Macassar Ebony' },
                    { id: 'carbon', label: 'Matte Carbon Fiber' },
                    { id: 'crimson-leather', label: 'Tuscan Crimson' },
                    { id: 'alcantara', label: 'Sandstone Alcantara' }
                  ].map((fin) => (
                    <button
                      key={fin.id}
                      onClick={() => setFinish(fin.id as any)}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${finish === fin.id ? 'bg-[#cfaf70]/10 border-[#cfaf70] text-white' : 'border-zinc-850 bg-black/40 text-zinc-400 hover:text-white'}`}
                    >
                      <span className={`h-3.5 w-3.5 rounded-full shrink-0 border border-black/30 ${
                        fin.id === 'macassar' ? 'bg-[#3b2d22]' :
                        fin.id === 'carbon' ? 'bg-[#18181b]' :
                        fin.id === 'crimson-leather' ? 'bg-[#881337]' : 'bg-[#e4e4e7]'
                      }`} />
                      <span className="truncate">{fin.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 5: Ambient LED Glow Choice */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-widest text-[#cfaf70] block">5. Showcase LED Ambient Tone</label>
                <div className="flex gap-3">
                  {[
                    { id: 'warm', label: 'Warm', color: 'bg-yellow-105' },
                    { id: 'amber', label: 'Amber', color: 'bg-amber-500' },
                    { id: 'royal-blue', label: 'Royal', color: 'bg-blue-600' },
                    { id: 'ruby', label: 'Ruby', color: 'bg-rose-600' }
                  ].map((led) => (
                    <button
                      key={led.id}
                      onClick={() => setLedColor(led.id as any)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border text-xs transition cursor-pointer capitalize font-medium ${ledColor === led.id ? 'border-[#cfaf70] text-white bg-zinc-900' : 'border-transparent bg-zinc-900/40 text-zinc-500 hover:text-zinc-300'}`}
                    >
                      <span className={`h-2.5 w-2.5 rounded-full ${led.color}`} />
                      <span>{led.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="pt-6 border-t border-zinc-900 bg-black/30 -mx-6 px-6 -mb-6 pb-6 rounded-b-2xl">
              <span className="text-[9px] uppercase tracking-2 font-mono text-zinc-500">Estimate Investment</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xl sm:text-2xl font-serif text-white font-semibold">
                  USD {calculatePrice().toLocaleString()}+
                </span>
                <span className="text-[9px] text-[#cfaf70] font-mono tracking-wider font-semibold uppercase">
                  Fully Customized
                </span>
              </div>
              <p className="text-[10px] text-zinc-500 mt-2 leading-relaxed">
                *Prices exclude dynamic custom tax, tailored delivery layouts, and local room civil works. Use inquiry below to secure detailed PDF engineering blueprints.
              </p>
            </div>

          </div>

          {/* RIGHT: Visual Canvas (7 Cols) */}
          <div className="col-span-1 lg:col-span-7 bg-[#0b0b0b] border border-zinc-900/80 rounded-2xl p-6 sm:p-10 flex flex-col justify-between items-center relative overflow-hidden min-h-[500px]">
            {/* Ambient Background safe glow */}
            <div className="absolute inset-x-0 top-0 h-44 bg-[#cfaf70]/5 blur-[80px] pointer-events-none" />
            
            {/* Guide Text */}
            <div className="w-full text-center sm:text-left z-10 flex justify-between items-center border-b border-zinc-900/60 pb-4">
              <div>
                <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#cfaf70]">Atelier Preview Mode</span>
                <h3 className="text-sm font-semibold tracking-wide text-zinc-100 capitalize">
                  {vaultType === 'master' ? 'Master Premium Safe' : vaultType === 'executive' ? 'Executive Tall safe' : 'Bespoke Walk-in Secured Vault'}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[9px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-850 font-mono text-zinc-400 capitalize">
                  {finishLabels[finish].split(' ')[1]} style
                </span>
              </div>
            </div>

            {/* Rendering the Safe representation cabinet physically */}
            <div className="my-8 relative w-64 h-[380px] sm:w-72 sm:h-[420px] bg-zinc-950 border-4 border-zinc-800 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col justify-between p-4 transform perspective-1000">
              
              {/* Premium Top micro bezel highlight */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800" />
              
              {/* LED Spot Highlight glows (updates based on state!) */}
              <div className="absolute top-2 inset-x-4 h-1 flex justify-between px-6 pointer-events-none">
                <div className={`h-2.5 w-6 rounded-full blur-sm transition-all duration-500 ${ledAccentClasses[ledColor]}`} />
                <div className={`h-2.5 w-6 rounded-full blur-sm transition-all duration-500 ${ledAccentClasses[ledColor]}`} />
              </div>

              {/* Steel active lock mechanism design */}
              <div className="flex justify-between items-center bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl">
                <div className="flex items-center gap-1.5">
                  <FingerprintScannerGlow isActive={true} />
                  <div>
                    <span className="text-[7.5px] font-mono uppercase text-[#cfaf70] tracking-wider block">Bio Lock v4</span>
                    <span className="text-[7px] text-emerald-400 block font-mono">Secured &bull; Locked</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="h-5 w-5 bg-zinc-950 rounded border border-zinc-800 flex items-center justify-center text-[7.5px] font-mono text-[#cfaf70]">
                    P
                  </div>
                  <div className="h-5 w-5 bg-zinc-950 rounded border border-zinc-805 flex items-center justify-center text-[7.5px] font-mono text-zinc-400">
                    *
                  </div>
                </div>
              </div>

              {/* Winder block array (generates columns/rows dynamically!) */}
              <div className="flex-1 my-4 grid grid-cols-4 gap-2.5 bg-zinc-950 border border-zinc-900/60 p-3 rounded-xl overflow-y-auto">
                {Array.from({ length: Math.min(16, winderCount) }).map((_, idx) => (
                  <div 
                    key={idx} 
                    className="aspect-square rounded-lg bg-zinc-900 border border-zinc-850 flex items-center justify-center relative overflow-hidden group/rotor"
                  >
                    {/* Glowing LED status on rotors */}
                    <div className="absolute top-0.5 right-0.5 h-1 w-1 rounded-full bg-emerald-400" />
                    
                    {/* Spinning watch ring representation */}
                    <motion.div 
                      className="h-[80%] w-[80%] rounded-full border-2 border-dashed border-zinc-800 flex items-center justify-center"
                      animate={{ rotate: 360 }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 8, 
                        ease: "linear",
                        delay: idx * 0.45 
                      }}
                    >
                      {/* Watch crown center */}
                      <div className="h-2.5 w-4 bg-[#cfaf70]/80 rounded-sm border border-black/40 rotate-[35deg]" />
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* Bottom Accessory drawers (can be hovered/clicked to slide open) */}
              <div className="space-y-2">
                {[
                  { id: 1, label: 'Secured Jewelry Deck' },
                  { id: 2, label: 'Atelier Vault Drawer' }
                ].map((draw) => (
                  <div 
                    key={draw.id}
                    onClick={() => setDrawerOpenIndex(drawerOpenIndex === draw.id ? null : draw.id)}
                    className="relative cursor-pointer select-none"
                  >
                    <motion.div
                      animate={{ 
                        y: drawerOpenIndex === draw.id ? 10 : 0,
                        scale: drawerOpenIndex === draw.id ? 0.97 : 1,
                        borderColor: drawerOpenIndex === draw.id ? '#cfaf70' : '#27272a'
                      }}
                      className="bg-zinc-900 border border-zinc-850 p-2.5 rounded-lg flex items-center justify-between text-[10px] text-zinc-100 font-medium group transition duration-300"
                    >
                      <span className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full border border-black/40 ${
                          finish === 'macassar' ? 'bg-[#3b2d22]' :
                          finish === 'carbon' ? 'bg-[#18181b]' :
                          finish === 'crimson-leather' ? 'bg-[#881337]' : 'bg-[#e4e4e7]'
                        }`} />
                        <span>{draw.label}</span>
                      </span>
                      <span className="text-[8px] font-mono text-zinc-500 group-hover:text-gold-primary transition">
                        {drawerOpenIndex === draw.id ? 'CLOSE DRAWER' : 'TAP TO OPEN'}
                      </span>
                    </motion.div>
                    
                    {/* Opened drawer representation detailing watches inside on slider */}
                    <AnimatePresence>
                      {drawerOpenIndex === draw.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 45 }}
                          exit={{ opacity: 0, height: 0 }}
                          className="bg-black/80 rounded-b-lg border-x border-b border-[#cfaf70]/30 overflow-hidden flex items-center justify-around px-4"
                        >
                          <div className="text-[7.5px] font-mono text-zinc-500 uppercase tracking-widest">
                            Soft Felt Layout
                          </div>
                          <div className="flex gap-2">
                            <span className="h-3.5 w-3.5 bg-rose-950 border border-red-800/40 rounded-full" />
                            <span className="h-3.5 w-3.5 bg-yellow-950 border border-amber-800/40 rounded-full" />
                            <span className="h-3.5 w-3.5 bg-zinc-900 border border-zinc-700/40 rounded-full" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

            </div>

            {/* Interactive instructions */}
            <div className="text-center z-10">
              <span className="text-[10px] text-zinc-500 leading-normal flex items-center justify-center gap-2">
                <Crown className="h-3 w-3 text-gold-primary" /> Click onto drawer boxes or customize left dials.
              </span>
            </div>

          </div>

        </div>

      </section>

      {/* 4. CHRONO SPECIFICATIONS SECTION */}
      <section className="py-24 bg-[#0a0a0a] border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#cfaf70] block">
                ATELIER BENCHMARKS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-white leading-tight">
                Designed to defy <br />
                <span className="font-normal italic text-[#cfaf70]">generations of friction.</span>
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                Every Billstone Private Vault safe block utilizes advanced microprocessors with individual winder controls to maintain constant gravitational rotations. Custom programmed rotational cycles guarantee optimal kinetic energy transfer to high-complication calibers without over-stressing critical spiral springs.
              </p>

              <div className="space-y-4 pt-4">
                {[
                  { title: 'Anti-Intrusion Steel Door Plate', spec: '12mm Manganese steel combined with Grade-4 lock casing.' },
                  { title: 'Independent Bluetooth Customizer', spec: 'Adjust rotations-per-day indices (350 - 1950 RPD) with smartphone.' },
                  { title: 'Thermal Fire Shield Core', spec: 'Certified 90 minutes of absolute security under active high fires.' },
                  { title: 'Atelier Felt & Alcantara', spec: 'Moisture absorptive, anti-scratch non-magnetic linings.' }
                ].map((spec, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="h-5 w-5 bg-[#cfaf70]/10 border border-[#cfaf70]/30 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-gold-primary">
                      <Check className="h-3 w-3" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-200">{spec.title}</h4>
                      <p className="text-[11px] text-zinc-500">{spec.spec}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://billstoneofficial.com/wp-content/uploads/2026/05/Cognac-7.webp" 
                alt="Precision mechanical safe winder details" 
                referrerPolicy="no-referrer"
                className="rounded-2xl border border-zinc-900 object-cover h-64 w-full"
              />
              <img 
                src="https://billstoneofficial.com/wp-content/uploads/2026/05/cognac-16.webp" 
                alt="Wooden luxury casing details" 
                referrerPolicy="no-referrer"
                className="rounded-2xl border border-zinc-900 object-cover h-64 w-full mt-6"
              />
            </div>

          </div>

        </div>
      </section>

      {/* 5. PRIVACY CONSULTATION RESERVATION FORM */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-zinc-950/80 border border-[#cfaf70]/25 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          {/* Decorative Corner subtle lines */}
          <div className="absolute top-0 right-0 h-24 w-24 border-t border-r border-[#cfaf70]/20 rounded-tr-3xl shrink-0" />
          
          <div className="text-center space-y-4 max-w-xl mx-auto mb-10">
            <span className="text-[10px] tracking-[0.3em] font-mono text-[#cfaf70] uppercase font-bold block">
              VIP Bespoke Concierge
            </span>
            <h2 className="font-serif text-2xl sm:text-3.5xl font-light text-white">
              SECURE YOUR <span className="italic text-gold-primary">BLUEPRINT INQUIRY</span>
            </h2>
            <div className="h-[1px] w-20 bg-[#cfaf70]/30 mx-auto" />
            <p className="text-zinc-400 text-xs leading-relaxed font-light">
              Submit your inquiry details below. Our certified high-security engineers and Atelier designers will draft customized blueprints and schedule private physical viewing calls.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <motion.form 
                key="form-inquiry"
                onSubmit={handleFormSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold block">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Adrian Kusuma" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-zinc-900/60 border border-zinc-850/80 rounded-xl px-4 py-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#cfaf70]/60 transition"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold block">Private Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. collector@luxurymail.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-zinc-900/60 border border-zinc-850/80 rounded-xl px-4 py-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#cfaf70]/60 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold block">Secure Mobile / WhatsApp</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +62 811-2345-6789" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-zinc-900/60 border border-zinc-850/80 rounded-xl px-4 py-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#cfaf70]/60 transition"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold block">Bespoke Gallery Location</label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value as any)}
                      className="w-full bg-zinc-900/60 border border-zinc-850/80 rounded-xl px-4 py-3 text-xs text-zinc-100 focus:outline-none focus:border-[#cfaf70]/60 focus:bg-zinc-950 transition"
                    >
                      <option value="Jakarta">Jakarta Plaza Indonesia Boutique</option>
                      <option value="Singapore">Singapore Orchard Road Salon</option>
                      <option value="Surabaya">Surabaya Tunjungan Engraving Suite</option>
                      <option value="Manila">Manila Shangri-La VIP Suite</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold block">Collection Metrics & Special Directives</label>
                  <textarea 
                    rows={4}
                    placeholder="Describe your current watch count, custom fingerprint security demands, wood vanity choices, or architectural requests..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-zinc-900/60 border border-zinc-850/80 rounded-xl px-4 py-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#cfaf70]/60 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#cfaf70] to-[#f3d9a5] text-zinc-950 text-xs font-semibold uppercase tracking-[0.2em] font-display py-4 rounded-xl cursor-pointer hover:brightness-105 hover:shadow-[0_0_20px_rgba(207,175,112,0.3)] transition-all duration-300 active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  <span>REQUEST VIP PRIVATE BLUEPRINT CALL</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.form>
            ) : (
              <motion.div 
                key="form-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-6"
              >
                <div className="h-16 w-16 bg-[#cfaf70]/10 border border-[#cfaf70] rounded-full flex items-center justify-center text-gold-primary mx-auto animate-bounce">
                  <Shield className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-zinc-100">Blueprints Request Logged</h3>
                  <p className="text-zinc-400 text-xs max-w-sm mx-auto leading-relaxed">
                    Pleasure, <span className="text-[#cfaf70] font-semibold">{name}</span>. Your private dossier has been logged into our secure server. An atelier concierge from <span className="text-white font-medium">{city}</span> will contact you within 2 business hours via secure phone call.
                  </p>
                </div>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold text-[#cfaf70] hover:text-white transition cursor-pointer border border-[#cfaf70]/20 hover:border-[#cfaf70]/60 bg-zinc-950 px-4 py-2 rounded-full"
                >
                  Submit Another Consultation
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 6. BOTTOM BACK HOME Call-to-action */}
      <section className="py-12 text-center bg-black/60 border-t border-zinc-900/50">
        <button
          onClick={onBackToHome}
          className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 hover:text-[#cfaf70] transition duration-300"
        >
          &larr; Exit Suite &bull; Return Home
        </button>
      </section>

    </div>
  );
}

// Custom UI Scanner Micro interaction
function FingerprintScannerGlow({ isActive }: { isActive: boolean }) {
  return (
    <div className="relative h-6 w-6 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center overflow-hidden">
      <div className={`absolute inset-0.5 rounded-full ${isActive ? 'bg-emerald-500/10' : 'bg-red-500/10'} flex items-center justify-center`}>
        <div className={`h-2.5 w-2.5 rounded-full ${isActive ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]'}`} />
      </div>
      <div className="absolute inset-y-0 w-full flex flex-col justify-between pointer-events-none">
        <motion.div 
          className="h-[1px] w-full bg-emerald-400 shadow-[0_0_4px_rgba(52,211,153,0.7)]"
          animate={{ y: [0, 22, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
