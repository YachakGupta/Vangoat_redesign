import { motion } from 'framer-motion';
import { Heart, Plus } from 'lucide-react';

const ProductCard = ({ product, toggleWishlist, isInWishlist, addToCart }) => {
  return (
    <motion.div 
      className="group relative flex flex-col gap-4 cursor-pointer"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-vangoat-gray shadow-md group-hover:shadow-xl transition-shadow duration-300">
        <motion.img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          loading="lazy"
        />
        
        {/* Badges */}
        {product.badge && (
          <div className="absolute top-4 left-4 bg-vangoat-black text-vangoat-white font-display text-sm tracking-wider px-3 py-1 uppercase z-10">
            {product.badge}
          </div>
        )}
        {product.isSale && !product.badge && (
          <div className="absolute top-4 left-4 bg-vangoat-accent text-vangoat-black font-display text-sm tracking-wider px-3 py-1 uppercase z-10">
            Sale
          </div>
        )}

        {/* Wishlist Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-4 right-4 bg-vangoat-white p-2 rounded-full shadow-md z-10 hover:scale-110 transition-transform"
          aria-label="Add to wishlist"
        >
          <Heart 
            size={18} 
            className={`${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-vangoat-black'}`} 
          />
        </button>

        {/* Quick Add Hover Button (Desktop) */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="absolute top-4 right-14 bg-vangoat-white p-2 rounded-full shadow-md z-10 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hidden lg:flex hover:bg-vangoat-accent hover:text-vangoat-black"
          aria-label="Quick add"
        >
          <Plus size={18} />
        </button>

        {/* Add to cart hover overlay (Desktop) */}
        <div className="hidden lg:flex absolute bottom-0 left-0 w-full p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-full bg-vangoat-black/90 backdrop-blur-sm text-vangoat-white py-4 rounded-xl font-display tracking-widest text-lg uppercase shadow-xl hover:bg-vangoat-accent hover:text-vangoat-black transition-colors"
          >
            Add To Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1 px-1">
        {/* Low Stock Warning */}
        {product.stockLeft < 5 && (
          <span className="text-red-500 text-xs font-bold uppercase tracking-wider mb-1">
            Only {product.stockLeft} left!
          </span>
        )}
        
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-display text-xl uppercase leading-tight line-clamp-2">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0 text-sm">
            <span className="text-yellow-500">⭐</span>
            <span className="font-body font-medium">{product.rating}</span>
            <span className="text-vangoat-mid text-xs">({product.reviews})</span>
          </div>
        </div>
        
        <span className="text-vangoat-mid text-sm">{product.category}</span>
        
        <div className="flex items-center gap-3 mt-1 font-body text-lg">
          <span className="font-bold">${product.price}</span>
          {product.originalPrice && (
            <span className="text-vangoat-mid line-through text-sm">${product.originalPrice}</span>
          )}
        </div>
      </div>

      {/* Add to Cart Button (Mobile/Tablet) */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          addToCart(product);
        }}
        className="lg:hidden w-full bg-vangoat-black text-vangoat-white py-3 rounded-xl font-display tracking-widest uppercase hover:bg-vangoat-accent hover:text-vangoat-black transition-colors"
      >
        Add To Cart
      </button>

    </motion.div>
  );
};

export default ProductCard;
