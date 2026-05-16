import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Bell, CheckCircle, Flame, Eye, Truck } from 'lucide-react';

const NewDropSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  // Watcher State
  const [watchers, setWatchers] = useState(214);
  
  // Email Form State
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Countdown State
  const targetDateRef = useRef(new Date(Date.now() + 12 * 86400000 + 7 * 3600000 + 43 * 60000));
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    // Watcher Interval
    const watcherInterval = setInterval(() => {
      setWatchers(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const next = prev + change;
        return Math.min(Math.max(next, 190), 280);
      });
    }, 3500);

    // Countdown Interval
    const timerInterval = setInterval(() => {
      const now = new Date();
      const difference = targetDateRef.current - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          mins: Math.floor((difference / 1000 / 60) % 60),
          secs: Math.floor((difference / 1000) % 60)
        });
      } else {
        clearInterval(timerInterval);
      }
    }, 1000);

    return () => {
      clearInterval(watcherInterval);
      clearInterval(timerInterval);
    };
  }, []);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email.includes('@')) {
      setIsSubmitted(true);
    }
  };

  const tickerText = "NEW DROP INCOMING • TACTICAL COLLECTION 2025 • LIMITED INVENTORY • SHIPS WORLDWIDE • SILVER-ION FABRIC • VELCRO PATCH SYSTEM • HOODIE + JOGGERS + WINDBREAKER • ";
  const tickerArray = [tickerText, tickerText, tickerText, tickerText];

  // Helper for flip animation block
  const FlipBlock = ({ value, label }) => {
    const paddedValue = value.toString().padStart(2, '0');
    return (
      <div className="flex flex-col items-center">
        <div className="relative bg-[#161616] border border-white/[0.07] rounded-[10px] overflow-hidden min-w-[60px] sm:min-w-[72px]">
          {/* Horizontal Mid Line */}
          <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-black/60 z-10 pointer-events-none"></div>
          
          <motion.div
            key={paddedValue}
            initial={{ scaleY: 0.88, backgroundColor: '#1e1e1e' }}
            animate={{ scaleY: 1, backgroundColor: 'transparent' }}
            transition={{ duration: 0.15 }}
            className="font-display text-[clamp(2.5rem,7vw,4.5rem)] text-white px-4 py-2 text-center origin-bottom leading-none"
          >
            {paddedValue}
          </motion.div>
        </div>
        <span className="text-[10px] uppercase tracking-[0.14em] text-white/30 mt-[7px] font-body">{label}</span>
      </div>
    );
  };

  const Divider = () => (
    <motion.div 
      className="font-display text-[clamp(2.5rem,7vw,4.5rem)] text-white/30 pb-4"
      animate={{ opacity: [0.25, 0.06, 0.25] }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
    >
      :
    </motion.div>
  );

  return (
    <section className="relative w-full bg-[#0a0a0a] overflow-hidden" ref={containerRef}>
      {/* Scanline background */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 4px)'
        }}
      ></div>

      {/* 1. SCROLLING TICKER BAR */}
      <div className="w-full bg-[#C8FF00] overflow-hidden relative z-10">
        <motion.div
          className="flex whitespace-nowrap w-max py-1"
          animate={{ x: ["0%", "-50%"] }} 
          transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
        >
          {tickerArray.map((text, i) => (
            <span key={i} className="font-display text-[12px] sm:text-[13px] tracking-[0.12em] text-[#0a0a0a] pr-2">
              {text}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-[900px] w-full mx-auto px-6 py-16 md:py-24 relative z-10 flex flex-col items-center">
        
        {/* Entrance Animation Wrapper */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="w-full flex flex-col items-center"
        >
          {/* 2. LIVE PILL BADGE */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } }}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#C8FF00]/20 bg-[#C8FF00]/[0.08] mb-8"
          >
            <motion.div 
              className="w-2 h-2 rounded-full bg-[#C8FF00]"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            ></motion.div>
            <span className="text-[#C8FF00] text-[10px] uppercase tracking-[0.14em] font-body font-bold">
              Drop Alert — Live Countdown
            </span>
          </motion.div>

          {/* 3. MAIN HEADLINE */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } }}
            className="text-center mb-6 w-full"
          >
            <h2 className="font-display text-[clamp(3.5rem,8vw,6rem)] leading-[0.95] tracking-[0.02em] uppercase m-0 p-0 text-white break-words">
              The Next Level<br/>
              <span className="text-[#C8FF00]">Is Dropping.</span>
            </h2>
          </motion.div>

          {/* 4. SUPPORTING SUBTEXT */}
          <motion.p 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } }}
            className="font-body text-[14px] font-light text-white/45 leading-[1.7] max-w-[420px] text-center mb-12"
          >
            New tactical collection. Limited units. Once it's out, it's out. Lock in your spot before the countdown hits zero.
          </motion.p>

          {/* 5. COUNTDOWN TIMER */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } }}
            className="flex items-start justify-center gap-2 sm:gap-4 mb-12"
          >
            <FlipBlock value={timeLeft.days} label="Days" />
            <Divider />
            <FlipBlock value={timeLeft.hours} label="Hours" />
            <Divider />
            <FlipBlock value={timeLeft.mins} label="Mins" />
            <Divider />
            <FlipBlock value={timeLeft.secs} label="Secs" />
          </motion.div>

          {/* 6. URGENCY ROW */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } }}
            className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-12 w-full max-w-[600px]"
          >
            <div className="flex items-center gap-2">
              <Flame size={16} color="rgba(200,255,0,0.7)" />
              <span className="font-body text-[12px] text-white/45">
                <strong className="text-white/75 font-normal">Only 47 units</strong> available
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Eye size={16} color="rgba(200,255,0,0.7)" />
              <span className="font-body text-[12px] text-white/45">
                <strong className="text-white/75 font-normal">{watchers} people</strong> watching
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Truck size={16} color="rgba(200,255,0,0.7)" />
              <span className="font-body text-[12px] text-white/45">
                <strong className="text-white/75 font-normal">Ships worldwide</strong>
              </span>
            </div>
          </motion.div>

          {/* 7. EMAIL NOTIFY FORM */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } }}
            className="w-full max-w-[420px] sm:h-[44px] mb-12" // Fixed height for desktop to prevent shift
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleEmailSubmit}
                  className="flex flex-col sm:flex-row gap-3 w-full"
                >
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 bg-white/[0.06] border border-white/10 rounded-[10px] h-[44px] px-4 text-white font-body text-[13px] focus:outline-none focus:border-[#C8FF00]/40 transition-colors"
                  />
                  <button 
                    type="submit"
                    className="flex items-center justify-center gap-2 bg-[#C8FF00] text-[#0a0a0a] border-none rounded-[10px] h-[44px] px-5 font-body text-[12px] font-medium uppercase tracking-[0.08em] hover:opacity-85 active:scale-97 transition-all whitespace-nowrap"
                  >
                    <Bell size={16} />
                    Notify Me
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: [1, 1.05, 1] }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center justify-center gap-3 w-full h-[44px] bg-[#C8FF00]/10 border border-[#C8FF00]/20 rounded-[10px] px-4"
                >
                  <CheckCircle size={18} color="#C8FF00" />
                  <span className="font-body text-[13px] text-[#C8FF00]">
                    You're locked in. We'll hit you when the drop goes live.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* 8. PRODUCT TAGS ROW */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } }}
            className="flex flex-wrap justify-center gap-2 max-w-[600px]"
          >
            <span className="bg-[#C8FF00]/10 border border-[#C8FF00]/30 text-[#C8FF00] text-[10px] uppercase tracking-[0.1em] px-4 py-1.5 rounded-full font-body">
              2025 Collection
            </span>
            {["Tactical Hoodie", "Joggers", "Windbreaker", "Bundle Pack", "Limited Edition"].map(tag => (
              <span key={tag} className="border border-white/10 text-white/35 text-[10px] uppercase tracking-[0.1em] px-4 py-1.5 rounded-full font-body">
                {tag}
              </span>
            ))}
          </motion.div>

        </motion.div>

      </div>

      {/* 9. SOCIAL PROOF FOOTER BAR */}
      <div className="w-full border-t border-white/5 py-4 px-6 md:px-8 relative z-10 bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center">
            {["JK", "MR", "AK"].map((initials, i) => (
              <div 
                key={i} 
                className="w-8 h-8 rounded-full bg-[#2a2a2a] border-2 border-[#0a0a0a] flex items-center justify-center font-body text-[9px] text-white/50 z-10"
                style={{ marginLeft: i !== 0 ? '-6px' : '0' }}
              >
                {initials}
              </div>
            ))}
            <div className="w-8 h-8 rounded-full bg-[#2a2a2a] border-2 border-[#0a0a0a] flex items-center justify-center font-body text-[9px] text-white/50 z-10" style={{ marginLeft: '-6px' }}>
              +
            </div>
          </div>

          <div className="font-body text-[12px] text-white/35 text-center sm:text-right">
            <strong className="text-white/65 font-normal">{watchers} people</strong> are watching this drop right now
          </div>

        </div>
      </div>

    </section>
  );
};

export default NewDropSection;
