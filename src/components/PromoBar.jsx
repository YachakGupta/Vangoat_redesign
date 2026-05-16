import { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PromoBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-vangoat-black text-vangoat-white w-full py-2 px-4 relative z-50 text-xs md:text-sm flex justify-center items-center overflow-hidden"
        >
          <span className="font-body text-center">
            🚚 Free Shipping on Orders Over $150 | Worldwide Delivery
          </span>
          <button
            onClick={() => setIsVisible(false)}
            className="absolute right-4 text-vangoat-gray hover:text-vangoat-accent transition-colors"
            aria-label="Close promo bar"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PromoBar;
