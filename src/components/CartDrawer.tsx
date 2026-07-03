import { useState, FormEvent } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [receiptCode, setReceiptCode] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim() === '' || phone.trim() === '' || shippingAddress.trim() === '') return;
    
    // Generate a random luxury invoice code
    const code = `INV-BL-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceiptCode(code);
    setCheckoutStep('success');
  };

  const handleSuccessClose = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <div id="cart-drawer-backdrop" className="fixed inset-0 z-50 flex justify-end bg-black/85 backdrop-blur-sm animate-[fadeIn_0.25s_ease-out]">
      
      {/* Drawer Panel */}
      <div id="cart-drawer-panel" className="relative flex w-full max-w-md flex-col bg-luxury-bg border-l border-zinc-900 p-6 shadow-2xl h-full animate-[slideLeft_0.3s_ease-out]">
        
        {/* Header split */}
        <div className="flex items-center justify-between pb-5 border-b border-zinc-900 mb-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-gold-primary" />
            <h2 className="font-serif text-lg font-light text-zinc-100 tracking-wider">Shopping Bag</h2>
            <span className="font-mono text-xs text-zinc-600 bg-zinc-900 py-0.5 px-2 rounded-full">
              {cartItems.length}
            </span>
          </div>
          <button
            id="cart-drawer-close-btn"
            onClick={onClose}
            className="rounded p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dynamic Steps Container */}
        {checkoutStep === 'cart' && (
          <>
            {/* Bag list */}
            {cartItems.length > 0 ? (
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-3 bg-luxury-card rounded-lg border border-zinc-950 hover:border-zinc-900 transition"
                  >
                    <div className="relative h-20 w-20 shrink-0 bg-zinc-950 p-2 rounded border border-zinc-900/40 flex items-center justify-center">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="object-contain max-h-full max-w-full"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-zinc-200 line-clamp-1">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-gold-primary tracking-wide font-mono mt-1">
                          USD {item.product.price.toLocaleString()}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-900">
                        {/* Quantity controls */}
                        <div className="flex items-center gap-2 border border-zinc-900 rounded bg-zinc-950/80 px-2 py-1">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="text-zinc-500 hover:text-zinc-100 p-0.5"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="text-xs font-mono font-semibold text-zinc-300 w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="text-zinc-500 hover:text-gold-primary p-0.5"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Trash */}
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-zinc-500 hover:text-red-400 p-1 rounded hover:bg-zinc-900 transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-20 space-y-4">
                <div className="h-16 w-16 rounded-full bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-zinc-600">
                  <ShoppingBag className="h-8 w-8 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="font-serif text-base text-zinc-300 font-light">Your bag is empty</h3>
                  <p className="text-xs text-zinc-500 max-w-xs mt-1">
                    Explore our hand-crafted, high-security safes and winding collections to add luxury items.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="gold-gradient hover:opacity-90 text-zinc-950 font-bold font-display uppercase tracking-widest text-[10px] py-2 px-5 rounded transition shadow"
                >
                  Return to Boutique
                </button>
              </div>
            )}

            {/* Subtotal block */}
            {cartItems.length > 0 && (
              <div className="border-t border-zinc-900 pt-5 mt-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-zinc-500 font-mono">
                    <span>In-room White Glove Delivery</span>
                    <span className="text-gold-primary font-semibold uppercase">Complimentary</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-1">
                    <span className="font-serif text-base text-zinc-300 font-light">Estimated Subtotal</span>
                    <span className="text-xl font-bold text-[#cfaf70] font-mono">
                      USD {subtotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <ShieldCheck className="h-4 w-4 text-gold-primary shrink-0 stroke-[1.5] mt-0.5" />
                  <p className="text-[10px] text-zinc-500 leading-normal font-light">
                    Transactions are secured under military-grade SSL standards. White-glove installation is available with insurance.
                  </p>
                </div>

                <button
                  onClick={() => setCheckoutStep('checkout')}
                  className="w-full gold-gradient hover:opacity-95 text-zinc-950 font-bold font-display uppercase tracking-widest text-xs py-3.5 rounded shadow-lg transition text-center cursor-pointer"
                >
                  SECURE CHECKOUT
                </button>
              </div>
            )}
          </>
        )}

        {checkoutStep === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col justify-between">
            <div className="space-y-5 overflow-y-auto pr-1">
              <div className="flex items-center gap-2 text-gold-primary">
                <span className="text-xs font-mono font-bold tracking-wider uppercase">Collector Verification</span>
              </div>
              <p className="text-zinc-500 text-xs font-light leading-relaxed">
                Provide private delivery details. A dedicated luxury curator will contact you immediately to schedule safe transport.
              </p>

              {/* Input Fullname */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider font-mono">Collector Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Mr. Harold Sterling"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 p-3 outline-none focus:border-gold-primary placeholder-zinc-600 transition"
                />
              </div>

              {/* Input Mobile */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider font-mono">Private Contact Line</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 789-2342"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 p-3 outline-none focus:border-gold-primary placeholder-zinc-600 transition"
                />
              </div>

              {/* Input Address */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider font-mono">Secure Delivery Villa Address</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Penthouse A, Sterling Towers, Orchard Road, Singapore"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 p-3 outline-none focus:border-gold-primary placeholder-zinc-600 transition resize-none"
                />
              </div>
            </div>

            <div className="border-t border-zinc-900 pt-5 mt-5 space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Invoice Amount</span>
                <span className="text-base font-bold text-[#cfaf70] font-mono">USD {subtotal.toLocaleString()}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="rounded border border-zinc-800 text-zinc-400 font-display text-[10px] uppercase tracking-widest py-3 hover:text-zinc-200 transition"
                >
                  Back to Bag
                </button>
                <button
                  type="submit"
                  className="gold-gradient hover:opacity-95 text-zinc-950 font-bold font-display text-[10px] uppercase tracking-widest py-3 rounded shadow-lg transition"
                >
                  PLACE ORDER
                </button>
              </div>
            </div>
          </form>
        )}

        {checkoutStep === 'success' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
            <div className="h-20 w-20 rounded-full bg-gold-primary/10 border-2 border-gold-primary flex items-center justify-center text-gold-primary animate-pulse">
              <Check className="h-10 w-10 stroke-[2]" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-xl text-gold-primary font-light">Order Form Submitted</h3>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                Thank you for choosing Billstone. We have generated your high-security private invoice ledger.
              </p>
            </div>

            <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-850 w-full space-y-3">
              <div className="flex justify-between items-center text-xs border-b border-zinc-950 pb-2">
                <span className="text-zinc-500 font-mono text-[10px] uppercase">Secure Receipt</span>
                <span className="text-gold-primary font-mono font-semibold">{receiptCode}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 font-mono text-[10px] uppercase">Collector</span>
                <span className="text-zinc-200 font-bold">{fullName}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 font-mono text-[10px] uppercase">Contact Line</span>
                <span className="text-zinc-400 font-mono font-medium">{phone}</span>
              </div>
            </div>

            <p className="text-[11px] text-zinc-500 italic font-serif leading-normal max-w-xs px-2">
              &ldquo;Your valuables are home. A private concierge will secure contact in less than 30 minutes to verify shipping biometric credentials.&rdquo;
            </p>

            <button
              onClick={handleSuccessClose}
              className="w-full gold-gradient hover:opacity-95 text-zinc-950 font-bold font-display uppercase tracking-widest text-xs py-3.5 rounded shadow transition"
            >
              Continue Curation
            </button>
          </div>
        )}

      </div>

      {/* Click outside to close drawer */}
      <div className="flex-1" onClick={onClose} />
    </div>
  );
}
