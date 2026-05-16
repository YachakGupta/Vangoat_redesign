import { motion } from 'framer-motion';
import { Camera, Music, Send } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-vangoat-white to-vangoat-gray text-center relative overflow-hidden">
      
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-vangoat-white rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-5xl md:text-7xl uppercase text-vangoat-black mb-4">
            Join The Vangoat Squad
          </h2>
          <p className="font-body text-vangoat-mid text-lg md:text-xl mb-10 max-w-xl mx-auto">
            Get early access to new drops, exclusive discounts, and tactical style updates.
          </p>
          
          <form className="flex flex-col md:flex-row gap-4 justify-center max-w-2xl mx-auto mb-6" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-vangoat-white border border-vangoat-mid/30 px-6 py-4 font-body text-lg focus:outline-none focus:border-vangoat-black transition-colors rounded-none"
              required
            />
            <button 
              type="submit"
              className="bg-vangoat-black text-vangoat-white font-display text-xl tracking-wider px-10 py-4 uppercase hover:bg-vangoat-accent hover:text-vangoat-black transition-colors duration-300 whitespace-nowrap"
            >
              Join Now
            </button>
          </form>

          <p className="font-body text-vangoat-mid text-sm mb-12">
            No spam. Unsubscribe anytime.
          </p>

          <div className="flex justify-center gap-6">
            <a href="#" className="text-vangoat-black hover:text-vangoat-accent transition-colors" aria-label="Instagram">
              <Camera size={28} />
            </a>
            <a href="#" className="text-vangoat-black hover:text-vangoat-accent transition-colors" aria-label="TikTok">
              <Music size={28} />
            </a>
            <a href="#" className="text-vangoat-black hover:text-vangoat-accent transition-colors" aria-label="Twitter">
              <Send size={28} />
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
