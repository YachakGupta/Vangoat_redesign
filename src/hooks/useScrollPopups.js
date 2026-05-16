import { useState, useEffect, useRef } from 'react';

export const useScrollPopups = () => {
  const [active, setActive] = useState({ cookie: false, discount: false, welcome: false });
  // Use refs to avoid closure stale state in scroll listener
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    // 3. Welcome Toast (fires 3 seconds after page load)
    const welcomeTimer = setTimeout(() => {
      if (!sessionStorage.getItem('vg_welcome_shown')) {
        // Don't show if discount is already active
        if (!activeRef.current.discount) {
          setActive(prev => ({ ...prev, welcome: true }));
        }
        sessionStorage.setItem('vg_welcome_shown', 'true');
      }
    }, 3000);

    const handleScroll = () => {
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPct = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;

      const hasCookie = sessionStorage.getItem('vg_cookie_shown');
      const hasDiscount = sessionStorage.getItem('vg_discount_shown');

      if (scrollPct >= 40 && !hasDiscount) {
        // Trigger discount popup
        sessionStorage.setItem('vg_discount_shown', 'true');
        
        setActive(prev => {
          // If cookie is active, close it and delay discount
          if (prev.cookie) {
            setTimeout(() => {
              setActive(current => ({ ...current, discount: true }));
            }, 400);
            return { ...prev, cookie: false, welcome: false };
          }
          return { cookie: false, welcome: false, discount: true };
        });
      } else if (scrollPct >= 20 && !hasCookie) {
        // Trigger cookie popup
        sessionStorage.setItem('vg_cookie_shown', 'true');
        setActive(prev => {
          // Don't show if discount is active
          if (prev.discount) return prev;
          return { ...prev, cookie: true };
        });
      }

      // Cleanup listener if both scroll popups have fired
      if (sessionStorage.getItem('vg_cookie_shown') && sessionStorage.getItem('vg_discount_shown')) {
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      clearTimeout(welcomeTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const closeCookie = () => setActive(prev => ({ ...prev, cookie: false }));
  const closeDiscount = () => setActive(prev => ({ ...prev, discount: false }));
  const closeWelcome = () => setActive(prev => ({ ...prev, welcome: false }));

  return { active, closeCookie, closeDiscount, closeWelcome };
};
