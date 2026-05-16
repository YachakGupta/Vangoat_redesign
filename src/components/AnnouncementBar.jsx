import React, { useState, useEffect, useRef } from 'react';
import { Truck, ShieldCheck, RefreshCw, Zap, Star, Flame, Globe, Percent } from 'lucide-react';

const AnnouncementBar = () => {
  const [tickerActive, setTickerActive] = useState(false);
  const progressRef = useRef(null);
  const startTimeRef = useRef(null);
  const requestRef = useRef(null);

  useEffect(() => {
    const duration = 10000;

    const animate = (time) => {
      if (!startTimeRef.current) startTimeRef.current = time;
      const elapsed = time - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      if (progressRef.current) {
        progressRef.current.style.width = `${progress * 100}%`;
      }

      if (elapsed < duration) {
        requestRef.current = requestAnimationFrame(animate);
      } else {
        setTickerActive(true);
      }
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  const tickerItems = [
    { icon: <Zap size={13} color="#C8FF00" />, text: <>NEW DROP INCOMING</> },
    { icon: <Star size={13} color="#C8FF00" />, text: <>TACTICAL COLLECTION <span style={{ color: '#C8FF00' }}>2025</span></> },
    { icon: <Truck size={13} color="#C8FF00" />, text: <>FREE SHIPPING OVER <span style={{ color: '#C8FF00' }}>$150</span></> },
    { icon: <Flame size={13} color="#C8FF00" />, text: <>ONLY <span style={{ color: '#C8FF00' }}>47 UNITS</span> LEFT</> },
    { icon: <Globe size={13} color="#C8FF00" />, text: <>SHIPS WORLDWIDE</> },
    { icon: <ShieldCheck size={13} color="#C8FF00" />, text: <>SILVER-ION FABRIC TECH</> },
    { icon: <Percent size={13} color="#C8FF00" />, text: <>USE CODE <span style={{ color: '#C8FF00' }}>GOAT20</span> FOR 20% OFF</> }
  ];

  const TickerContent = () => (
    <>
      {tickerItems.map((item, index) => (
        <div key={index} className="inline-flex items-center gap-[0.4rem] px-[2rem] whitespace-nowrap font-display text-[13px] tracking-[0.12em] text-white/80 uppercase">
          {item.icon}
          <span>{item.text}</span>
        </div>
      ))}
    </>
  );

  return (
    <>
      <style>
        {`
          @keyframes ticker {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-ticker {
            animation: ticker 22s linear infinite;
          }
          .animate-ticker:hover {
            animation-play-state: paused;
          }
          .bar-transition {
            transition: transform 0.55s cubic-bezier(0.77,0,0.18,1), opacity 0.45s ease;
          }
        `}
      </style>
      <div className="bg-[#0a0a0a] h-[38px] overflow-hidden relative">
        {/* PHASE 1 — STATIC BAR */}
        <div 
          className={`absolute inset-0 flex items-center justify-center bar-transition ${
            tickerActive ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
          }`}
        >
          {/* Section 1 */}
          <div className="flex items-center gap-2">
            <Truck size={14} color="#C8FF00" />
            <span className="text-[12px] text-white/75 tracking-[0.04em] font-body">
              Free shipping on orders over <strong className="text-white font-medium">$150</strong>
            </span>
          </div>

          {/* Dot Separator */}
          <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20 mx-4"></div>

          {/* Section 2 */}
          <div className="hidden sm:flex items-center gap-2">
            <ShieldCheck size={14} color="#C8FF00" />
            <span className="text-[12px] text-white/75 tracking-[0.04em] font-body">
              Secure checkout
            </span>
          </div>

          {/* Dot Separator */}
          <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20 mx-4"></div>

          {/* Section 3 */}
          <div className="hidden sm:flex items-center gap-2">
            <RefreshCw size={14} color="#C8FF00" />
            <span className="text-[12px] text-white/75 tracking-[0.04em] font-body">
              30-day exchange
            </span>
          </div>
        </div>

        {/* PHASE 2 — TICKER BAR */}
        <div 
          className={`absolute inset-0 flex items-center bar-transition ${
            tickerActive ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
          }`}
        >
          <div className="w-max animate-ticker flex">
            <TickerContent />
            <TickerContent />
          </div>
        </div>

        {/* PROGRESS BAR */}
        <div 
          ref={progressRef}
          className={`absolute bottom-0 left-0 h-[2px] bg-[#C8FF00] transition-opacity duration-[400ms] ease-in-out ${
            tickerActive ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ width: '0%' }}
        ></div>
      </div>
    </>
  );
};

export default AnnouncementBar;
