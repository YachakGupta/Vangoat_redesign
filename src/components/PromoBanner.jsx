import { motion } from 'framer-motion';
import { navigateToShop } from '../utils/navigation';

const PromoBanner = () => {
  return (
    <section className="py-20 md:py-32 bg-vangoat-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="relative rounded-3xl overflow-hidden border border-vangoat-accent/30 bg-vangoat-gray flex flex-col md:flex-row">
          
          {/* Subtle Accent Highlight */}
          <div className="absolute top-0 left-0 w-2 h-full bg-vangoat-accent z-10"></div>

          {/* Text Content */}
          <div className="flex-1 p-10 md:p-16 lg:p-24 flex flex-col justify-center order-2 md:order-1 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-5xl md:text-7xl uppercase text-vangoat-black mb-6">
                Tactical Pack
              </h2>
              <p className="font-body text-vangoat-mid text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
                Get the complete Hoodie + Joggers + Windbreaker set and save 25%. Built for absolute performance.
              </p>
              
              <div className="flex items-center gap-4 mb-10 font-body text-3xl">
                <span className="font-bold text-vangoat-black">$349</span>
                <span className="text-vangoat-mid line-through text-xl">$467</span>
                <span className="bg-vangoat-black text-vangoat-accent text-sm font-bold px-3 py-1 ml-2 tracking-widest uppercase">Save 25%</span>
              </div>
              
              <button
                type="button"
                onClick={() => navigateToShop('BUNDLES')}
                className="bg-vangoat-black text-vangoat-white font-display text-xl tracking-wider px-10 py-5 hover:bg-vangoat-accent hover:text-vangoat-black transition-colors duration-300 w-full sm:w-auto uppercase"
              >
                Shop The Bundle →
              </button>
            </motion.div>
          </div>

          {/* Image Content */}
          <div className="flex-1 relative min-h-[400px] md:min-h-[auto] order-1 md:order-2 overflow-hidden">
            <motion.img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000&q=80" 
              alt="Vangoat Tactical Bundle" 
              className="absolute inset-0 w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.7 }}
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
