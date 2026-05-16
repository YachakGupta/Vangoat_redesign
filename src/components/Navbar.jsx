import { useState, useEffect } from 'react';
import { Search, Heart, ShoppingCart, User, Menu } from 'lucide-react';
import MobileMenu from './MobileMenu';

const Navbar = ({ cartCount, toggleCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed w-full z-40 transition-all duration-300 ${
          isScrolled ? 'bg-vangoat-white text-vangoat-black shadow-md py-4 top-0' : 'bg-transparent text-vangoat-black py-6 top-[32px] md:top-[36px]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex justify-between items-center">
          
          {/* Mobile Left */}
          <div className="flex-1 md:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)} aria-label="Open menu">
              <Menu size={24} />
            </button>
          </div>

          {/* Desktop Left (Links) */}
          <div className="hidden md:flex flex-1 gap-6 font-display tracking-wider text-lg">
            <a href="#shop" className="hover:text-vangoat-accent transition-colors">Shop</a>
            <a href="#collections" className="hover:text-vangoat-accent transition-colors">Collections</a>
            <a href="#lookbook" className="hover:text-vangoat-accent transition-colors">Lookbook</a>
          </div>

          {/* Center (Logo) */}
          <div className="flex-1 flex justify-center">
            <a href="/" className="font-display text-4xl tracking-widest font-bold">
              VANGOAT
            </a>
          </div>

          {/* Desktop/Mobile Right (Icons) */}
          <div className="flex-1 flex justify-end items-center gap-4 md:gap-6">
            <button className="hidden md:block hover:text-vangoat-accent transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
            <button className="hidden md:block hover:text-vangoat-accent transition-colors" aria-label="Wishlist">
              <Heart size={20} />
            </button>
            <button className="hidden md:block hover:text-vangoat-accent transition-colors" aria-label="Account">
              <User size={20} />
            </button>
            <button className="relative hover:text-vangoat-accent transition-colors" aria-label="Cart" onClick={toggleCart}>
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-vangoat-accent text-vangoat-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </nav>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
};

export default Navbar;
