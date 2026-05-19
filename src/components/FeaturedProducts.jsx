import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import { HASH_TO_SHOP_TAB, SHOP_TAB_HASH } from '../utils/navigation';

const matchesTab = (product, tab) => {
  if (tab === 'ALL') return true;
  if (tab === 'BUNDLES') return product.audience === 'bundle';
  if (tab === 'MEN') return product.audience === 'men' || product.audience === 'unisex';
  if (tab === 'WOMEN') return product.audience === 'women' || product.audience === 'unisex';
  return false;
};

const tabFromHash = () => {
  const hash = window.location.hash.replace('#', '');
  return HASH_TO_SHOP_TAB[hash] || 'ALL';
};

const FeaturedProducts = ({
  addToCart,
  updateQuantity,
  removeFromCart,
  getCartQuantity,
  toggleWishlist,
  isInWishlist,
}) => {
  const [activeTab, setActiveTab] = useState(tabFromHash);

  const tabs = ['ALL', 'MEN', 'WOMEN', 'BUNDLES'];

  useEffect(() => {
    const syncFromHash = () => setActiveTab(tabFromHash());
    const onShopFilter = (e) => {
      if (e.detail?.tab) setActiveTab(e.detail.tab);
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('shop-filter', onShopFilter);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('shop-filter', onShopFilter);
    };
  }, []);

  const setTab = (tab) => {
    setActiveTab(tab);
    window.history.replaceState(null, '', `#${SHOP_TAB_HASH[tab]}`);
  };

  const filteredProducts = products.filter((product) => matchesTab(product, activeTab));

  return (
    <section id="shop" className="py-20 md:py-32 bg-vangoat-white scroll-mt-28">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        <motion.div
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h2 className="font-display text-5xl md:text-7xl uppercase text-vangoat-black mb-2">
              Tactical Collection
            </h2>
            <p className="font-body text-vangoat-mid text-lg">
              Engineered for performance. Designed for the streets.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 md:gap-4" role="tablist" aria-label="Filter products">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setTab(tab)}
                className={`font-display tracking-widest text-lg px-4 py-2 border-b-2 transition-colors duration-300 ${
                  activeTab === tab 
                    ? 'border-vangoat-black text-vangoat-black' 
                    : 'border-transparent text-vangoat-mid hover:text-vangoat-black'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id}
                  product={product} 
                  addToCart={addToCart}
                  cartQuantity={getCartQuantity(product.id)}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                  toggleWishlist={toggleWishlist}
                  isInWishlist={isInWishlist}
                />
              ))
            ) : (
               <div className="col-span-full py-20 text-center text-vangoat-mid font-body">
                 No products found for this category.
               </div>
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default FeaturedProducts;
