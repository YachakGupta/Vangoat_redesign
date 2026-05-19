import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, Send, Music, Search, Heart, User } from 'lucide-react'; 

const MobileMenu = ({ isOpen, onClose, onSearch, onWishlist, onProfile, wishlistCount }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-vangoat-black z-[60]"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-vangoat-white z-[70] flex flex-col shadow-2xl"
          >
            <div className="flex justify-between items-center p-6 border-b border-vangoat-gray">
              <span className="font-display text-2xl tracking-widest text-vangoat-black">VANGOAT</span>
              <button type="button" onClick={onClose} aria-label="Close menu">
                <X size={24} className="text-vangoat-black hover:text-vangoat-accent" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto py-6 px-6 flex flex-col gap-6 font-display text-2xl">
              <a href="#shop" className="text-vangoat-black hover:text-vangoat-accent transition-colors" onClick={onClose}>Shop</a>
              <a href="#collections" className="text-vangoat-black hover:text-vangoat-accent transition-colors" onClick={onClose}>Collections</a>
              <a href="#lookbook" className="text-vangoat-black hover:text-vangoat-accent transition-colors" onClick={onClose}>Lookbook</a>
              <a href="#fabric" className="text-vangoat-black hover:text-vangoat-accent transition-colors" onClick={onClose}>Fabric Tech</a>
            </div>

            <div className="p-6 border-t border-vangoat-gray flex flex-col gap-3">
              <button
                type="button"
                onClick={onSearch}
                className="flex items-center gap-3 font-body text-base normal-case tracking-normal py-2 hover:text-vangoat-accent transition-colors"
              >
                <Search size={20} />
                Search products
              </button>
              <button
                type="button"
                onClick={onWishlist}
                className="flex items-center gap-3 font-body text-base normal-case tracking-normal py-2 hover:text-vangoat-accent transition-colors"
              >
                <Heart size={20} className={wishlistCount > 0 ? 'fill-red-500 text-red-500' : ''} />
                Liked items {wishlistCount > 0 && `(${wishlistCount})`}
              </button>
              <button
                type="button"
                onClick={onProfile}
                className="flex items-center gap-3 font-body text-base normal-case tracking-normal py-2 hover:text-vangoat-accent transition-colors"
              >
                <User size={20} />
                My profile
              </button>
              <div className="flex gap-4 pt-2">
                <a href="#" className="p-2 bg-vangoat-black text-vangoat-white rounded-full hover:bg-vangoat-accent hover:text-vangoat-black transition-colors" aria-label="Instagram"><Camera size={20} /></a>
                <a href="#" className="p-2 bg-vangoat-black text-vangoat-white rounded-full hover:bg-vangoat-accent hover:text-vangoat-black transition-colors" aria-label="TikTok"><Music size={20} /></a>
                <a href="#" className="p-2 bg-vangoat-black text-vangoat-white rounded-full hover:bg-vangoat-accent hover:text-vangoat-black transition-colors" aria-label="Telegram"><Send size={20} /></a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
