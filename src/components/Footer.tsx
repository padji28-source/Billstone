import { useState, FormEvent } from 'react';
import { Instagram, Twitter, Youtube, Compass, Send, Check } from 'lucide-react';
import { ViewState } from '../types';

interface FooterProps {
  onChangeView?: (view: ViewState) => void;
}

export default function Footer({ onChangeView }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim() === '') return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <footer id="footer-comp" className="bg-[#070707] border-t border-zinc-900 pt-16 pb-8 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-zinc-900 pb-12 mb-8">
          
          {/* Brand & Social Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex flex-col space-y-3">
              <div 
                onClick={() => onChangeView?.('home')}
                className="flex items-center cursor-pointer select-none py-1 group gap-2.5"
              >
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS_VfQazrf7YcM3IQRJXS26q2o_pT5hw2N_w&s" 
                  alt="Billstone Official Logo"
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-full object-contain border border-[#cfaf70]/30 transition-all duration-300 group-hover:scale-105 group-hover:border-[#cfaf70]/70 bg-black"
                />
                <span className="font-display font-medium tracking-[0.25em] text-sm text-zinc-100 group-hover:text-gold-primary transition duration-350">
                  BILLSTONE
                </span>
              </div>
              <p className="text-zinc-500 text-xs leading-relaxed max-w-xs">
                Perfecting automatic watch winding technologies and security storage systems since 1996.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-zinc-500 hover:text-gold-primary transition" aria-label="TikTok">
                <Compass className="h-5 w-5" />
              </a>
              <a href="#" className="text-zinc-500 hover:text-gold-primary transition" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-zinc-500 hover:text-gold-primary transition" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-zinc-500 hover:text-gold-primary transition" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>

             {/* Button */}
            <button 
              onClick={() => onChangeView?.('showrooms')}
              className="gold-gradient hover:opacity-90 active:scale-95 text-zinc-950 text-xs font-bold font-display tracking-widest uppercase py-2.5 px-5 rounded-md transition shadow cursor-pointer"
            >
              Store Locations
            </button>
          </div>

          {/* Collection Column */}
          <div>
            <h4 className="text-zinc-200 text-xs font-semibold uppercase tracking-widest mb-4">Watch Winder Collection</h4>
            <ul className="space-y-2.5 text-xs text-zinc-400 font-medium">
              <li>
                <button 
                  onClick={() => onChangeView?.('listing')} 
                  className="hover:text-gold-primary transition cursor-pointer text-left"
                >
                  Watch Winder Collection
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onChangeView?.('listing')} 
                  className="hover:text-gold-primary transition cursor-pointer text-left"
                >
                  Avanti Series
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onChangeView?.('listing')} 
                  className="hover:text-gold-primary transition cursor-pointer text-left"
                >
                  Gatsby Series
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onChangeView?.('tpd-finder')} 
                  className="hover:text-gold-primary transition cursor-pointer text-left"
                >
                  Enigma & Caliber Calibration
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Services Column */}
          <div>
            <h4 className="text-zinc-200 text-xs font-semibold uppercase tracking-widest mb-4">Customer Services</h4>
            <ul className="space-y-2.5 text-xs text-zinc-400 font-medium">
              <li>
                <button 
                  onClick={() => onChangeView?.('circle')}
                  className="hover:text-gold-primary transition cursor-pointer text-left"
                >
                  Billstone Circle Partnership
                </button>
              </li>
              <li><a href="#" className="hover:text-gold-primary transition">About Us</a></li>
              <li><a href="#" className="hover:text-gold-primary transition">Privacy Services</a></li>
              <li><a href="#" className="hover:text-gold-primary transition">Bespoke Safe Inquiries</a></li>
              <li><a href="#" className="hover:text-gold-primary transition">Cookie Policy</a></li>
            </ul>
          </div>

          {/* Shop/Location Column */}
          <div>
            <h4 className="text-zinc-200 text-xs font-semibold uppercase tracking-widest mb-4">Shop</h4>
            <ul className="space-y-2.5 text-xs text-zinc-400 font-medium">
              <li><a href="#" className="hover:text-gold-primary transition">Seasonal Curations</a></li>
              <li>
                <button 
                  onClick={() => onChangeView?.('showrooms')} 
                  className="hover:text-gold-primary transition cursor-pointer text-left"
                >
                  Our Showrooms
                </button>
              </li>
              <li><a href="#" className="hover:text-gold-primary transition">Global Shipping Rates</a></li>
              <li><a href="#" className="hover:text-gold-primary transition">Corporate Luxury Gifts</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h4 className="text-zinc-200 text-xs font-semibold uppercase tracking-widest mb-4">Newsletter</h4>
            <p className="text-zinc-400 text-xs leading-relaxed font-normal">
              Sign up for our exclusive circular reports to receive preview access to limited series winders and VIP showcases.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 p-2.5 outline-none focus:border-gold-primary placeholder-zinc-600 font-medium transition"
              />
              <button
                type="submit"
                className="w-full gold-gradient hover:opacity-90 active:scale-95 text-zinc-950 font-bold font-display uppercase tracking-widest text-[10px] py-2.5 rounded transition shadow flex items-center justify-center gap-2"
              >
                {subscribed ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>SUBSCRIBED</span>
                  </>
                ) : (
                  <span>SIGN UP</span>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* Footer Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-zinc-650 font-mono">
            © 2026 Billstone Luxury. All Rights Reserved. Crafted for automatic chronometers.
          </p>
          <div className="flex items-center gap-6 text-[10px] text-zinc-550 font-mono">
            <span className="text-zinc-650">Terms of Use</span>
            <span className="text-zinc-650">Privacy Policy</span>
            <button 
              onClick={() => onChangeView?.('tpd-finder')}
              className="hover:text-gold-primary transition cursor-pointer text-[10px]"
            >
              Winder TPD Directory
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
