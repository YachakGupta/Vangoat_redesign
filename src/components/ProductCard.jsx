import { motion } from 'framer-motion';
import { Heart, Plus, Minus, Trash2 } from 'lucide-react';

const CartQuantityControls = ({ quantity, onDecrease, onIncrease, onRemove, compact = false }) => (
  <div className={`flex items-center gap-2 ${compact ? '' : 'w-full'}`}>
    <div className="flex items-center border border-vangoat-gray rounded-lg overflow-hidden bg-vangoat-white">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDecrease();
        }}
        className="p-2 hover:bg-vangoat-gray transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus size={16} />
      </button>
      <span className="px-3 font-body text-sm font-medium min-w-[2rem] text-center">{quantity}</span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onIncrease();
        }}
        className="p-2 hover:bg-vangoat-gray transition-colors"
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onRemove();
      }}
      className={`flex items-center gap-1 text-vangoat-mid hover:text-red-600 transition-colors font-body text-xs uppercase tracking-wider ${compact ? 'p-2' : 'ml-auto'}`}
      aria-label="Remove from cart"
    >
      <Trash2 size={14} />
      {!compact && <span>Remove</span>}
    </button>
  </div>
);

const ProductCard = ({
  product,
  toggleWishlist,
  isInWishlist,
  addToCart,
  cartQuantity = 0,
  updateQuantity,
  removeFromCart,
}) => {
  const inCart = cartQuantity > 0;

  const handleDecrease = () => updateQuantity(product.id, cartQuantity - 1);
  const handleIncrease = () => {
    if (inCart) {
      updateQuantity(product.id, cartQuantity + 1);
    } else {
      addToCart(product);
    }
  };
  const handleRemove = () => removeFromCart(product.id);

  return (
    <motion.div 
      className="group relative flex flex-col gap-4 cursor-pointer"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-vangoat-gray shadow-md group-hover:shadow-xl transition-shadow duration-300">
        <motion.img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          loading="lazy"
        />
        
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

        {inCart && (
          <div className="absolute top-14 right-4 bg-vangoat-accent text-vangoat-black font-display text-xs tracking-wider px-2 py-1 uppercase z-10">
            In cart ({cartQuantity})
          </div>
        )}

        <button 
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-4 right-4 bg-vangoat-white p-2 rounded-full shadow-md z-10 hover:scale-110 transition-transform ring-1 ring-black/5"
          aria-label={isInWishlist(product.id) ? 'Remove from liked items' : 'Add to liked items'}
        >
          <Heart 
            size={18} 
            className={`${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-vangoat-black'}`} 
          />
        </button>

        {!inCart && (
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="absolute top-4 right-14 bg-vangoat-white p-2 rounded-full shadow-md z-10 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hidden lg:flex hover:bg-vangoat-accent hover:text-vangoat-black"
            aria-label="Quick add"
          >
            <Plus size={18} />
          </button>
        )}

        <div className="hidden lg:flex absolute bottom-0 left-0 w-full p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
          {inCart ? (
            <div
              className="w-full bg-vangoat-white/95 backdrop-blur-sm p-3 rounded-xl shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <CartQuantityControls
                quantity={cartQuantity}
                onDecrease={handleDecrease}
                onIncrease={handleIncrease}
                onRemove={handleRemove}
              />
            </div>
          ) : (
            <button 
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
              className="w-full bg-vangoat-black/90 backdrop-blur-sm text-vangoat-white py-4 rounded-xl font-display tracking-widest text-lg uppercase shadow-xl hover:bg-vangoat-accent hover:text-vangoat-black transition-colors"
            >
              Add To Cart
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1 px-1">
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
          {inCart && (
            <span className="text-vangoat-mid text-sm ml-auto">
              ${product.price * cartQuantity}
            </span>
          )}
        </div>
      </div>

      <div className="lg:hidden" onClick={(e) => e.stopPropagation()}>
        {inCart ? (
          <CartQuantityControls
            quantity={cartQuantity}
            onDecrease={handleDecrease}
            onIncrease={handleIncrease}
            onRemove={handleRemove}
          />
        ) : (
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-full bg-vangoat-black text-vangoat-white py-3 rounded-xl font-display tracking-widest uppercase hover:bg-vangoat-accent hover:text-vangoat-black transition-colors"
          >
            Add To Cart
          </button>
        )}
      </div>

    </motion.div>
  );
};

export default ProductCard;
