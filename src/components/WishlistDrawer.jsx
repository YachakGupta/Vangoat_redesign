import { Heart, ShoppingCart } from 'lucide-react';
import { products } from '../data/products';
import { navigateToShop } from '../utils/navigation';

const WishlistDrawer = ({
  isOpen,
  onClose,
  wishlistItems,
  removeFromWishlist,
  addToCart,
}) => {
  if (!isOpen) return null;

  const likedProducts = products.filter((p) => wishlistItems.includes(p.id));

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-label="Liked items"
        className="relative w-full max-w-md bg-vangoat-white h-full shadow-2xl flex flex-col animate-slide-in-right"
      >
        <div className="p-6 border-b border-vangoat-gray flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart size={22} className="fill-red-500 text-red-500" />
            <h2 className="font-display text-3xl tracking-widest uppercase">Liked Items</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-vangoat-black hover:text-vangoat-accent font-bold text-xl"
            aria-label="Close liked items"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {likedProducts.length === 0 ? (
            <div className="text-center mt-10">
              <Heart size={40} className="mx-auto text-vangoat-mid mb-4" />
              <p className="text-vangoat-mid font-body">No liked items yet.</p>
              <p className="text-vangoat-mid font-body text-sm mt-2">
                Tap the heart on any product to save it here.
              </p>
            </div>
          ) : (
            likedProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 border-b border-vangoat-gray/50 pb-6 last:border-0"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-24 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl uppercase leading-tight truncate">
                    {product.name}
                  </h3>
                  <p className="text-vangoat-mid text-sm mb-3">{product.category}</p>
                  <p className="font-bold mb-3">${product.price}</p>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="flex items-center justify-center gap-2 w-full bg-vangoat-black text-vangoat-white font-body text-xs uppercase tracking-wider px-3 py-2.5 hover:bg-vangoat-accent hover:text-vangoat-black transition-colors"
                    >
                      <ShoppingCart size={14} />
                      Add to cart
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product.id)}
                      className="flex items-center justify-center gap-2 w-full border border-vangoat-gray font-body text-xs uppercase tracking-wider px-3 py-2.5 hover:border-red-400 hover:text-red-600 transition-colors"
                    >
                      <Heart size={14} className="fill-red-500 text-red-500" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-vangoat-gray">
          <div className="flex justify-between items-center font-display text-2xl tracking-wider mb-4">
            <span>Items</span>
            <span>{likedProducts.length}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              navigateToShop('ALL');
            }}
            className="w-full bg-vangoat-black text-vangoat-white font-display text-xl tracking-wider py-4 uppercase hover:bg-vangoat-accent hover:text-vangoat-black transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default WishlistDrawer;
