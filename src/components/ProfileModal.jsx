import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, MapPin, Package, Heart, X } from 'lucide-react';
import { useEscapeKey } from '../hooks/useEscapeKey';

const ProfileModal = ({ isOpen, onClose, wishlistCount }) => {
  useEscapeKey(() => {
    if (isOpen) onClose();
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="User profile"
            className="relative w-full max-w-md bg-vangoat-white rounded-2xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25 }}
          >
            <div className="bg-vangoat-black text-vangoat-white p-6 relative">
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
                aria-label="Close profile"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-vangoat-accent text-vangoat-black flex items-center justify-center">
                  <User size={32} />
                </div>
                <div>
                  <h2 className="font-display text-3xl tracking-wider uppercase">Urban Warrior</h2>
                  <p className="font-body text-sm text-white/60 mt-1">VANGOAT Squad Member</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 font-body">
              <div className="flex items-center gap-3 text-vangoat-mid">
                <Mail size={18} />
                <span>guest@vangoat.com</span>
              </div>
              <div className="flex items-center gap-3 text-vangoat-mid">
                <MapPin size={18} />
                <span>Toronto, Canada</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-vangoat-gray rounded-xl p-4 text-center">
                  <Package size={20} className="mx-auto mb-2 text-vangoat-black" />
                  <p className="font-display text-2xl">0</p>
                  <p className="text-xs text-vangoat-mid uppercase tracking-wider">Orders</p>
                </div>
                <div className="bg-vangoat-gray rounded-xl p-4 text-center">
                  <Heart size={20} className="mx-auto mb-2 text-red-500 fill-red-500" />
                  <p className="font-display text-2xl">{wishlistCount}</p>
                  <p className="text-xs text-vangoat-mid uppercase tracking-wider">Liked</p>
                </div>
              </div>

              <p className="text-xs text-vangoat-mid text-center pt-2">
                Member since January 2025 · Demo profile
              </p>

              <button
                type="button"
                onClick={onClose}
                className="w-full bg-vangoat-black text-vangoat-white font-display text-lg tracking-wider py-3 uppercase hover:bg-vangoat-accent hover:text-vangoat-black transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProfileModal;
