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

function App() {
  const { cartItems, addToCart, cartCount, isCartOpen, toggleCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { active, closeCookie, closeDiscount, closeWelcome } = useScrollPopups();

  return (
    <div className="font-body text-vangoat-black bg-vangoat-white min-h-screen">
      <AnnouncementBar />
      <Navbar cartCount={cartCount} toggleCart={toggleCart} />
      
      <main>
        <HeroSection />
        <TrustBar />
        <FeaturedProducts addToCart={addToCart} toggleWishlist={toggleWishlist} isInWishlist={isInWishlist} />
        <CategoryGrid />
        <FabricTech />
        <PromoBanner />
        <NewDropSection />
        <TrendingCarousel addToCart={addToCart} toggleWishlist={toggleWishlist} isInWishlist={isInWishlist} />
        <BrandStory />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      {/* Popup System */}
      <CookieBar isOpen={active.cookie} onClose={closeCookie} />
      <DiscountModal isOpen={active.discount} onClose={closeDiscount} />
      <WelcomeToast isOpen={active.welcome} onClose={closeWelcome} />

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={toggleCart}></div>
          <div className="relative w-full max-w-md bg-vangoat-white h-full shadow-2xl flex flex-col slide-in-right">
            <div className="p-6 border-b border-vangoat-gray flex justify-between items-center">
              <h2 className="font-display text-3xl tracking-widest uppercase">Your Cart</h2>
              <button onClick={toggleCart} className="text-vangoat-black hover:text-vangoat-accent font-bold text-xl">✕</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {cartItems.length === 0 ? (
                <p className="text-vangoat-mid font-body text-center mt-10">Your cart is empty.</p>
              ) : (
                cartItems.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-lg" />
                    <div className="flex-1">
                      <h3 className="font-display text-xl uppercase leading-tight">{item.name}</h3>
                      <p className="text-vangoat-mid text-sm mb-2">{item.category}</p>
                      <div className="flex justify-between items-center">
                        <span className="font-bold">${item.price}</span>
                        <span className="text-sm bg-vangoat-gray px-2 py-1 rounded">Qty: {item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-vangoat-gray">
              <div className="flex justify-between items-center font-display text-2xl tracking-wider mb-6">
                <span>Total</span>
                <span>${cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)}</span>
              </div>
              <button className="w-full bg-vangoat-black text-vangoat-white font-display text-xl tracking-wider py-4 uppercase hover:bg-vangoat-accent hover:text-vangoat-black transition-colors">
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
