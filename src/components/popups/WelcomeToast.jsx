import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, X } from 'lucide-react';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { navigateToShop } from '../../utils/navigation';

const WelcomeToast = ({ isOpen, onClose }) => {
  const progressRef = useRef(null);
  const requestRef = useRef(null);
  const startTimeRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 640);
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEscapeKey(() => {
    if (isOpen) onClose();
  });

  useEffect(() => {
    if (isOpen) {
      const duration = 6000;
      startTimeRef.current = null; // Reset start time

      const animate = (time) => {
        if (!startTimeRef.current) startTimeRef.current = time;
        const elapsed = time - startTimeRef.current;
        const progress = Math.max(1 - elapsed / duration, 0);

        if (progressRef.current) {
          progressRef.current.style.width = `${progress * 100}%`;
        }

        if (elapsed < duration) {
          requestRef.current = requestAnimationFrame(animate);
        } else {
          onClose();
        }
      };

      requestRef.current = requestAnimationFrame(animate);

      return () => {
        if (requestRef.current) {
          cancelAnimationFrame(requestRef.current);
        }
      };
    }
  }, [isOpen, onClose]);

  const handleClose = () => {
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    onClose();
  };

  const variants = isMobile ? {
    initial: { y: '100%' },
    animate: { y: 0 },
    exit: { y: '100%' }
  } : {
    initial: { x: 30, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 30, opacity: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variants}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 sm:bottom-[24px] sm:left-auto sm:right-[24px] z-[9998] w-full sm:w-[280px] bg-white rounded-t-[16px] sm:rounded-[14px] border border-black/[0.08] overflow-hidden shadow-2xl"
        >
          {/* Top Section */}
          <div className="p-4 flex items-start gap-3 relative">
            <button 
              onClick={handleClose}
              className="absolute top-[10px] right-[10px] text-vangoat-mid hover:text-vangoat-black transition-colors"
              aria-label="Close"
            >
              <X size={14} />
            </button>

            <div className="w-[36px] h-[36px] rounded-[10px] bg-[#0a0a0a] flex items-center justify-center shrink-0">
              <Zap size={16} color="#C8FF00" />
            </div>

            <div className="pr-4">
              <h3 className="font-body text-[13px] font-medium text-vangoat-black leading-tight">
                Welcome to Vangoat™
              </h3>
              <p className="font-body text-[11px] text-vangoat-mid leading-[1.5] mt-[2px]">
                New tactical collection just dropped. Limited units — shop before it sells out.
              </p>
            </div>
          </div>

          {/* Buttons Row */}
          <div className="px-4 pb-4 flex gap-[6px]">
            <button 
              onClick={handleClose}
              className="flex-1 bg-transparent text-vangoat-mid border border-black/10 rounded-[8px] font-body text-[11px] font-medium uppercase tracking-[0.06em] py-[8px] hover:bg-black/[0.03] transition-colors"
            >
              Maybe later
            </button>
            <button 
              type="button"
              onClick={() => {
                handleClose();
                navigateToShop('ALL');
              }}
              className="flex-1 bg-[#0a0a0a] text-white border-none rounded-[8px] font-body text-[11px] font-medium uppercase tracking-[0.06em] py-[8px] hover:bg-[#222] transition-colors"
            >
              Shop now
            </button>
          </div>

          {/* Progress Bar */}
          <div 
            ref={progressRef}
            className="absolute bottom-0 left-0 h-[2px] bg-[#C8FF00]"
            style={{ width: '100%' }}
          ></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeToast;
