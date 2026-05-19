import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from './hooks/useCart';
import { useWishlist } from './hooks/useWishlist';
import { useScrollPopups } from './hooks/useScrollPopups';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustBar from './components/TrustBar';
import FeaturedProducts from './components/FeaturedProducts';
import CategoryGrid from './components/CategoryGrid';
import FabricTech from './components/FabricTech';
import PromoBanner from './components/PromoBanner';
import NewDropSection from './components/NewDropSection';
import TrendingCarousel from './components/TrendingCarousel';
import BrandStory from './components/BrandStory';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CookieBar from './components/popups/CookieBar';
import DiscountModal from './components/popups/DiscountModal';
import WelcomeToast from './components/popups/WelcomeToast';
import SearchModal from './components/SearchModal';
import WishlistDrawer from './components/WishlistDrawer';
import ProfileModal from './components/ProfileModal';
import { useState } from 'react';

function App() {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    getCartQuantity,
    clearCart,
    cartCount,
    cartTotal,
    isCartOpen,
    toggleCart,
  } = useCart();
  const {
    wishlistItems,
    toggleWishlist,
    removeFromWishlist,
    isInWishlist,
    isWishlistOpen,
    openWishlistPanel,
    closeWishlistPanel,
    wishlistCount,
  } = useWishlist();
  const { active, closeCookie, closeDiscount, closeWelcome } = useScrollPopups();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <div className="font-body text-vangoat-black bg-vangoat-white min-h-screen">
      <AnnouncementBar />
      <Navbar
        cartCount={cartCount}
        toggleCart={() => {
          if (isWishlistOpen) closeWishlistPanel();
          toggleCart();
        }}
        wishlistCount={wishlistCount}
        toggleWishlist={() => {
          if (isCartOpen) toggleCart();
          openWishlistPanel();
        }}
        toggleSearch={() => setIsSearchOpen(true)}
        toggleProfile={() => setIsProfileOpen(true)}
      />
      
      <main>
        <HeroSection />
        <TrustBar />
        <FeaturedProducts
          addToCart={addToCart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          getCartQuantity={getCartQuantity}
          toggleWishlist={toggleWishlist}
          isInWishlist={isInWishlist}
        />
        <CategoryGrid />
        <FabricTech />
        <PromoBanner />
        <NewDropSection />
        <TrendingCarousel
          addToCart={addToCart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          getCartQuantity={getCartQuantity}
          toggleWishlist={toggleWishlist}
          isInWishlist={isInWishlist}
        />
        <BrandStory />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      <CookieBar isOpen={active.cookie} onClose={closeCookie} />
      <DiscountModal isOpen={active.discount} onClose={closeDiscount} />
      <WelcomeToast isOpen={active.welcome} onClose={closeWelcome} />

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        wishlistCount={wishlistCount}
      />
      {isWishlistOpen && (
        <WishlistDrawer
          isOpen={isWishlistOpen}
          onClose={closeWishlistPanel}
          wishlistItems={wishlistItems}
          removeFromWishlist={removeFromWishlist}
          addToCart={addToCart}
        />
      )}

      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => {
              if (isWishlistOpen) closeWishlistPanel();
              toggleCart();
            }}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-label="Shopping cart"
            className="relative w-full max-w-md bg-vangoat-white h-full shadow-2xl flex flex-col animate-slide-in-right"
          >
            <div className="p-6 border-b border-vangoat-gray flex justify-between items-center">
              <h2 className="font-display text-3xl tracking-widest uppercase">Your Cart</h2>
              <button
                type="button"
                onClick={toggleCart}
                className="text-vangoat-black hover:text-vangoat-accent font-bold text-xl"
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {cartItems.length === 0 ? (
                <p className="text-vangoat-mid font-body text-center mt-10">Your cart is empty.</p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b border-vangoat-gray/50 pb-6 last:border-0">
                    <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl uppercase leading-tight truncate">{item.name}</h3>
                      <p className="text-vangoat-mid text-sm mb-3">{item.category}</p>
                      <p className="font-bold mb-1">${item.price} each</p>
                      <p className="text-vangoat-mid text-sm mb-3">Subtotal: ${item.price * item.quantity}</p>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center border border-vangoat-gray rounded w-fit">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-vangoat-gray transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-3 font-body text-sm min-w-[2rem] text-center">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-vangoat-gray transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center gap-2 text-vangoat-mid hover:text-red-600 transition-colors font-body text-xs uppercase tracking-wider w-fit"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                          Remove item
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-vangoat-gray">
              <div className="flex justify-between items-center font-display text-2xl tracking-wider mb-4">
                <span>Total</span>
                <span>${cartTotal}</span>
              </div>
              {cartItems.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full mb-3 font-body text-sm text-vangoat-mid hover:text-vangoat-black transition-colors uppercase tracking-wider"
                >
                  Clear cart
                </button>
              )}
              <button
                type="button"
                disabled={cartItems.length === 0}
                className="w-full bg-vangoat-black text-vangoat-white font-display text-xl tracking-wider py-4 uppercase hover:bg-vangoat-accent hover:text-vangoat-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
