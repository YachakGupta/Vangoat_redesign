import { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const FeaturedProducts = ({ addToCart, toggleWishlist, isInWishlist }) => {
  const [activeTab, setActiveTab] = useState('ALL');

  const tabs = ['ALL', 'MEN', 'WOMEN', 'BUNDLES'];

  const filteredProducts = products.filter(product => {
    if (activeTab === 'ALL') return true;
    if (activeTab === 'MEN' && product.name.includes('(Men)')) return true; 
    if (activeTab === 'WOMEN' && product.name.includes('(Women)')) return true; 
    if (activeTab === 'BUNDLES' && product.category === 'Bundle') return true;
    return false;
  });

  return (
    <section id="shop" className="py-20 md:py-32 bg-vangoat-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="font-display text-5xl md:text-7xl uppercase text-vangoat-black mb-2">
              Tactical Collection
            </h2>
            <p className="font-body text-vangoat-mid text-lg">
              Engineered for performance. Designed for the streets.
            </p>
          </div>
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 md:gap-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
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
        </div>

        {/* Product Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <motion.div 
                key={product.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                }}
              >
                <ProductCard 
                  product={product} 
                  addToCart={addToCart} 
                  toggleWishlist={toggleWishlist}
                  isInWishlist={isInWishlist}
                />
              </motion.div>
            ))
          ) : (
             <div className="col-span-full py-20 text-center text-vangoat-mid font-body">
               No products found for this category.
             </div>
          )}
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturedProducts;
