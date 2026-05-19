import { categories } from '../data/categories';
import { motion } from 'framer-motion';
import { navigateToShop } from '../utils/navigation';

const SLUG_TO_TAB = {
  mens: 'MEN',
  womens: 'WOMEN',
  bundles: 'BUNDLES',
};

const CategoryGrid = () => {
  return (
    <section id="collections" className="py-20 md:py-32 bg-vangoat-gray scroll-mt-28">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        <div className="text-center mb-12">
          <h2 className="font-display text-5xl md:text-7xl uppercase text-vangoat-black">
            Shop By Collection
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.div 
              key={category.id}
              role="button"
              tabIndex={0}
              onClick={() => navigateToShop(SLUG_TO_TAB[category.slug])}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigateToShop(SLUG_TO_TAB[category.slug]);
                }
              }}
              className={`group relative overflow-hidden rounded-2xl h-[400px] md:h-[500px] cursor-pointer ${index === 0 ? 'md:col-span-1 lg:col-span-2' : 'col-span-1'}`}
              whileHover={{ y: -4 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Background Image */}
              <motion.img 
                src={category.image} 
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                loading="lazy"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10 text-vangoat-white z-10">
                <h3 className="font-display text-4xl md:text-5xl uppercase tracking-wider mb-2 drop-shadow-md">
                  {category.name}
                </h3>
                <span className="font-display text-lg tracking-widest uppercase group-hover:text-vangoat-accent transition-colors flex items-center gap-2 drop-shadow-md">
                  Shop Now <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CategoryGrid;
