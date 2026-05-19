import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const TrendingCarousel = ({
  addToCart,
  updateQuantity,
  removeFromCart,
  getCartQuantity,
  toggleWishlist,
  isInWishlist,
}) => {
  const carouselRef = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const carouselProducts = [...products, ...products];

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section ref={containerRef} className="py-20 md:py-32 bg-vangoat-gray overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 mb-12 flex justify-between items-end">
        <div>
          <h2 className="font-display text-5xl md:text-7xl uppercase text-vangoat-black">
            Trending Now
          </h2>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-4">
          <button 
            onClick={() => scroll('left')}
            className="p-3 border border-vangoat-black rounded-full hover:bg-vangoat-black hover:text-vangoat-white transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-3 border border-vangoat-black rounded-full hover:bg-vangoat-black hover:text-vangoat-white transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Carousel Container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="max-w-[1440px] mx-auto pl-6 lg:pl-10"
      >
        <div 
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-8 pr-6 lg:pr-10"
        >
          {carouselProducts.map((product, index) => (
            <div key={`${product.id}-${index}`} className="min-w-[280px] md:min-w-[320px] lg:min-w-[380px] snap-start shrink-0">
              <ProductCard 
                product={product} 
                addToCart={addToCart}
                cartQuantity={getCartQuantity(product.id)}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
                toggleWishlist={toggleWishlist}
                isInWishlist={isInWishlist}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default TrendingCarousel;
