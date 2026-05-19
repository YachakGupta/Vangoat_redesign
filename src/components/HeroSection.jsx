import { motion } from 'framer-motion';
import { navigateToShop, navigateToLookbook } from '../utils/navigation';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', damping: 15, stiffness: 100, delay: 0.5 } },
  };

  return (
    <section className="relative w-full min-h-[100svh] pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-vangoat-white flex items-center">
      {/* Background subtle texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0A0A0A 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Text Content */}
        <motion.div 
          className="flex flex-col items-center text-center lg:items-start lg:text-left order-2 lg:order-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
            <span className="h-px w-8 md:w-12 bg-vangoat-accent inline-block"></span>
            <span className="font-body text-vangoat-accent font-bold tracking-widest text-sm md:text-base uppercase bg-vangoat-black px-3 py-1 rounded-sm">
              New Drop 2025
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="font-display text-7xl md:text-8xl lg:text-[140px] leading-[0.85] text-vangoat-black mb-8 uppercase break-words hyphens-auto">
            Built For The<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-vangoat-black to-vangoat-mid">Urban Warrior</span><span className="text-3xl md:text-5xl lg:text-7xl align-top">™</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="font-body text-vangoat-mid text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            Tactical activewear engineered with silver-ion tech, reflective accents, and performance fabric — designed to go anywhere.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => navigateToShop('ALL')}
              className="bg-vangoat-black text-vangoat-white font-display text-xl tracking-wider px-10 py-5 rounded-none hover:bg-vangoat-accent hover:text-vangoat-black transition-colors duration-300 w-full sm:w-auto"
            >
              Shop The Collection
            </button>
            <button
              type="button"
              onClick={navigateToLookbook}
              className="border border-vangoat-black text-vangoat-black font-display text-xl tracking-wider px-10 py-5 rounded-none hover:bg-vangoat-black hover:text-vangoat-white transition-colors duration-300 w-full sm:w-auto"
            >
              Explore Lookbook
            </button>
          </motion.div>
        </motion.div>

        {/* Image Content */}
        <div className="relative flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative w-full max-w-[400px] md:max-w-[500px] lg:max-w-none aspect-[4/5] lg:aspect-[3/4]"
          >
            {/* Main Image */}
            <motion.div 
              className="w-full h-full rounded-2xl overflow-hidden shadow-2xl relative"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              <img 
                src="/tactical-hoodie.png" 
                alt="Vangoat Tactical Hoodie" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </motion.div>

            {/* Badges */}
            <motion.div variants={badgeVariants} initial="hidden" animate="visible" className="absolute -left-6 md:-left-12 top-1/4 bg-vangoat-white py-3 px-5 rounded-full shadow-xl border border-vangoat-gray flex items-center gap-2">
              <span className="text-lg">⭐</span>
              <span className="font-body font-semibold text-sm">4.9/5 Rating</span>
            </motion.div>

            <motion.div variants={badgeVariants} initial="hidden" animate="visible" className="absolute -right-4 md:-right-8 top-1/2 bg-vangoat-black text-vangoat-white py-3 px-5 rounded-full shadow-xl flex items-center gap-2 z-10">
              <span className="text-lg">🚀</span>
              <span className="font-body font-semibold text-sm">Ships Worldwide</span>
            </motion.div>

            <motion.div variants={badgeVariants} initial="hidden" animate="visible" className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-vangoat-accent text-vangoat-black py-3 px-6 rounded-full shadow-xl flex items-center gap-2 whitespace-nowrap z-10">
              <span className="text-lg">🔬</span>
              <span className="font-body font-semibold text-sm">Silver-Ion Fabric Tech</span>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
