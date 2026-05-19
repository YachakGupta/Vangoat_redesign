import { useState } from 'react';
import { Camera, Music, Send, ChevronDown } from 'lucide-react';
import { navigateToShop, navigateToLookbook, scrollToSection } from '../utils/navigation';

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    if (openSection === section) {
      setOpenSection(null);
    } else {
      setOpenSection(section);
    }
  };

  const shopLinkClass = 'hover:text-vangoat-accent transition-colors text-left';

  const ShopLink = ({ tab, children }) => (
    <button type="button" onClick={() => navigateToShop(tab)} className={shopLinkClass}>
      {children}
    </button>
  );

  return (
    <footer className="bg-vangoat-black text-vangoat-white pt-16 pb-8 border-t border-vangoat-mid/20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        <div className="hidden md:grid grid-cols-4 gap-8 mb-16">
          
          <div className="col-span-1">
            <h3 className="font-display text-4xl tracking-widest mb-4">VANGOAT</h3>
            <p className="font-body text-vangoat-mid text-sm mb-6 max-w-[200px]">
              The Pinnacle of Fashion, Luxury & Protection. Engineered for the urban battlefield.
            </p>
            <div className="flex gap-4 text-vangoat-mid">
              <a href="#" className="hover:text-vangoat-accent transition-colors" aria-label="Instagram"><Camera size={20} /></a>
              <a href="#" className="hover:text-vangoat-accent transition-colors" aria-label="TikTok"><Music size={20} /></a>
              <a href="#" className="hover:text-vangoat-accent transition-colors" aria-label="Telegram"><Send size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display text-xl tracking-wider mb-6 text-vangoat-gray">Shop</h4>
            <ul className="flex flex-col gap-3 font-body text-vangoat-mid">
              <li><ShopLink tab="ALL">All Products</ShopLink></li>
              <li><ShopLink tab="MEN">Men</ShopLink></li>
              <li><ShopLink tab="WOMEN">Women</ShopLink></li>
              <li><ShopLink tab="BUNDLES">Bundles</ShopLink></li>
              <li>
                <button type="button" onClick={navigateToLookbook} className={shopLinkClass}>
                  Lookbook
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl tracking-wider mb-6 text-vangoat-gray">Info</h4>
            <ul className="flex flex-col gap-3 font-body text-vangoat-mid">
              <li>
                <button type="button" onClick={() => scrollToSection('lookbook')} className={shopLinkClass}>
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('fabric')} className={shopLinkClass}>
                  Fabric Technology
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('collections')} className={shopLinkClass}>
                  Collaborate
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('shop')} className={shopLinkClass}>
                  FAQs
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl tracking-wider mb-6 text-vangoat-gray">Support</h4>
            <ul className="flex flex-col gap-3 font-body text-vangoat-mid">
              <li><a href="mailto:support@vangoat.com" className="hover:text-vangoat-accent transition-colors">Contact Us</a></li>
              <li><span className="text-vangoat-mid/70">Shipping Policy</span></li>
              <li><span className="text-vangoat-mid/70">Returns & Exchanges</span></li>
              <li><span className="text-vangoat-mid/70">Track Order</span></li>
            </ul>
          </div>

        </div>

        <div className="md:hidden flex flex-col mb-12 border-t border-vangoat-mid/20">
          
          <div className="py-8 text-center border-b border-vangoat-mid/20">
            <h3 className="font-display text-4xl tracking-widest mb-4">VANGOAT</h3>
            <p className="font-body text-vangoat-mid text-sm mb-6 max-w-[240px] mx-auto">
              The Pinnacle of Fashion, Luxury & Protection.
            </p>
            <div className="flex justify-center gap-6 text-vangoat-mid">
              <a href="#" className="hover:text-vangoat-accent transition-colors" aria-label="Instagram"><Camera size={24} /></a>
              <a href="#" className="hover:text-vangoat-accent transition-colors" aria-label="TikTok"><Music size={24} /></a>
              <a href="#" className="hover:text-vangoat-accent transition-colors" aria-label="Telegram"><Send size={24} /></a>
            </div>
          </div>

          <div className="border-b border-vangoat-mid/20">
            <button 
              type="button"
              className="w-full flex justify-between items-center py-5 px-2 font-display text-xl tracking-wider"
              onClick={() => toggleSection('shop')}
            >
              Shop <ChevronDown size={20} className={`transition-transform ${openSection === 'shop' ? 'rotate-180' : ''}`} />
            </button>
            {openSection === 'shop' && (
              <ul className="flex flex-col gap-4 font-body text-vangoat-mid px-2 pb-6">
                <li><ShopLink tab="ALL">All Products</ShopLink></li>
                <li><ShopLink tab="MEN">Men</ShopLink></li>
                <li><ShopLink tab="WOMEN">Women</ShopLink></li>
                <li><ShopLink tab="BUNDLES">Bundles</ShopLink></li>
                <li>
                  <button type="button" onClick={navigateToLookbook} className={shopLinkClass}>
                    Lookbook
                  </button>
                </li>
              </ul>
            )}
          </div>

          <div className="border-b border-vangoat-mid/20">
            <button 
              type="button"
              className="w-full flex justify-between items-center py-5 px-2 font-display text-xl tracking-wider"
              onClick={() => toggleSection('info')}
            >
              Info <ChevronDown size={20} className={`transition-transform ${openSection === 'info' ? 'rotate-180' : ''}`} />
            </button>
            {openSection === 'info' && (
              <ul className="flex flex-col gap-4 font-body text-vangoat-mid px-2 pb-6">
                <li>
                  <button type="button" onClick={() => scrollToSection('lookbook')} className={shopLinkClass}>
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('fabric')} className={shopLinkClass}>
                    Fabric Technology
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('collections')} className={shopLinkClass}>
                    Collaborate
                  </button>
                </li>
              </ul>
            )}
          </div>

          <div className="border-b border-vangoat-mid/20">
            <button 
              type="button"
              className="w-full flex justify-between items-center py-5 px-2 font-display text-xl tracking-wider"
              onClick={() => toggleSection('support')}
            >
              Support <ChevronDown size={20} className={`transition-transform ${openSection === 'support' ? 'rotate-180' : ''}`} />
            </button>
            {openSection === 'support' && (
              <ul className="flex flex-col gap-4 font-body text-vangoat-mid px-2 pb-6">
                <li><a href="mailto:support@vangoat.com" className="hover:text-vangoat-accent transition-colors">Contact Us</a></li>
              </ul>
            )}
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-vangoat-mid/20 font-body text-vangoat-mid text-xs">
          <p>© 2025 VANGOAT™. All rights reserved.</p>
          <div className="flex gap-4">
             <span className="px-2 py-1 bg-vangoat-mid/10 rounded">Visa</span>
             <span className="px-2 py-1 bg-vangoat-mid/10 rounded">Mastercard</span>
             <span className="px-2 py-1 bg-vangoat-mid/10 rounded">Amex</span>
             <span className="px-2 py-1 bg-vangoat-mid/10 rounded">PayPal</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
