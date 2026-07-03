import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Compass, Info, Check, RefreshCw, Smartphone, ShieldCheck, Cpu } from 'lucide-react';

interface WatchModel {
  name: string;
  caliber: string;
  tpd: number;
  direction: 'Both' | 'CW' | 'CCW';
  bgTexture: string; // Dial flavor selector
}

interface BrandData {
  brand: string;
  logoLetter: string;
  models: WatchModel[];
}

const WATCH_DATABASE: BrandData[] = [
  {
    brand: 'Rolex',
    logoLetter: 'R',
    models: [
      { name: 'Submariner Date (Cal. 3235)', caliber: '3235', tpd: 650, direction: 'Both', bgTexture: 'rolex-sub' },
      { name: 'Cosmograph Daytona (Cal. 4130)', caliber: '4130', tpd: 800, direction: 'CW', bgTexture: 'rolex-daytona' },
      { name: 'Datejust 41 (Cal. 3235)', caliber: '3235', tpd: 650, direction: 'Both', bgTexture: 'rolex-datejust' },
      { name: 'GMT-Master II (Cal. 3285)', caliber: '3285', tpd: 650, direction: 'Both', bgTexture: 'rolex-gmt' },
      { name: 'Day-Date 40 (Cal. 3255)', caliber: '3255', tpd: 650, direction: 'Both', bgTexture: 'rolex-daydate' }
    ]
  },
  {
    brand: 'Patek Philippe',
    logoLetter: 'PP',
    models: [
      { name: 'Nautilus 5711 (Cal. 26-330 SC)', caliber: '26-330 SC', tpd: 800, direction: 'CCW', bgTexture: 'patek-nautilus' },
      { name: 'Aquanaut 5167 (Cal. 324 SC)', caliber: '324 SC', tpd: 800, direction: 'CCW', bgTexture: 'patek-aquanaut' },
      { name: 'Calatrava Office (Cal. 240 PS)', caliber: '240 PS', tpd: 800, direction: 'CCW', bgTexture: 'patek-calatrava' }
    ]
  },
  {
    brand: 'Audemars Piguet',
    logoLetter: 'AP',
    models: [
      { name: 'Royal Oak (Cal. 4302)', caliber: '4302', tpd: 800, direction: 'Both', bgTexture: 'ap-ro' },
      { name: 'Royal Oak Offshore (Cal. 3126 / 3840)', caliber: '3126', tpd: 800, direction: 'Both', bgTexture: 'ap-offshore' }
    ]
  },
  {
    brand: 'Omega',
    logoLetter: 'Ω',
    models: [
      { name: 'Seamaster Diver 300M (Cal. 8800)', caliber: '8800', tpd: 720, direction: 'Both', bgTexture: 'omega-seamaster' },
      { name: 'Speedmaster Racing (Cal. 9900)', caliber: '9900', tpd: 800, direction: 'CW', bgTexture: 'omega-speedy' }
    ]
  },
  {
    brand: 'Tudor',
    logoLetter: 'T',
    models: [
      { name: 'Black Bay (Cal. MT5602)', caliber: 'MT5602', tpd: 650, direction: 'Both', bgTexture: 'tudor-bb' }
    ]
  },
  {
    brand: 'Tag Heuer',
    logoLetter: 'TH',
    models: [
      { name: 'Carrera Chronograph (Cal. Heuer 02)', caliber: 'Heuer 02', tpd: 800, direction: 'CW', bgTexture: 'tag-carrera' },
      { name: 'Monaco Automatic (Cal. 11)', caliber: 'Calibre 11', tpd: 800, direction: 'Both', bgTexture: 'tag-monaco' }
    ]
  }
];

export default function TpdFinder() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('Rolex');
  
  // Choose standard model default
  const [selectedModel, setSelectedModel] = useState<WatchModel>(WATCH_DATABASE[0].models[0]);

  // Live simulation settings
  const [isRotating, setIsRotating] = useState(true);
  const [simulatedTpd, setSimulatedTpd] = useState<number>(650);
  const [simulatedDir, setSimulatedDir] = useState<'Both' | 'CW' | 'CCW'>('Both');
  const [simulatedLed, setSimulatedLed] = useState(true);
  
  // For bi-directional rotation toggle phase
  const [rotationPhase, setRotationPhase] = useState<'CW' | 'CCW'>('CW');

  // Trigger configuration toast
  const [appliedToast, setAppliedToast] = useState(false);

  // Sync virtual calibrator with selected database model
  useEffect(() => {
    setSimulatedTpd(selectedModel.tpd);
    setSimulatedDir(selectedModel.direction);
  }, [selectedModel]);

  // Handle Bi-directional rotation timing cycles (simulate real luxury winders reversing every 8 seconds)
  useEffect(() => {
    if (simulatedDir !== 'Both' || !isRotating) return;

    const interval = setInterval(() => {
      setRotationPhase((prev) => (prev === 'CW' ? 'CCW' : 'CW'));
    }, 8000);

    return () => clearInterval(interval);
  }, [simulatedDir, isRotating]);

  // Get current degree speed multipliers depending on TPD value matching real motor control logic
  const getSpeedClass = () => {
    if (!isRotating) return '';
    
    let directionStr = 'animate-[spin_4s_linear_infinite]'; // CCW or CW standard
    const activeDir = simulatedDir === 'Both' ? rotationPhase : simulatedDir;

    if (activeDir === 'CCW') {
      directionStr = 'animate-[reverseSpin_4s_linear_infinite]';
    }

    if (simulatedTpd >= 1200) {
      if (activeDir === 'CCW') return 'animate-[reverseSpin_2.2s_linear_infinite]';
      return 'animate-[spin_2.2s_linear_infinite]';
    } else if (simulatedTpd >= 800) {
      if (activeDir === 'CCW') return 'animate-[reverseSpin_3s_linear_infinite]';
      return 'animate-[spin_3s_linear_infinite]';
    }

    return directionStr;
  };

  const activeBrandData = WATCH_DATABASE.find((b) => b.brand === selectedBrand);

  // Search filter across overall database models
  const showSearchResults = searchQuery.trim() !== '';
  const searchResults = showSearchResults
    ? WATCH_DATABASE.flatMap((b) => 
        b.models.map((m) => ({ ...m, brand: b.brand }))
      ).filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.caliber.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleApplyToWinder = () => {
    setAppliedToast(true);
    setTimeout(() => {
      setAppliedToast(false);
    }, 3500);
  };

  // Dial artwork simulators for active selected models
  const renderWatchDial = () => {
    const activeTx = selectedModel.bgTexture;
    
    // Custom SVG mockup renderings with gorgeous Swiss aesthetics, luxurious contrast
    return (
      <div className="absolute inset-0 rounded-full flex items-center justify-center p-2.5">
        <div className="relative w-full h-full rounded-full bg-zinc-950 border-4 border-zinc-800 shadow-2xl flex items-center justify-center overflow-hidden">
          {/* Bezel markers */}
          <div className="absolute inset-0 border border-gold-primary/20 rounded-full" />
          
          {/* Horizontal lines for Nautilus dial */}
          {activeTx.includes('nautilus') && (
            <div className="absolute inset-x-0 inset-y-0 flex flex-col justify-between py-2 opacity-35 bg-gradient-to-b from-blue-950 to-zinc-900">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="h-[2px] w-full bg-[#a3c9f8]/40" />
              ))}
            </div>
          )}

          {/* Sunburst black Tudor or Seamaster wave pattern */}
          {activeTx.includes('seamaster') && (
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_transparent_40%,_black_90%)] flex items-center justify-center">
              <svg className="w-full h-full stroke-gold-primary" viewBox="0 0 100 100">
                <path d="M 0,10 Q 25,20 50,10 T 100,10 M 0,30 Q 25,40 50,30 T 100,30 Z M 0,50 Q 25,60 50,50 T 100,50 M 0,70 Q 25,80 50,70 T 100,70" fill="none" strokeWidth="0.5" />
              </svg>
            </div>
          )}

          {/* Tapisserie texture for Audemars Royal Oak */}
          {activeTx.includes('ap') && (
            <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-[1px] opacity-25 p-[1px]">
              {[...Array(64)].map((_, i) => (
                <div key={i} className="bg-zinc-700 rounded-sm" />
              ))}
            </div>
          )}

          {/* Subdials for Daytona */}
          {activeTx.includes('daytona') && (
            <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-50 scale-90">
              <div className="h-6 w-6 rounded-full border border-zinc-500/50 bg-zinc-900 flex items-center justify-center text-[5px] text-zinc-500">IND</div>
              <div className="h-6 w-6 rounded-full border border-zinc-500/50 bg-zinc-900 flex items-center justify-center text-[5px] text-zinc-500 mt-2">SEC</div>
              <div className="h-6 w-6 rounded-full border border-zinc-500/50 bg-zinc-900 flex items-center justify-center text-[5px] text-zinc-500">MIN</div>
            </div>
          )}

          {/* Hour Indices markers */}
          <div className="absolute inset-2 flex flex-col justify-between items-center py-1">
            <span className="text-[7px] font-bold text-gold-primary font-mono select-none">12</span>
            <span className="text-[7px] font-bold text-white font-mono select-none">6</span>
          </div>
          <div className="absolute inset-2 flex justify-between items-center px-1">
            <span className="text-[7px] font-bold text-white font-mono select-none">9</span>
            <span className="text-[7px] font-bold text-white font-mono select-none">3</span>
          </div>

          {/* Hands with ticking transition mockup */}
          <div className="absolute bottom-1/2 left-1/2 w-[1px] h-[34%] bg-white rounded-full origin-bottom rotate-[45deg]" />
          <div className="absolute bottom-1/2 left-1/2 w-[1.5px] h-[25%] bg-gold-primary rounded-full origin-bottom rotate-[160deg]" />
          <div className="absolute bottom-1/2 left-1/2 w-[0.5px] h-[40%] bg-red-500 origin-bottom rotate-[75deg]" />
          <div className="h-2 w-2 rounded-full bg-gold-primary border border-zinc-950 z-10" />
        </div>
      </div>
    );
  };

  return (
    <div id="tpd-finder-view" className="relative min-h-screen bg-luxury-bg text-zinc-100 overflow-hidden">
      {/* Background with luxury lifestyle asset */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-65 z-0 pointer-events-none"
        style={{
          backgroundImage: "url('https://billstoneofficial.com/wp-content/uploads/2024/06/Enigma-8-Ebony-Fingerprint-Lifestyle-Image-2g-1024x768.jpg')",
          filter: 'brightness(0.18) contrast(1.15) saturate(0.8)'
        }}
      />
      {/* Absolute master overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/85 to-black/95 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,_transparent_15%,_#050505_100%) opacity-85 z-0 pointer-events-none" />
      
      {/* Dynamic light reflection line */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#cfaf70]/40 to-transparent z-10 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* 1. SECTION INTRO */}
      <div className="text-center mb-12">
        <h1 className="font-serif text-3xl sm:text-4.5xl text-[#cfaf70] tracking-wider uppercase font-light gold-text-shadow">
          WINDER CALIBRATION DIRECTORY
        </h1>
        <p className="text-zinc-500 text-xs sm:text-sm font-sans tracking-wide max-w-xl mx-auto mt-2">
          Find the recommended Turns Per Day (TPD) and rotation direction required to maintain the mainspring energy of your premium luxury automatic chronometers.
        </p>
      </div>

      {/* 2. LIVE INTERACTIVE LAYOUT STRIP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* LEFT COLUMN: INTERACTIVE DIRECTORY & BRAND SHEETS (7 cols) */}
        <div className="lg:col-span-7 flex flex-col bg-zinc-950/40 rounded-xl border border-zinc-900 p-6 space-y-6">
          
          {/* SEARCH INPUT */}
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-gold-primary" />
            <input
              type="text"
              placeholder="Search watch caliber, movement reference or brand (e.g., Nautilus, 3235, Speedmaster)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 py-3 pl-11 pr-4 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-gold-primary focus:ring-1 focus:ring-gold-primary transition"
            />
          </div>

          {/* CONDITIONAL RESULTS */}
          {showSearchResults ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                <span className="text-xs font-mono text-zinc-400">Search Results ({searchResults.length})</span>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-gold-primary font-medium underline"
                >
                  Clear search
                </button>
              </div>

              {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto pr-1">
                  {searchResults.map((model, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setSelectedBrand(model.brand);
                        setSelectedModel(model);
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-lg border border-zinc-800/40 hover:border-gold-primary/30 hover:bg-zinc-900 transition duration-300 cursor-pointer group"
                    >
                      <div>
                        <span className="text-[10px] font-semibold text-gold-primary uppercase tracking-widest block font-mono">
                          {model.brand}
                        </span>
                        <h4 className="text-sm font-medium text-zinc-200 mt-1 group-hover:text-gold-primary transition">
                          {model.name}
                        </h4>
                        <span className="text-xs text-zinc-500 font-mono">Caliber: {model.caliber}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-semibold text-zinc-200 mt-1 block font-mono">
                          {model.tpd} TPD
                        </span>
                        <span className="inline-block px-2 py-0.5 rounded bg-gold-primary/10 border border-gold-primary/20 text-gold-primary text-[9px] font-mono font-medium tracking-wide uppercase mt-1">
                          {model.direction === 'Both' ? 'Bi-Directional' : model.direction === 'CW' ? 'Clockwise' : 'Counter-Clockwise'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-zinc-500 text-xs">
                  No movement profiles match your query. Try searching for watch calibers or active luxury collections.
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6 flex-1 flex flex-col">
              
              {/* HORIZONTAL BRAND SELECTOR */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block font-mono">Select Watch Brand</span>
                <div id="brand-tabs-scroller" className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                  {WATCH_DATABASE.map((b) => (
                    <button
                      key={b.brand}
                      onClick={() => {
                        setSelectedBrand(b.brand);
                        setSelectedModel(b.models[0]);
                      }}
                      className={`px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide border transition whitespace-nowrap cursor-pointer uppercase font-mono flex items-center gap-2 ${
                        selectedBrand === b.brand
                          ? 'border-gold-primary bg-gold-primary/10 text-gold-primary'
                          : 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-white'
                      }`}
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-gold-primary/30 text-[9px] font-bold">
                        {b.logoLetter}
                      </span>
                      <span>{b.brand}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* BRAND SELECTED MODELS */}
              <div className="space-y-3 flex-1">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block font-mono">
                  {selectedBrand} Core Movements ({activeBrandData?.models.length || 0})
                </span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[290px] overflow-y-auto pr-1">
                  {activeBrandData?.models.map((model) => {
                    const isSelected = selectedModel.name === model.name;
                    return (
                      <div
                        key={model.name}
                        onClick={() => setSelectedModel(model)}
                        className={`p-4 rounded-lg border-2 text-left transition duration-300 cursor-pointer flex flex-col justify-between h-[120px] ${
                          isSelected
                            ? 'border-gold-primary bg-gold-primary/5 shadow-md shadow-gold-primary/[0.02]'
                            : 'border-zinc-900/60 bg-zinc-900/20 hover:border-zinc-800 hover:bg-zinc-900/40'
                        }`}
                      >
                        <div>
                          <h4 className={`text-sm font-medium transition ${isSelected ? 'text-gold-primary' : 'text-zinc-200'}`}>
                            {model.name}
                          </h4>
                          <span className="text-[10px] text-zinc-500 font-mono block mt-1">Caliber: {model.caliber}</span>
                        </div>
                        
                        <div className="flex items-center justify-between border-t border-zinc-900/40 pt-2 mt-2">
                          <span className="text-xs font-mono font-medium text-zinc-400">{model.tpd} TPD</span>
                          <span className="text-[9px] font-mono tracking-wider font-semibold text-gold-primary bg-gold-primary/10 py-0.5 px-1.5 rounded uppercase">
                            {model.direction === 'Both' ? 'Bi-Direc' : model.direction === 'CW' ? 'Clockwise' : 'CCW'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* INFO CALLOUT EXPLAINING PRINCIPLE OF REAL ROTATORS */}
              <div className="p-4 bg-zinc-900/30 border border-zinc-900/80 rounded-lg flex items-start gap-3.5 mt-auto">
                <Info className="h-5 w-5 text-gold-primary shrink-0 stroke-[1.5]" />
                <div className="space-y-1">
                  <h5 className="text-xs font-semibold text-zinc-200">About Billstone Smart Rotation Algorithms</h5>
                  <p className="text-[10px] text-zinc-500 leading-relaxed">
                    Unlike standard winders which rotate continuously and damage mainspring clutches, Billstone devices utilize intermittent rotation: running for minutes, pausing for deep rest intervals. Overwinding is physically impossible.
                  </p>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT COLUMN: SIMULATION CABINET (5 cols) */}
        <div className="lg:col-span-5 flex flex-col bg-zinc-950/80 rounded-xl border-2 border-gold-primary/40 relative overflow-hidden py-8 px-6 shadow-2xl justify-between min-h-[500px]">
          
          {/* Ambient LED illumination overlay */}
          <div className={`absolute top-0 inset-x-0 h-40 bg-gradient-to-b transition-all duration-700 z-0 pointer-events-none ${
            simulatedLed ? 'from-gold-primary/20 via-gold-primary/[0.03] to-transparent' : 'from-transparent to-transparent'
          }`} />

          {/* Success toast for preset synchronization */}
          <AnimatePresence>
            {appliedToast && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-4 inset-x-4 bg-gold-primary text-zinc-950 font-bold font-display tracking-widest text-[9px] sm:text-[10px] text-center py-2.5 rounded shadow-2xl z-20 flex items-center justify-center gap-2"
              >
                <Check className="h-4 w-4 stroke-[2.5]" />
                <span>BILLSTONE WINDER CALIBRATED SUCCESSFULLY</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* SIMULATION TITLE INDICATION */}
          <div className="text-center z-10 space-y-1">
            <span className="text-[9px] font-bold text-gold-primary uppercase tracking-widest font-mono block">Atelier Emulator</span>
            <h3 className="font-serif text-base text-zinc-200 leading-tight">
              Caliber Simulator Panel
            </h3>
            <p className="text-[10px] text-zinc-500 font-mono">
              Calibrating settings for {selectedModel.brand} {selectedModel.caliber}
            </p>
          </div>

          {/* ROTATOR CONTAINER */}
          <div className="my-8 flex justify-center items-center relative z-10 py-6">
            <div className="relative w-48 h-48 rounded-full border-4 border-zinc-900 bg-[#080808] shadow-[0_0_40px_rgba(0,0,0,0.8)] flex items-center justify-center overflow-hidden">
              
              {/* LED warm Spotlight */}
              {simulatedLed && (
                <div className="absolute top-[5%] inset-x-0 flex justify-center">
                  <div className="h-8 w-14 bg-gold-light/20 blur-md rounded-full" />
                </div>
              )}

              {/* Spin wrapper */}
              <div className={`relative w-[85%] h-[85%] transition-all duration-300 ${getSpeedClass()}`}>
                {renderWatchDial()}
                
                {/* Winder cup cup markers */}
                <div className="absolute -top-1 left-12 w-2 h-2 rounded-full bg-zinc-700/80" />
                <div className="absolute -bottom-1 left-12 w-2 h-2 rounded-full bg-zinc-700/80" />
              </div>

              {/* Outer glass glow */}
              <div className="absolute inset-0 rounded-full border border-white/5 pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]" />
            </div>
          </div>

          {/* PROGRAM SETTING DISPLAY */}
          <div className="bg-zinc-900/60 rounded border border-zinc-800/80 px-4 py-3.5 grid grid-cols-2 gap-2 text-center text-xs font-mono font-medium tracking-wide z-10 divide-x divide-zinc-800">
            <div>
              <span className="text-[10px] text-zinc-500 block">SET RESOLVES</span>
              <span className="text-zinc-200 block text-sm mt-0.5">{simulatedTpd} TPD</span>
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 block">ROTATION MODE</span>
              <span className="text-zinc-200 block text-sm mt-0.5 uppercase">
                {simulatedDir === 'Both' 
                  ? `${rotationPhase === 'CW' ? '➔ CW' : '↤ CCW'} (Both)` 
                  : simulatedDir === 'CW' 
                  ? '➔ Clockwise' 
                  : '↤ CCW'}
              </span>
            </div>
          </div>

          {/* PLAYGROUND DIAL CONTROLS */}
          <div className="mt-5 space-y-4 z-10">
            
            {/* LED Light and motor switch */}
            <div className="flex gap-4">
              <button
                onClick={() => setIsRotating(!isRotating)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded text-xs font-mono border font-semibold transition tracking-wide ${
                  isRotating 
                    ? 'bg-zinc-900 border-gold-primary/30 text-gold-primary' 
                    : 'bg-zinc-900/30 border-zinc-850 text-zinc-500 hover:border-zinc-700'
                }`}
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRotating ? 'animate-spin' : ''}`} />
                <span>{isRotating ? 'MOTOR RUNNING' : 'MOTOR OFF'}</span>
              </button>

              <button
                onClick={() => setSimulatedLed(!simulatedLed)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded text-xs font-mono border font-semibold transition tracking-wide ${
                  simulatedLed 
                    ? 'bg-zinc-900 border-gold-primary/30 text-gold-primary' 
                    : 'bg-zinc-900/30 border-zinc-855 text-zinc-500 hover:border-zinc-700'
                }`}
              >
                <Cpu className="h-3.5 w-3.5" />
                <span>{simulatedLed ? 'AMB LIGHT ON' : 'AMB LIGHT OFF'}</span>
              </button>
            </div>

            {/* Adjust Simulated TPD options */}
            <div className="flex gap-1 justify-between p-1 bg-zinc-900 rounded border border-zinc-800">
              {[650, 800, 950, 1300, 1800].map((tpdVal) => (
                <button
                  key={tpdVal}
                  onClick={() => setSimulatedTpd(tpdVal)}
                  className={`flex-1 py-1 rounded text-[10px] font-mono transition font-medium ${
                    simulatedTpd === tpdVal 
                      ? 'bg-gold-primary text-zinc-950 font-bold' 
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  {tpdVal}
                </button>
              ))}
            </div>

            {/* SYNC HARDWARE CALL-TO-ACTION SIMULATING PHYSICAL TRANSMISSION */}
            <button
              onClick={handleApplyToWinder}
              className="w-full bg-gold-primary hover:bg-gold-light active:scale-95 text-zinc-950 text-xs font-bold font-display uppercase tracking-widest py-3 rounded-md transition shadow flex items-center justify-center gap-2"
            >
              <Smartphone className="h-4 w-4" />
              <span>Calibrate My Billstone Winder</span>
            </button>
          </div>

        </div>

      </div>

      {/* 3. HARDWARE CAPABILITY DIAGRAM */}
      <section className="mt-20 border-t border-zinc-900 pt-16">
        <h3 className="font-serif text-xl font-light text-[#cfaf70] tracking-wider text-center uppercase mb-12">
          COMPATIBLE MECHANICAL CALIBER SYSTEMS
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-zinc-950/20 rounded border border-zinc-900 text-center space-y-3">
            <h4 className="font-serif text-base text-zinc-200 font-light">Self-Adjusting Springs</h4>
            <p className="text-[11px] text-zinc-500 leading-relaxed font-light">
              Automatically calibrates tension rates of high-complication calibers. Supports Rolex perpetual rotors with zero stress accumulated on slippage gears.
            </p>
          </div>

          <div className="p-6 bg-zinc-950/20 rounded border border-zinc-900 text-center space-y-3">
            <h4 className="font-serif text-base text-zinc-200 font-light">Dynamic Intermittent Pause</h4>
            <p className="text-[11px] text-zinc-500 leading-relaxed font-light">
              Ranging from 650 to 1800 Turns Per Day, every mode respects correct circadian winding cycles keeping automatic timepieces ready to wear.
            </p>
          </div>

          <div className="p-6 bg-zinc-950/20 rounded border border-zinc-900 text-center space-y-3">
            <h4 className="font-serif text-base text-zinc-200 font-light">Shielded Magnetic Seals</h4>
            <p className="text-[11px] text-zinc-500 leading-relaxed font-light">
              Specially engineered brushless motors are shielded to block magnetic field radiation, preventing luxury movements from being magnetized.
            </p>
          </div>
        </div>
      </section>

    </div>
    </div>
  );
}
