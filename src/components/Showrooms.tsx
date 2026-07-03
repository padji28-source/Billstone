import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Calendar, ShieldCheck, Gem, User, Mail, Sparkles, Check } from 'lucide-react';

interface ShowroomLocation {
  id: string;
  city: 'Jakarta' | 'Singapore' | 'Surabaya' | 'Medan';
  name: string;
  address: string;
  hours: string;
  phone: string;
  facilities: string[];
  image: string;
}

const SHOWROOMS: ShowroomLocation[] = [
  {
    id: 'jk-gi',
    city: 'Jakarta',
    name: 'Billstone Seibu Grand Indonesia',
    address: 'SEIBU Department Store, Grand Indonesia East Mall, Level 1, Jl. M.H. Thamrin No. 1, Central Jakarta',
    hours: '10:00 AM - 10:00 PM Daily',
    phone: '+62 21 2358 0100',
    facilities: ['Dedicated Safe Cabin', 'Winder Synchronization Lounge', 'White-glove Product Delivery'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/WhatsApp-Image-2020-02-20-at-13.56.44-1-1024x576.jpeg'
  },
  {
    id: 'jk-ps',
    city: 'Jakarta',
    name: 'Billstone Sogo Plaza Senayan',
    address: 'SOGO Department Store, Plaza Senayan, Level 3, Jl. Asia Afrika No. 8, Gelora, Central Jakarta',
    hours: '10:00 AM - 10:00 PM Daily',
    phone: '+62 21 5790 0055',
    facilities: ['VIP Selection Suite', 'Custom Safe Design Studio', 'Exclusive Leather Catalog'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/WhatsApp-Image-2020-02-04-at-09.21.08-2-1024x576.jpeg'
  },
  {
    id: 'jk-pim',
    city: 'Jakarta',
    name: 'Billstone Sogo Pondok Indah Mall 2',
    address: 'SOGO Department Store, Pondok Indah Mall 2, Level 2, Jl. Metro Pondok Indah, South Jakarta',
    hours: '10:00 AM - 10:00 PM Daily',
    phone: '+62 21 7592 0655',
    facilities: ['Collector Consultation Bar', 'Bespoke Finishing Counter'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/VMID-5-1024x684.jpeg'
  },
  {
    id: 'jk-mkg',
    city: 'Jakarta',
    name: 'Billstone Sogo Kelapa Gading',
    address: 'SOGO Department Store, Mall Kelapa Gading 3, Level 2, Jl. Kelapa Gading Boulevard, North Jakarta',
    hours: '10:00 AM - 10:00 PM Daily',
    phone: '+62 21 453 1101',
    facilities: ['Collector Curation Lounge', 'Instant Biometrics Setup Desk'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/WhatsApp-Image-2020-06-12-at-2.35.19-PM-1-1024x576.jpeg'
  },
  {
    id: 'jk-pik',
    city: 'Jakarta',
    name: 'Billstone Indonesia Design District (IDD)',
    address: 'IDD PIK 2, Town Hall Block, Pantai Indah Kapuk 2, Tangerang',
    hours: '10:00 AM - 10:00 PM Daily',
    phone: '+62 821 1122 3344',
    facilities: ['Architectural Safe Integration Bureau', 'Full Collection Showcase', 'Private Meeting Suite'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/IMG_2896-square-1024x1024.png'
  },
  {
    id: 'sub-tp',
    city: 'Surabaya',
    name: 'Billstone Tunjungan Plaza 3',
    address: 'Tunjungan Plaza 3, Level 3, Jl. Basuki Rahmat No. 8-12, Surabaya, East Java',
    hours: '10:00 AM - 10:00 PM Daily',
    phone: '+62 31 546 8000',
    facilities: ['Professional Winding Setup', 'Biometric Lock Demonstration Block'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/New-5-1024x460.jpeg'
  },
  {
    id: 'sub-pm',
    city: 'Surabaya',
    name: 'Billstone Sogo Pakuwon Mall',
    address: 'SOGO Department Store, Pakuwon Mall, Level G, Jl. Puncak Indah Lontar No. 2, Surabaya, East Java',
    hours: '10:00 AM - 10:00 PM Daily',
    phone: '+62 31 739 3000',
    facilities: ['Luxury Safe Curation Gallery', 'Engraving & Bespoke Custom Studio'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/photo_2024-07-22_11-05-53-1024x768.jpg'
  },
  {
    id: 'med-sp',
    city: 'Medan',
    name: 'Billstone Sun Plaza Medan',
    address: 'Sun Plaza, Level 1, Jl. H. Zainul Arifin No. 7, Medan, North Sumatra',
    hours: '10:00 AM - 10:00 PM Daily',
    phone: '+62 61 450 1555',
    facilities: ['Medan Elite Concierge Suite', 'Fast Configuration Safe Lab'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/Salinan-86c511bbd64cac3a43120eeb867e72e9-1-Large-1024x683.jpg'
  },
  {
    id: 'med-dp',
    city: 'Medan',
    name: 'Billstone Sogo Deli Park Mall',
    address: 'SOGO Department Store, Deli Park Mall, Level 3, Jl. Putri Hijau No. 1, Medan, North Sumatra',
    hours: '10:00 AM - 10:00 PM Daily',
    phone: '+62 61 6200 2555',
    facilities: ['Full Line Watch Winder Display', 'Custom Safe Spec Bureau'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/WhatsApp-Image-2020-02-06-at-13.24.28-1024x768.jpeg'
  },
  {
    id: 'sg-mg',
    city: 'Singapore',
    name: 'Billstone Mandarin Gallery Orchard',
    address: 'Mandarin Gallery Orchard Road, #03-08, 333A Orchard Rd, Singapore 238867',
    hours: '11:00 AM - 08:30 PM Daily',
    phone: '+65 6734 2000',
    facilities: ['Singapore Flagship Consultation Desk', 'Worldwide Insured Transport Desk'],
    image: 'https://billstoneofficial.com/wp-content/uploads/2024/06/Blok-M-1-1-1024x461.jpg'
  }
];

export default function Showrooms() {
  const [selectedCity, setSelectedCity] = useState<'Jakarta' | 'Singapore' | 'Surabaya' | 'Medan'>('Jakarta');
  const [selectedLocation, setSelectedLocation] = useState<ShowroomLocation>(SHOWROOMS[0]);

  React.useEffect(() => {
    const handleSetCity = (e: Event) => {
      const city = (e as CustomEvent).detail;
      if (city) {
        setSelectedCity(city);
        const locationInCity = SHOWROOMS.find(s => s.city === city);
        if (locationInCity) {
          setSelectedLocation(locationInCity);
        }
      }
    };
    window.addEventListener('set-showroom-city', handleSetCity);
    return () => {
      window.removeEventListener('set-showroom-city', handleSetCity);
    };
  }, []);

  // Appointment Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('14:00');
  const [interest, setInterest] = useState('Watch Safes & Vaults');
  
  // Successful Booking state
  const [bookingTicket, setBookingTicket] = useState<{
    id: string;
    name: string;
    location: string;
    date: string;
    time: string;
    interest: string;
  } | null>(null);

  const activeLocations = SHOWROOMS.filter(s => s.city === selectedCity);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) return;

    // Generate luxurious random serial booking ticket
    const ticketId = `BLS-${Math.floor(Math.random() * 90000) + 10000}`;
    setBookingTicket({
      id: ticketId,
      name,
      location: selectedLocation.name,
      date,
      time,
      interest
    });

    // Reset fields
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
  };

  return (
    <div id="showrooms-view" className="relative min-h-screen bg-luxury-bg text-zinc-100 overflow-hidden">
      {/* Background with luxury boutique sonar ukiyo asset */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-70 z-0 pointer-events-none"
        style={{
          backgroundImage: "url('https://billstoneofficial.com/wp-content/uploads/2026/04/BillstoneSonarUkiyo-2212-1.webp')",
          filter: 'brightness(0.18) contrast(1.15) saturate(0.85)'
        }}
      />
      {/* Absolute master overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/85 to-black/95 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,_transparent_15%,_#050505_100%) opacity-85 z-0 pointer-events-none" />
      
      {/* Dynamic light reflection line */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#cfaf70]/40 to-transparent z-10 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* 1. HEADER */}
      <div className="text-center mb-12">
        <h1 className="font-serif text-3xl sm:text-4.5xl text-[#cfaf70] tracking-wider uppercase font-light gold-text-shadow">
          OUR LUXURY BOUTIQUES
        </h1>
        <p className="text-zinc-500 text-xs sm:text-sm font-sans tracking-wide max-w-xl mx-auto mt-2">
          Experience our hand-crafted solid hardwood watch winders and biometric security safest collection physically inside our regional high-society galleries.
        </p>
      </div>

      {/* 2. REGIONAL SELECTOR STYLED TABBAR */}
      <div id="city-selector-tabs" className="flex justify-center gap-2 mb-10 border-b border-zinc-900 pb-6 overflow-x-auto scrollbar-none">
        {(['Jakarta', 'Singapore', 'Surabaya', 'Medan'] as const).map((city) => (
          <button
            key={city}
            onClick={() => {
              setSelectedCity(city);
              const firstInCity = SHOWROOMS.find(s => s.city === city);
              if (firstInCity) setSelectedLocation(firstInCity);
            }}
            className={`px-6 py-3 rounded text-xs font-semibold tracking-widest border transition duration-300 uppercase ${
              selectedCity === city
                ? 'border-gold-primary bg-gold-primary text-zinc-950 font-bold shadow-md shadow-gold-primary/10'
                : 'border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:border-gold-primary/50 hover:text-gold-primary cursor-pointer'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* LEFT COLUMN: SELECTED LOCATION SELECTOR & CARD DATA (5 cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          
          {/* Multiple locations in single city filter */}
          {activeLocations.length > 1 && (
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono block">Showroom Branch</span>
              <div className="grid grid-cols-2 gap-2">
                {activeLocations.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => setSelectedLocation(loc)}
                    className={`py-2 px-3 text-xs rounded border text-left font-medium transition duration-350 truncate uppercase ${
                      selectedLocation.id === loc.id
                        ? 'border-gold-primary bg-gold-primary/10 text-gold-primary'
                        : 'border-zinc-900 bg-zinc-950 text-zinc-400 hover:border-zinc-800'
                    }`}
                  >
                    {loc.name.replace('Billstone ', '')}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* GALLERY PREVIEW WITH SMOOTH SCALE */}
          <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-zinc-900 group">
            <img
              src={selectedLocation.image}
              alt={selectedLocation.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover brightness-[0.6] group-hover:scale-105 transition duration-[1500ms]"
            />
            <div className="absolute top-4 left-4 bg-zinc-950/90 border border-gold-primary/30 text-gold-primary text-[9px] font-semibold font-mono tracking-wider py-1 px-2.5 roundeduppercase">
              OFFICIAL GALLERY
            </div>
          </div>

          {/* MAIN DETAIL CARD */}
          <div className="bg-luxury-card rounded-xl p-6 border border-zinc-900 space-y-4 flex-1">
            <h3 className="font-serif text-xl font-light text-zinc-200">{selectedLocation.name}</h3>
            
            <div className="space-y-3 pt-3 border-t border-zinc-905">
              <div className="flex items-start gap-3.5 text-xs text-zinc-400 font-light">
                <MapPin className="h-5 w-5 text-gold-primary shrink-0" />
                <span className="leading-relaxed">{selectedLocation.address}</span>
              </div>

              <div className="flex items-center gap-3.5 text-xs text-zinc-400 font-light">
                <Clock className="h-5 w-5 text-gold-primary shrink-0" />
                <span>{selectedLocation.hours}</span>
              </div>

              <div className="flex items-center gap-3.5 text-xs text-zinc-400 font-light">
                <Phone className="h-5 w-5 text-gold-primary shrink-0" />
                <span>{selectedLocation.phone}</span>
              </div>
            </div>

            {/* FACILITIES LIST */}
            <div className="space-y-2 pt-4 border-t border-zinc-900">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono block">Boutique Services Available</span>
              <div className="flex flex-wrap gap-2 pt-1">
                {selectedLocation.facilities.map((fac, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900/60 border border-zinc-800 text-[10px] text-zinc-300 font-mono rounded"
                  >
                    <Gem className="h-3 w-3 text-gold-primary" />
                    <span>{fac}</span>
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: VIP RESERVATION FORM (7 cols) */}
        <div className="lg:col-span-7 bg-[#080808] border border-zinc-900 rounded-xl p-8 shadow-2xl relative flex flex-col justify-center">
          
          <AnimatePresence mode="wait">
            {!bookingTicket ? (
              <motion.div
                key="booking-form-pane"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl text-gold-primary font-light tracking-wide uppercase">
                    SCHEDULE A PRIVATE VIEWING
                  </h3>
                  <p className="text-zinc-500 text-xs mt-1 leading-relaxed">
                    Personalized private curator consulting. Receive custom advice on winding configurations, safe weights, safe installation constraints, and premium watch housing design.
                  </p>
                </div>

                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono block">Your Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-4 w-4 text-zinc-600" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Adrian Kusuma"
                          className="w-full rounded bg-zinc-900 border border-zinc-805 text-xs text-zinc-200 py-3 pl-10 pr-4 outline-none focus:border-gold-primary placeholder-zinc-700 transition"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono block">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 h-4 w-4 text-zinc-600" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. adrian@collector.com"
                          className="w-full rounded bg-zinc-900 border border-zinc-805 text-xs text-zinc-200 py-3 pl-10 pr-4 outline-none focus:border-gold-primary placeholder-zinc-700 transition"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono block">Contact Number</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +65 9123 4567"
                        className="w-full rounded bg-zinc-900 border border-zinc-805 text-xs text-zinc-200 py-3 px-4 outline-none focus:border-gold-primary placeholder-zinc-700 transition"
                      />
                    </div>

                    {/* Interest category choice */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono block">Area of Interest</label>
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full rounded bg-zinc-900 border border-zinc-805 text-xs text-zinc-200 py-3 px-4 outline-none focus:border-gold-primary transition"
                      >
                        <option value="Watch Safes & Vaults">Watch Safes & High Security Vaults</option>
                        <option value="Watch Winders Cabinet">Multi-Slot Watch Winder Cabinets</option>
                        <option value="Travel Briefcases">Travel Briefcases & Rolls</option>
                        <option value="Bespoke Private Safe System">Custom Bespoke Safe Build</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Date choice */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono block">Requested Viewing Date</label>
                      <div className="relative">
                        <Calendar className="absolute right-3 top-3.5 h-4 w-4 text-gold-primary pointer-events-none" />
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded bg-zinc-900 border border-zinc-805 text-xs text-zinc-200 py-3 px-4 outline-none focus:border-gold-primary transition"
                        />
                      </div>
                    </div>

                    {/* Clock hours */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono block">Preferred Time Window</label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full rounded bg-zinc-900 border border-zinc-805 text-xs text-zinc-200 py-3 px-4 outline-none focus:border-gold-primary transition"
                      >
                        <option value="11:00 AM">11:00 AM - 01:00 PM</option>
                        <option value="02:00 PM">02:00 PM - 04:00 PM</option>
                        <option value="04:00 PM">04:00 PM - 06:00 PM</option>
                        <option value="06:00 PM">06:00 PM - 08:30 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* SUBMIT VIP ACTION BUTTON */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full gold-gradient hover:opacity-95 active:scale-95 text-zinc-950 font-bold font-display tracking-widest text-xs py-3.5 rounded-lg shadow-xl cursor-pointer transition uppercase"
                    >
                      REQUEST SECURE VIP SESSION
                    </button>
                  </div>
                </form>

                <p className="text-[9px] text-zinc-600 text-center font-mono">
                  All requests processed via encrypted channels. Expect immediate validation callbacks from private concierge.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="booking-success-ticket"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="flex flex-col items-center py-6 text-center space-y-6"
              >
                <div className="h-16 w-16 bg-gold-primary/10 border-2 border-gold-primary rounded-full flex items-center justify-center text-gold-primary animate-bounce">
                  <Sparkles className="h-7 w-7" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-2xl text-gold-primary font-light">VIP INVITATION ISSUED</h3>
                  <p className="text-zinc-400 text-xs">
                    Your exclusive viewing has been proposed. A physical ticket receipt has been generated below:
                  </p>
                </div>

                {/* LUXURIOUS PASS RECEIPT CARD WITH BARCODE DECOR */}
                <div className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden text-left shadow-2xl relative">
                  
                  {/* Gold header */}
                  <div className="gold-gradient p-3 font-display text-[10px] font-bold text-zinc-950 flex justify-between items-center tracking-widest">
                    <span>BILLSTONE VIP INVITATION</span>
                    <span>{bookingTicket.id}</span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div>
                      <span className="text-[8px] font-mono text-zinc-500 uppercase">COLLECTOR PASSNAME</span>
                      <h4 className="text-sm font-semibold text-zinc-100 font-sans tracking-tight uppercase">{bookingTicket.name}</h4>
                    </div>

                    <div className="grid grid-cols-2 gap-3 border-t border-b border-zinc-800/80 py-3.5">
                      <div>
                        <span className="text-[8px] font-mono text-zinc-500 uppercase">Proposed Date</span>
                        <p className="text-xs font-medium text-zinc-300 font-mono mt-0.5">{bookingTicket.date}</p>
                      </div>
                      <div>
                        <span className="text-[8px] font-mono text-zinc-500 uppercase">Proposed Time</span>
                        <p className="text-xs font-medium text-zinc-300 font-mono mt-0.5">{bookingTicket.time}</p>
                      </div>
                    </div>

                    <div>
                      <span className="text-[8px] font-mono text-zinc-500 uppercase font-bold">Showroom Destination</span>
                      <p className="text-xs font-medium text-gold-primary mt-1 flex items-start gap-1">
                        <MapPin className="h-3.5 w-3.5 text-gold-primary shrink-0 mt-0.5" />
                        <span>{bookingTicket.location}</span>
                      </p>
                    </div>

                    <div className="flex justify-between items-end pt-2">
                      <div>
                        <span className="text-[8px] font-mono text-zinc-500 uppercase block">INTEREST FOCUS</span>
                        <span className="text-[10px] font-mono text-zinc-400 font-semibold">{bookingTicket.interest}</span>
                      </div>
                      <div className="h-8 w-16 bg-zinc-950 rounded flex items-center justify-center border border-zinc-800 font-mono text-[9px] text-zinc-600 select-none">
                        ||||| | ||||
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#0c0c0c] text-center py-2 border-t border-zinc-850">
                    <span className="text-[9px] text-zinc-500 font-mono flex items-center justify-center gap-1">
                      <ShieldCheck className="h-3 w-3 text-gold-primary" />
                      SECURE ATELIER RESERVATION PROPOSAL
                    </span>
                  </div>
                </div>

                {/* Back control */}
                <button
                  onClick={() => setBookingTicket(null)}
                  className="rounded border border-gold-primary/50 text-[#cfb070] hover:text-[#ffd685] hover:border-[#ffd685] text-xs font-mono py-2 px-5 transition cursor-pointer"
                >
                  Schedule Another Appointment
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
    </div>
  );
}
