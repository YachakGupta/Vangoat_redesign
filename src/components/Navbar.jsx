import { useState, useEffect } from 'react';
import { Search, Heart, ShoppingCart, User, Menu } from 'lucide-react';
import MobileMenu from './MobileMenu';

const Navbar = ({
  cartCount,
  toggleCart,
  wishlistCount,
  toggleWishlist,
  toggleSearch,
  toggleProfile,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const iconBtnClass = 'hover:text-vangoat-accent transition-colors relative';

  return (
    <>
      <nav
        className={`fixed w-full z-40 transition-all duration-300 ${
          isScrolled ? 'bg-vangoat-white text-vangoat-black shadow-md py-4 top-0' : 'bg-transparent text-vangoat-black py-6 top-[32px] md:top-[36px]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex justify-between items-center">
          
          <div className="flex-1 md:hidden">
            <button type="button" onClick={() => setIsMobileMenuOpen(true)} aria-label="Open menu">
              <Menu size={24} />
            </button>
          </div>

          <div className="hidden md:flex flex-1 gap-6 font-display tracking-wider text-lg">
            <a href="#shop" className="hover:text-vangoat-accent transition-colors">Shop</a>
            <a href="#collections" className="hover:text-vangoat-accent transition-colors">Collections</a>
            <a href="#lookbook" className="hover:text-vangoat-accent transition-colors">Lookbook</a>
          </div>

          <div className="flex-1 flex justify-center">
            <a href="/" className="font-display text-4xl tracking-widest font-bold">
              VANGOAT
            </a>
          </div>

          <div className="flex-1 flex justify-end items-center gap-3 md:gap-6">
            <button
              type="button"
              className={iconBtnClass}
              aria-label="Search products"
              onClick={toggleSearch}
            >
              <Search size={20} />
            </button>
            <button
              type="button"
              className={iconBtnClass}
              aria-label="View liked items"
              onClick={toggleWishlist}
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className={iconBtnClass}
              aria-label="User profile"
              onClick={toggleProfile}
            >
              <User size={20} />
            </button>
            <button
              type="button"
              className={iconBtnClass}
              aria-label="Cart"
              onClick={toggleCart}
            >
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

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onSearch={() => {
          setIsMobileMenuOpen(false);
          toggleSearch();
        }}
        onWishlist={() => {
          setIsMobileMenuOpen(false);
          toggleWishlist();
        }}
        onProfile={() => {
          setIsMobileMenuOpen(false);
          toggleProfile();
        }}
        wishlistCount={wishlistCount}
      />
    </>
  );
};

export default Navbar;
