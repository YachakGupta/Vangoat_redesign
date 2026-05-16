import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { useEscapeKey } from '../../hooks/useEscapeKey';

const CookieBar = ({ isOpen, onClose }) => {
  useEscapeKey(() => {
    if (isOpen) onClose();
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[9999] bg-[#0a0a0a] border-t border-white/[0.08] p-4 sm:px-10 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-1/2 sm:-translate-y-1/2 sm:right-6 text-white/35 hover:text-white transition-colors p-2"
            aria-label="Close"
          >
            <X size={14} />
          </button>

          <div className="flex items-start gap-3 pr-8 sm:pr-12">
            <div className="mt-0.5">
              <Cookie size={18} color="#C8FF00" />
            </div>
            <div>
              <h3 className="font-body text-[13px] font-medium text-white mb-0.5 tracking-wide">We use cookies</h3>
              <p className="font-body text-[11px] text-white/45 leading-[1.6] max-w-lg">
                We use cookies to personalise your experience and analyse site traffic. Accept or decline below.
              </p>
            </div>
          </div>

          <div className="flex gap-3 w-full sm:w-auto mt-2 sm:mt-0 shrink-0">
            <button 
              onClick={onClose}
              className="flex-1 sm:flex-none bg-white/[0.07] border border-white/10 text-white/60 hover:bg-white/[0.12] rounded-[8px] font-body text-[11px] font-medium uppercase tracking-[0.06em] px-[18px] py-[8px] transition-colors"
            >
              Decline
            </button>
            <button 
              onClick={onClose}
              className="flex-1 sm:flex-none bg-[#C8FF00] text-[#0a0a0a] border-none rounded-[8px] font-body text-[11px] font-medium uppercase tracking-[0.06em] px-[18px] py-[8px] hover:opacity-85 transition-opacity"
            >
              Accept All
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBar;
