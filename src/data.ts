import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'enigma-16-fingerprint-ebony',
    name: 'Enigma 16 Fingerprint Ebony - Watch Winder',
    category: 'watch-winder',
    price: 8700,
    image: '/src/assets/images/enigma_16_1779674922375.png',
    gallery: [
      '/src/assets/images/enigma_16_1779674922375.png',
      '/src/assets/images/avanti_8_1779674940135.png',
      '/src/assets/images/gatsby_4_1779674961049.png',
    ],
    description: 'The Enigma Series stands as Billstone\'s flagship masterpiece, meticulously engineered for the absolute elite horizontal collector. Adorned with highly polished deep Ebony wood veneer and equipped with a military-grade biometric fingerprint scanner, it provides unmatched level-one protection for your finest chronometers.',
    capacity: 16,
    woodType: 'Ebony',
    biometric: true,
    led: true,
    silentMotor: true,
    specs: [
      { label: 'Capacity', value: '16 Winders (individually programmed)' },
      { label: 'Outer Material', value: 'Ebony wood with high gloss lacquer varnish' },
      { label: 'Interior Material', value: 'Premium black microfiber suede' },
      { label: 'Security', value: 'Biometric Fingerprint Scanner (up to 5 profiles)' },
      { label: 'LED Lighting', value: 'Yes, with ambient mode control' },
      { label: 'Operation', value: 'Interactive LCD Touch Screen Panel' },
      { label: 'Motor Type', value: 'Brushless Japanese Marlboro micro-silent motors' },
      { label: 'Dimensions', value: '45 cm x 24 cm x 52 cm' },
      { label: 'Power Input', value: 'AC adapter 110V-240V' }
    ],
    warranty: '3 Year Worldwide Manufacturer Warranty. Covers completely any mechanical and electronic defect, offering free repair and pick-up services.'
  },
  {
    id: 'enigma-12-horizon-fingerprint-ebony',
    name: 'Enigma 12 Horizon Fingerprint Ebony - Watch Winder',
    category: 'watch-winder',
    price: 6700,
    image: '/src/assets/images/enigma_16_1779674922375.png',
    gallery: [
      '/src/assets/images/enigma_16_1779674922375.png',
      '/src/assets/images/gatsby_4_1779674961049.png'
    ],
    description: 'The Enigma Horizon 12 is Billstone’s state-of-the-art horizontal cabinet, built specifically for wider safes and drawers. Individually customizable Rotations Per Day (TPD) keep your movements tensioned perfectly, housed in hand-polished premium Ebony veneer with biometric fingerprint access.',
    capacity: 12,
    woodType: 'Ebony',
    biometric: true,
    led: true,
    silentMotor: true,
    specs: [
      { label: 'Capacity', value: '12 Winders (individually controlled rotors)' },
      { label: 'Outer Material', value: 'Ebony wood with piano high gloss lacquer varnish' },
      { label: 'Interior Material', value: 'Sleek premium carbon fiber grain structure' },
      { label: 'Security', value: 'Biometric Fingerprint Scanner (stores 5 records)' },
      { label: 'TPD Range', value: '650 - 1950 programmed TPD settings' },
      { label: 'Dimensions', value: '45 cm x 24 cm x 38 cm' }
    ],
    warranty: '3 Year Worldwide Manufacturer Warranty. Complete Pick Up & Concierge Service.'
  },
  {
    id: 'northcraft-12-fingerprint-aramid',
    name: 'Northcraft 12 Fingerprint Aramid Fiber - Watch Winder',
    category: 'watch-winder',
    price: 7500,
    image: '/src/assets/images/avanti_8_1779674940135.png',
    gallery: [
      '/src/assets/images/avanti_8_1779674940135.png',
      '/src/assets/images/enigma_16_1779674922375.png'
    ],
    description: 'Constructed from high-tensile Aramid Bulletproof-style woven fibers combined with solid titanium frames, the Northcraft 12 is designed for the modern progressive collector. Bulletproof composite aesthetics meet heavy-duty protection with solid industrial biometric fingerprint seals.',
    capacity: 12,
    woodType: 'Carbon Fiber',
    biometric: true,
    led: true,
    silentMotor: true,
    specs: [
      { label: 'Capacity', value: '12 programmable rotors' },
      { label: 'Outer Material', value: 'High-tensile woven Aramid fiber with grade-5 titanium struts' },
      { label: 'Security', value: 'Bio-Metric military grade fingerprint locks' },
      { label: 'Rotators', value: 'Individually adjustable brushless motor dials' },
      { label: 'Dimensions', value: '42 cm x 24 cm x 45 cm' }
    ],
    warranty: '5 Year Manufacturer Warranty because of structural composites.'
  },
  {
    id: 'portfolio-21-brown-briefcase',
    name: 'Portfolio 21 Brown - Watch Briefcase',
    category: 'watch-case',
    price: 2900,
    image: '/src/assets/images/gatsby_4_1779674961049.png',
    gallery: [
      '/src/assets/images/gatsby_4_1779674961049.png'
    ],
    description: 'The premier luxury storage case for the true nomadic collector. Accommodates 21 watch slots securely using high-tension velvet glider pads within a hand-stitched full-grain mahogany calfskin leather case. Features a solid key latch lock.',
    capacity: 21,
    woodType: 'Leather',
    biometric: false,
    led: false,
    silentMotor: false,
    specs: [
      { label: 'Capacity', value: '21 Watch slots (spacious cushions)' },
      { label: 'Outer Material', value: 'Full-Grain Tuscan Mahogany leather with custom saddle stitching' },
      { label: 'Lock', value: 'Double heavy brass key lock security latches' },
      { label: 'Dimensions', value: '50 cm x 35 cm x 12 cm' }
    ],
    warranty: '2 Year Leather and Hardware Worldwide Warranty.'
  },
  {
    id: 'avanti-8-ebony-premium',
    name: 'Avanti 8 Ebony - Watch Winder',
    category: 'watch-winder',
    price: 5000,
    image: '/src/assets/images/avanti_8_1779674940135.png',
    gallery: [
      '/src/assets/images/avanti_8_1779674940135.png',
      '/src/assets/images/gatsby_4_1779674961049.png',
      '/src/assets/images/enigma_16_1779674922375.png'
    ],
    description: 'The Avanti 8 Ebony combines executive styling with practical efficiency. Beautiful piano-black wood highlights the sleek, structural layout. Engineered with silent Mabuchi rotors, this unit is whisper-quiet while keeping your curated luxury collection ready to wear.',
    capacity: 8,
    woodType: 'Ebony',
    biometric: false,
    led: true,
    silentMotor: true,
    specs: [
      { label: 'Capacity', value: '8 Winders' },
      { label: 'Outer Material', value: 'Ebony dark polished wood veneer' },
      { label: 'Interior Material', value: 'Fine carbon fiber grain textile' },
      { label: 'LED Light', value: 'Bespoke blue interior illumination' },
      { label: 'Motor Type', value: 'Ultra-quiet Japanese Marlboro rotors' },
      { label: 'Dimensions', value: '32 cm x 22 cm x 36 cm' }
    ],
    warranty: '3 Year Warranty. Covers parts, labor, and lifetime remote maintenance assistance.'
  },
  {
    id: 'gatsby-4-macassar',
    name: 'Gatsby 4 Macassar - Watch Winder',
    category: 'watch-winder',
    price: 3000,
    image: '/src/assets/images/gatsby_4_1779674961049.png',
    gallery: [
      '/src/assets/images/gatsby_4_1779674961049.png',
      '/src/assets/images/avanti_8_1779674940135.png'
    ],
    description: 'A classic tribute to the roaring twenties. The Gatsby 4 is finished in deep tiger-striped Macassar wood veneer that exudes warmth and antique richness. High gloss polishing ensures that the intricate wood grains are highlighted brilliantly from under the crystal clear acrylic shield.',
    capacity: 4,
    woodType: 'Macassar',
    biometric: false,
    led: true,
    silentMotor: true,
    specs: [
      { label: 'Capacity', value: '4 Winders' },
      { label: 'Outer Material', value: 'Macassar tiger wood grain veneer' },
      { label: 'Interior Material', value: 'Sand plush alcantara lining' },
      { label: 'Controls', value: 'Turn dials with 4 default rotation modes' },
      { label: 'Dimensions', value: '24 cm x 20 cm x 26 cm' }
    ],
    warranty: '3 Year Worldwide Manufacturer Warranty.'
  },
  {
    id: 'gatsby-2-macassar',
    name: 'Gatsby 2 Macassar - Watch Winder',
    category: 'watch-winder',
    price: 1500,
    image: '/src/assets/images/gatsby_4_1779674961049.png', // Reusing Gatsby asset
    gallery: [
      '/src/assets/images/gatsby_4_1779674961049.png'
    ],
    description: 'A compact 2-slot variant of the legendary Gatsby series, perfect for nightstands or vanity tables. Crafted with the same Macassar Tiger Wood selection and high-end silent motor coils.',
    capacity: 2,
    woodType: 'Macassar',
    biometric: false,
    led: false,
    silentMotor: true,
    specs: [
      { label: 'Capacity', value: '2 Winders' },
      { label: 'Outer Material', value: 'Gatsby Macassar wood grain veneer' },
      { label: 'Interior Material', value: 'Sand luxury alcantara' },
      { label: 'Dimensions', value: '18 cm x 18 cm x 20 cm' }
    ],
    warranty: '3 Year Worldwide Manufacturer Warranty.'
  },
  {
    id: 'avanti-4-leather',
    name: 'Avanti 4 Leatherette - Watch Winder',
    category: 'watch-winder',
    price: 2200,
    image: '/src/assets/images/avanti_8_1779674940135.png', // Reusing Avanti
    gallery: [
      '/src/assets/images/avanti_8_1779674940135.png'
    ],
    description: 'An executive watch winder styled in premium black cross-grain leatherette with orange sporting stitch accents. Engineered with dynamic programmable winders which adjust rotations per day effortlessly.',
    capacity: 4,
    woodType: 'Leather',
    biometric: false,
    led: true,
    silentMotor: true,
    specs: [
      { label: 'Capacity', value: '4 Winders' },
      { label: 'Outer Material', value: 'Luxury Saffiano cross-grain leatherette' },
      { label: 'Stitching', value: 'Orange sport luxury styling lines' },
      { label: 'LED Light', value: 'Yes, amber warm light' },
      { label: 'Dimensions', value: '24 cm x 20 cm x 24 cm' }
    ],
    warranty: '3 Year Warranty.'
  },
  
  // Watch Safes Category
  {
    id: 'billstone-watch-safe-titan',
    name: 'Billstone Titan Biometric Watch Safe (24 Winders)',
    category: 'watch-safe',
    price: 24500,
    image: 'https://images.unsplash.com/photo-1601597111158-2fceff270190?q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1601597111158-2fceff270190?q=80&w=800'
    ],
    description: 'The ultimate pinnacle of security and luxury curation. The Titan Watch Safe is built to heavy steel vault specifications, tested against explosive tools and drilling, housing 24 individually programable silent rotors wrapped in dark velvet. Equipped with double biometric fingerprint authentication and gold bolts.',
    capacity: 24,
    woodType: 'Carbon Fiber',
    biometric: true,
    led: true,
    silentMotor: true,
    specs: [
      { label: 'Safe Category', value: 'UL-tested Level III High Security Vault' },
      { label: 'Winder Slots', value: '24 (LCD Touchscreen controlled)' },
      { label: 'Lock Type', value: 'Dual RFID card + Biometric fingerprint panel' },
      { label: 'Construction', value: 'Manganese reinforced fire-resistant alloy' },
      { label: 'Weight', value: '180 kg' },
      { label: 'Dimensions', value: '60 cm x 55 cm x 110 cm' }
    ],
    warranty: '5 Year Anti-theft Security Guarantee and Mechanical Warranty.'
  },
  {
    id: 'billstone-watch-safe-guardian',
    name: 'Billstone Guardian Safe (8 Winders)',
    category: 'watch-safe',
    price: 13500,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800'
    ],
    description: 'A medium luxury fireproof safe designed for executive home offices. Holds 8 automatic watches in highly secure rotating docks with a bottom compartment lined with suede velvet for gold, diamonds, and folders.',
    capacity: 8,
    woodType: 'Ebony',
    biometric: true,
    led: true,
    silentMotor: true,
    specs: [
      { label: 'Safe Category', value: 'Fireproof Safe (60 minutes testing rating)' },
      { label: 'Winder Slots', value: '8' },
      { label: 'Lock Type', value: 'Biometric + Emergency Pin' },
      { label: 'Weight', value: '75 kg' },
      { label: 'Dimensions', value: '45 col x 40 x 65 cm' }
    ],
    warranty: '5 Year Warranty.'
  },

  // Watch Cases Category
  {
    id: 'heritage-leather-6-case',
    name: 'Billstone Heritage Leather 6-Watch Case',
    category: 'watch-case',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=800'
    ],
    description: 'A hand-crafted luxury solid wooden watch box wrapped in full-grain Tuscan calf leather. Designed for 6 watches with spacious dividers to comfortably fit oversized crowns and dive watches.',
    capacity: 6,
    woodType: 'Leather',
    biometric: false,
    led: false,
    silentMotor: false,
    specs: [
      { label: 'Capacity', value: 'Case for 6 watches' },
      { label: 'Exterior', value: 'Handmade Tuscan full-grain tan leather' },
      { label: 'Hardware', value: 'Polished solid brass lock with custom key' },
      { label: 'Dimensions', value: '30 cm x 20 cm x 9.5 cm' }
    ],
    warranty: '2 Year Warranty.'
  },
  {
    id: 'billstone-royal-watch-roll-3',
    name: 'Billstone Royal Watch Roll - 3 Slot',
    category: 'watch-case',
    price: 450,
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800'
    ],
    description: 'The elegant travel companion. Features individual gliding cushions set on an expandable track system, preventing any watch from contacting its neighbor during rough journeys. Covered in smooth Saffiano leather.',
    capacity: 3,
    woodType: 'Leather',
    biometric: false,
    led: false,
    silentMotor: false,
    specs: [
      { label: 'Capacity', value: '3 Watches' },
      { label: 'Exterior', value: 'Saffiano black leather with gold stitching' },
      { label: 'Interior', value: 'Emerald green premium suede' },
      { label: 'Closure', value: 'Heavy snaps secure lock buttons' }
    ],
    warranty: '1 Year Warranty.'
  },

  // Jewelry Storage Category
  {
    id: 'billstone-sovereign-jewelry-box',
    name: 'Sovereign Velvet Jewelry Master Chest',
    category: 'jewelry-storage',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800'
    ],
    description: 'Bring absolute order to your pearl strands, necklaces, diamond rings and cufflinks. Handcrafted in selected Macassar wood with multi-tier pullout velvet drawers, integrated vanity mirror, and double security key latch.',
    capacity: 0,
    woodType: 'Macassar',
    biometric: false,
    led: false,
    silentMotor: false,
    specs: [
      { label: 'Tiers', value: '4 Pullout Drawers with specific tray templates' },
      { label: 'Lining', value: 'Off-white ultra-soft protective microfiber velvet' },
      { label: 'Highlights', value: 'Embedded bevel mirror, solid wood frame' },
      { label: 'Dimensions', value: '35 cm x 25 cm x 30 cm' }
    ],
    warranty: '2 Year Warranty.'
  },

  // Luggage Category
  {
    id: 'billstone-voyager-carbon-luggage',
    name: 'Voyager Carbon Fiber Luxury Suitcase',
    category: 'luggage',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800'
    ],
    description: 'Constructed from matching aerospace-grade woven carbon fiber panels with titanium bumpers, the Voyager Cabin Suitcase is incredibly lightweight yet practically indestructible. Smooth multi-directional gold wheels.',
    capacity: 0,
    woodType: 'Carbon Fiber',
    biometric: false,
    led: false,
    silentMotor: false,
    specs: [
      { label: 'Shell Material', value: 'Aerospace raw Carbon Fiber weave' },
      { label: 'Wheels', value: 'Japanese dual-bearing 360 silent rollers' },
      { label: 'Telescopic', value: 'Grade-5 titanium alloy rod handle' },
      { label: 'Lock', value: 'TSA-approved custom passcode dual lock' },
      { label: 'Dimensions', value: '55 cm x 40 cm x 23 cm' }
    ],
    warranty: '10 Year Structural Failure Guarantee.'
  },

  // Gift Ideas Category
  {
    id: 'billstone-collectors-gift-box',
    name: 'Billstone Royal Connoisseur Gift Chest',
    category: 'gifts',
    price: 950,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800'
    ],
    description: 'An immaculate luxury gift set featuring a leather watch roll, a set of precision springbar tools, luxury cleaning cloths, and a display tray. Packaged in a gift box with a silk gold ribbon detail.',
    capacity: 1,
    woodType: 'Leather',
    biometric: false,
    led: false,
    silentMotor: false,
    specs: [
      { label: 'Includes', value: 'Leather watch roll, Springbar brush and screwdriver, Microfiber cloth, Velvet valet tray' },
      { label: 'Packaging', value: 'Billstone gold-foil branded heavy card box with satin ribbon' }
    ],
    warranty: '1 Year Warranty.'
  }
];

export const CATEGORIES = [
  { id: 'all', label: 'All Collection' },
  { id: 'watch-winder', label: 'Watch Winder' },
  { id: 'watch-safe', label: 'Watch Safe' },
  { id: 'watch-case', label: 'Watch Case' },
  { id: 'jewelry-storage', label: 'Jewelry Storage' },
  { id: 'luggage', label: 'Luggage' },
  { id: 'gifts', label: 'Gifts Ideas' }
];

export const BENEFITS = [
  {
    icon: 'Truck', // We will map string names to Lucide icon components dynamically
    title: 'Free Shipping',
    description: 'Complimentary fully-insured door-to-door delivery worldwide'
  },
  {
    icon: 'Globe',
    title: 'Satisfied International Customers',
    description: 'Trusted by collectors in 80+ countries'
  },
  {
    icon: 'Shield',
    title: '3 Year Warranty',
    description: 'Exceptional coverage and rapid manufacturer assistance'
  },
  {
    icon: 'RotateCcw',
    title: '30 Day Returns',
    description: 'Hassle-free collection returns or luxury swaps'
  }
];
