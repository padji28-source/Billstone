import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface WatchCareChatProps {
  isOpenByDefault?: boolean;
}

export default function WatchCareChat({ isOpenByDefault = false }: WatchCareChatProps) {
  const [isOpen, setIsOpen] = useState(isOpenByDefault);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };
    window.addEventListener('open-watch-care-chat', handleOpen);
    return () => {
      window.removeEventListener('open-watch-care-chat', handleOpen);
    };
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    comment: ''
  });
  
  // validation states (triggered on attempt to submit)
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    comment: false
  });
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const validateEmail = (emailStr: string) => {
    return /\S+@\S+\.\S+/.test(emailStr);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = {
      name: formData.name.trim() === '',
      email: formData.email.trim() === '' || !validateEmail(formData.email),
      comment: formData.comment.trim() === ''
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.email || newErrors.comment) {
      return;
    }

    // Build WhatsApp Message
    const phoneNumber = "628111222333";
    const textMessage = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage: ${formData.comment}`;
    const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(textMessage)}`;
    
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      window.open(url, '_blank', 'noopener,noreferrer');
      setFormData({ name: '', email: '', comment: '' });
      setIsOpen(false);
    }, 600);
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error dynamically if user starts typing
    if (value.trim() !== '') {
      setErrors(prev => ({ ...prev, [field]: false }));
    }
  };

  const openWhatsApp = () => {
    const phoneNumber = "628111222333"; // Realistic premium service number
    const message = encodeURIComponent("Hello Billstone Watch Care Specialist, I am interested in your luxury watch winders and would like to have a bespoke consultation.");
    const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {/* 1. CHAT OVERLAY CARD */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="w-[340px] sm:w-[380px] bg-white text-zinc-800 rounded-2xl shadow-3xl overflow-hidden border border-zinc-200 mb-4 pointer-events-auto"
          >
            {/* Header: Exact replica of screenshot */}
            <div className="bg-black text-white px-5 py-4 flex items-center justify-between border-b border-zinc-900">
              <div className="flex items-center gap-3">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS_VfQazrf7YcM3IQRJXS26q2o_pT5hw2N_w&s" 
                  alt="Watch Care Specialist logo" 
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 bg-zinc-900 rounded-full border border-zinc-850 object-contain p-1 shadow-inner fit"
                />
                <span className="font-sans font-semibold tracking-wide text-sm text-[15px] text-zinc-100">
                  Watch Care Specialist
                </span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-zinc-450 hover:text-white transition-colors duration-200 p-1 rounded-full hover:bg-zinc-900 cursor-pointer"
                aria-label="Minimize Chat"
              >
                <X className="h-4 w-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form 
                    key="chat-form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed font-normal">
                      Hello there. Our team is currently offline. Please leave your email and send us a message. We usually reply within a couple hours.
                    </p>

                    {/* FIRST NAME INPUT */}
                    <div className="space-y-1">
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Your first name"
                          className={`w-full bg-[#f4f4f5] text-zinc-900 px-4 py-3.5 pr-10 rounded-xl border font-sans text-sm outline-none transition duration-200 placeholder-zinc-400 ${
                            errors.name 
                              ? 'border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.25)]' 
                              : 'border-zinc-300 focus:border-zinc-800'
                          }`}
                        />
                        {errors.name && (
                          <AlertTriangle className="absolute right-3.5 top-4 h-4.5 w-4.5 text-red-500 shrink-0" />
                        )}
                      </div>
                      {errors.name && (
                        <p className="text-[10px] font-semibold text-red-650 tracking-wide font-sans pl-1">
                          Required field
                        </p>
                      )}
                    </div>

                    {/* EMAIL INPUT */}
                    <div className="space-y-1">
                      <div className="relative">
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="Your email"
                          className={`w-full bg-[#f4f4f5] text-zinc-900 px-4 py-3.5 pr-10 rounded-xl border font-sans text-sm outline-none transition duration-200 placeholder-zinc-400 ${
                            errors.email 
                              ? 'border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.25)]' 
                              : 'border-zinc-300 focus:border-zinc-800'
                          }`}
                        />
                        {errors.email && (
                          <AlertTriangle className="absolute right-3.5 top-4 h-4.5 w-4.5 text-red-500 shrink-0" />
                        )}
                      </div>
                      {errors.email && (
                        <p className="text-[10px] font-semibold text-red-650 tracking-wide font-sans pl-1">
                          {formData.email.trim() === '' ? 'Required field' : 'Please enter a valid email'}
                        </p>
                      )}
                    </div>

                    {/* COMMENT TEXTAREA */}
                    <div className="space-y-1">
                      <div className="relative">
                        <textarea
                          rows={3}
                          value={formData.comment}
                          onChange={(e) => handleInputChange('comment', e.target.value)}
                          placeholder="Question/Comment"
                          className={`w-full bg-[#f4f4f5] text-zinc-900 px-4 py-3.5 pr-10 rounded-xl border font-sans text-sm outline-none transition duration-200 placeholder-zinc-400 resize-none ${
                            errors.comment 
                              ? 'border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.25)]' 
                              : 'border-zinc-300 focus:border-zinc-800'
                          }`}
                        />
                        {errors.comment && (
                          <AlertTriangle className="absolute right-3.5 top-4.5 h-4.5 w-4.5 text-red-500 shrink-0" />
                        )}
                      </div>
                      {errors.comment && (
                        <p className="text-[10px] font-semibold text-red-650 tracking-wide font-sans pl-1">
                          Required field
                        </p>
                      )}
                    </div>

                    {/* ACTIONS BAR */}
                    <div className="flex items-center justify-between pt-2">
                      <p className="text-[10px] text-zinc-450 uppercase tracking-wider font-mono">
                        Secure SSL Encryption
                      </p>
                      
                      <button
                        type="submit"
                        disabled={isSending}
                        className="bg-black hover:bg-zinc-900 text-white font-sans font-bold text-xs uppercase px-5 py-3 rounded-full shadow-lg transition duration-200 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isSending ? (
                          <>
                            <span className="h-3 w-3 border-2 border-white/25 border-t-white rounded-full animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>

                  </motion.form>
                ) : (
                  <motion.div 
                    key="success-message"
                    className="text-center py-6 space-y-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-base text-zinc-900">Message Sent!</h4>
                      <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                        Thank you. Your message has been safely received by our expert Watch Care Specialist. We will contact you at your provided email very shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="text-xs text-gold-primary border border-gold-primary/30 hover:bg-gold-primary/5 px-4 py-2 rounded-full font-serif font-light tracking-wide transition"
                    >
                      Write Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 2. DIRECT WHATSAPP CONNECTOR */}
              <div className="border-t border-zinc-150 pt-5 mt-4 text-center">
                <p className="text-[10px] tracking-wide text-zinc-400 uppercase font-mono mb-3">
                  Instant Response Helper
                </p>
                
                <button
                  type="button"
                  onClick={openWhatsApp}
                  className="w-full bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-white font-sans font-bold text-xs uppercase py-3.5 rounded-xl transition duration-300 flex items-center justify-center gap-3 shadow-md hover:shadow-emerald-500/20 cursor-pointer"
                >
                  {/* Embedded Custom SVG WhatsApp Logo for beautiful rendering */}
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.1 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.853.002-2.63-1.023-5.101-2.887-6.967C16.584 1.948 14.113.922 11.487.922c-5.441 0-9.866 4.42-9.87 9.854-.002 1.9.493 3.754 1.433 5.393l-.936 3.42 3.516-.922zm11.751-6.944c-.31-.155-1.838-.908-2.11-.1-.272.091-.681.908-.836 1.091-.154.183-.31.203-.62.048-.31-.155-1.31-.483-2.494-1.538-.916-.818-1.536-1.829-1.716-2.138-.18-.31-.019-.477.136-.631.14-.139.31-.362.465-.544.155-.181.207-.31.31-.517.103-.207.052-.388-.026-.543-.078-.155-.681-1.642-.931-2.247-.244-.587-.492-.507-.681-.517-.176-.01-.377-.01-.58-.01-.202 0-.533.076-.812.379-.279.303-1.066 1.041-1.066 2.539 0 1.498 1.09 2.943 1.242 3.148.152.205 2.144 3.274 5.195 4.59.726.313 1.292.5 1.733.64.729.231 1.393.199 1.918.12.585-.088 1.838-.751 2.097-1.451.259-.7 2.59-3.235 2.512-3.36-.078-.124-.233-.18-.543-.335z" />
                  </svg>
                  <span>Consult Instantly on WhatsApp</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. CHAT TOGGLE FLOATING ACTION BUTTON */}
      <div className="flex gap-4 items-center pointer-events-auto">
        {/* Secondary Independent Floating WhatsApp Button with Beautiful Tooltip on hover */}
        <div className="relative group/wa">
          <button
            onClick={openWhatsApp}
            className="h-13 w-13 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:bg-[#20ba59] transition-all duration-300 hover:scale-110 cursor-pointer border border-[#20ba59]/20"
            aria-label="Contact Specialist on WhatsApp"
          >
            <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              <path d="M12.008.01C5.397.01.06 5.348.06 11.956c0 2.097.547 4.142 1.587 5.946L.057 24l6.163-1.618c1.751.955 3.719 1.456 5.724 1.457 6.613 0 11.949-5.34 11.953-11.997A11.96 11.96 0 0020.485 3.53a11.94 11.94 0 00-8.477-3.52zm8.477 11.943c-.004 5.433-4.428 9.853-9.864 9.853-1.725-.002-3.225-.5-4.825-1.451l-3.516.922.936-3.42c-.94-1.639-1.435-3.493-1.433-5.393.004-5.434 4.429-9.854 9.87-9.854 2.626.002 5.097 1.028 6.963 2.894 1.864 1.866 2.89 4.337 2.887 6.967zm-3.21 2.222c-.31-.155-1.838-.908-2.11-1-.272-.091-.681-.908-.836-1.091-.154-.183-.31-.203-.62-.048-.31.155-1.31.483-2.494 1.538-.916.818-1.536 1.829-1.716 2.138-.18.31-.019.477.136.631.14.139.31.362.465.544.155.181.207.31.31.517.103.207.052-.388-.026-.543-.078-.155-.681-1.642-.931-2.247-.244-.587-.492-.507-.681-.517-.176-.01-.377-.01-.58-.01-.202 0-.533.076-.812.379-.279.303-1.066 1.041-1.066 2.539 0 1.498 1.09 2.943 1.242 3.148.152.205 2.144 3.274 5.195 4.59.726.313 1.292.5 1.733.64.729.231 1.393.199 1.918.12.585-.088 1.838-.751 2.097-1.451.259-.7 2.59-3.235 2.512-3.36-.078-.124-.233-.18-.543-.335z" />
            </svg>
          </button>
          
          {/* Elegant Tooltip */}
          <div className="absolute right-16 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover/wa:opacity-100 transition-opacity duration-300 mr-2 bg-gradient-to-r from-zinc-950 to-zinc-900 text-gold-primary text-[10px] tracking-widest uppercase font-mono px-3 py-2 rounded-lg border border-gold-primary/30 whitespace-nowrap shadow-xl">
            WhatsApp Specialist
          </div>
        </div>

        {/* Primary Floating Action Toggle with custom requested logo */}
        <div className="relative group/lobby">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`h-14 w-14 rounded-full flex items-center justify-center shadow-3xl transition-all duration-300 hover:scale-105 cursor-pointer relative border ${
              isOpen 
                ? 'bg-black text-rose-500 border-zinc-900 rotate-180' 
                : 'bg-zinc-950 hover:bg-black border-[#cfaf70]/40 text-[#cfaf70]'
            }`}
            aria-label="Toggle Watch Care Specialist Lobby"
          >
            {isOpen ? (
              <X className="h-5 w-5 stroke-[2]" />
            ) : (
              <div className="relative h-full w-full flex items-center justify-center p-3">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS_VfQazrf7YcM3IQRJXS26q2o_pT5hw2N_w&s" 
                  alt="Specialist Logo"
                  referrerPolicy="no-referrer"
                  className="rounded-full h-8 w-8 object-contain bg-zinc-900 border border-zinc-805" 
                />
                
                {/* Pulsing indicator */}
                <span className="absolute top-2 right-2 h-3.5 w-3.5 rounded-full bg-gold-primary border-2 border-zinc-950 animate-pulse flex items-center justify-center">
                  <span className="h-1 w-1 bg-white rounded-full" />
                </span>
              </div>
            )}
          </button>
          
          {/* Elegant Tooltip */}
          <div className="absolute right-16 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover/lobby:opacity-100 transition-opacity duration-300 mr-2 bg-gradient-to-r from-zinc-950 to-zinc-900 text-zinc-200 text-[10px] tracking-widest uppercase font-mono px-3 py-2 rounded-lg border border-zinc-850 whitespace-nowrap shadow-xl">
            Watch Care Specialist
          </div>
        </div>

      </div>

    </div>
  );
}
