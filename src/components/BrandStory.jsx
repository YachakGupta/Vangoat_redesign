import { motion } from 'framer-motion';
import { navigateToShop } from '../utils/navigation';

const BrandStory = () => {
  return (
    <section id="lookbook" className="py-20 md:py-32 bg-vangoat-white overflow-hidden scroll-mt-28">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
          
          {/* Image Content */}
          <motion.div 
            className="flex-1 w-full relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&q=80" 
                alt="Vangoat Urban Warrior" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 border-4 border-vangoat-white/20 m-6 rounded-xl pointer-events-none z-10"></div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            className="flex-1 flex flex-col items-center text-center lg:items-start lg:text-left"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-display text-6xl md:text-8xl uppercase text-vangoat-black mb-8 leading-[0.9]">
              Wear The <br className="hidden md:block"/>
              <span className="text-vangoat-accent bg-vangoat-black px-4 lg:ml-2">Mission</span>
            </h2>
            
            <div className="font-body text-vangoat-mid text-lg md:text-xl space-y-6 max-w-xl leading-relaxed">
              <p>
                VANGOAT was born for those who move through the world with purpose. Our tactical collection isn't just clothing — it's engineered armor for the urban battlefield.
              </p>
              <p>
                Each piece is custom-made in limited quantities, combining advanced fabric science with bold, forward-thinking design. We don't compromise on performance, and neither should you.
              </p>
            </div>
            
            <button
              type="button"
              onClick={() => navigateToShop('ALL')}
              className="mt-10 font-display text-xl tracking-widest uppercase text-vangoat-black border-b-2 border-vangoat-black pb-1 hover:text-vangoat-accent hover:border-vangoat-accent transition-colors duration-300"
            >
              Shop The Collection →
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BrandStory;
