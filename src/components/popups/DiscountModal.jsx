import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { navigateToShop } from '../../utils/navigation';

const DiscountModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const modalRef = useRef(null);

  useEscapeKey(() => {
    if (isOpen) onClose();
  });

  // Focus trap
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length) {
        focusableElements[0].focus();
      }
    }
  }, [isOpen]);

  const handleCopy = () => {
    navigator.clipboard.writeText('GOAT20');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="absolute inset-0 bg-black/60 z-[9999]"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            ref={modalRef}
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative z-[10000] w-full max-w-[90vw] sm:max-w-[380px] bg-white rounded-[16px] overflow-hidden shadow-2xl"
          >
            {/* TOP SECTION */}
            <div className="bg-[#0a0a0a] pt-8 pb-6 px-5 sm:px-7 text-center relative">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-white/35 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X size={16} />
              </button>

              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-[6px] h-[6px] rounded-full bg-[#C8FF00] animate-pulse-dot"></div>
                <span className="font-body text-[10px] uppercase tracking-[0.14em] text-[#C8FF00] font-bold">
                  Exclusive Offer — Members Only
                </span>
              </div>

              <h2 className="font-display text-[3rem] sm:text-[4rem] leading-[0.95] tracking-[0.02em] uppercase m-0 p-0 text-white flex flex-col items-center">
                <span>GET</span>
                <span className="text-[#C8FF00]">20% OFF</span>
              </h2>

              <p className="font-body text-[11px] font-light text-white/45 leading-[1.6] mt-4 max-w-[240px] mx-auto">
                Your first Vangoat order. Limited time — grab it before it's gone.
              </p>
            </div>

            {/* BOTTOM SECTION */}
            <div className="bg-white pt-5 pb-6 px-5 sm:px-7">
              <div className="bg-[#f5f5f5] border-[1.5px] border-dashed border-[#d0d0d0] rounded-[10px] px-4 py-3 flex items-center justify-between mb-3">
                <span className="font-display text-[1.6rem] leading-none text-[#0a0a0a] tracking-[0.1em] pt-1">
                  GOAT20
                </span>
                <button 
                  onClick={handleCopy}
                  className={`border-none rounded-[6px] font-body text-[10px] font-medium uppercase px-[12px] py-[5px] transition-colors ${
                    copied ? 'bg-[#C8FF00] text-[#0a0a0a]' : 'bg-[#0a0a0a] text-white hover:bg-[#222]'
                  }`}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <button 
                type="button"
                onClick={() => {
                  onClose();
                  navigateToShop('ALL');
                }}
                className="w-full bg-[#0a0a0a] text-white border-none rounded-[10px] font-body text-[12px] font-medium uppercase tracking-[0.08em] p-[13px] hover:bg-[#222] transition-colors mt-[0.75rem]"
              >
                Shop the collection →
              </button>

              <p className="font-body text-[10px] text-[#aaa] text-center mt-2">
                One use per customer. Excludes sale items.
              </p>
            </div>
            
            <style>
              {`
                @keyframes pulse-dot {
                  0%, 100% { transform: scale(1); opacity: 1; }
                  50% { transform: scale(1.5); opacity: 0.4; }
                }
                .animate-pulse-dot {
                  animation: pulse-dot 1.2s ease-in-out infinite;
                }
              `}
            </style>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DiscountModal;
