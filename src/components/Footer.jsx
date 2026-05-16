import { useState } from 'react';
import { Camera, Music, Send, ChevronDown } from 'lucide-react';

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    if (openSection === section) {
      setOpenSection(null);
    } else {
      setOpenSection(section);
    }
  };

  return (
    <footer className="bg-vangoat-black text-vangoat-white pt-16 pb-8 border-t border-vangoat-mid/20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        {/* Desktop Layout */}
        <div className="hidden md:grid grid-cols-4 gap-8 mb-16">
          
          <div className="col-span-1">
            <h3 className="font-display text-4xl tracking-widest mb-4">VANGOAT</h3>
            <p className="font-body text-vangoat-mid text-sm mb-6 max-w-[200px]">
              The Pinnacle of Fashion, Luxury & Protection. Engineered for the urban battlefield.
            </p>
            <div className="flex gap-4 text-vangoat-mid">
              <a href="#" className="hover:text-vangoat-accent transition-colors"><Camera size={20} /></a>
              <a href="#" className="hover:text-vangoat-accent transition-colors"><Music size={20} /></a>
              <a href="#" className="hover:text-vangoat-accent transition-colors"><Send size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display text-xl tracking-wider mb-6 text-vangoat-gray">Shop</h4>
            <ul className="flex flex-col gap-3 font-body text-vangoat-mid">
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Men</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Women</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Bundles</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Lookbook</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl tracking-wider mb-6 text-vangoat-gray">Info</h4>
            <ul className="flex flex-col gap-3 font-body text-vangoat-mid">
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Fabric Technology</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Collaborate</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">FAQs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl tracking-wider mb-6 text-vangoat-gray">Support</h4>
            <ul className="flex flex-col gap-3 font-body text-vangoat-mid">
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-vangoat-accent transition-colors">Track Order</a></li>
            </ul>
          </div>

        </div>

        {/* Mobile Accordion Layout */}
        <div className="md:hidden flex flex-col mb-12 border-t border-vangoat-mid/20">
          
          <div className="py-8 text-center border-b border-vangoat-mid/20">
            <h3 className="font-display text-4xl tracking-widest mb-4">VANGOAT</h3>
            <p className="font-body text-vangoat-mid text-sm mb-6 max-w-[240px] mx-auto">
              The Pinnacle of Fashion, Luxury & Protection.
            </p>
            <div className="flex justify-center gap-6 text-vangoat-mid">
              <a href="#" className="hover:text-vangoat-accent transition-colors"><Camera size={24} /></a>
              <a href="#" className="hover:text-vangoat-accent transition-colors"><Music size={24} /></a>
              <a href="#" className="hover:text-vangoat-accent transition-colors"><Send size={24} /></a>
            </div>
          </div>

          <div className="border-b border-vangoat-mid/20">
            <button 
              className="w-full flex justify-between items-center py-5 px-2 font-display text-xl tracking-wider"
              onClick={() => toggleSection('shop')}
            >
              Shop <ChevronDown size={20} className={`transition-transform ${openSection === 'shop' ? 'rotate-180' : ''}`} />
            </button>
            {openSection === 'shop' && (
              <ul className="flex flex-col gap-4 font-body text-vangoat-mid px-2 pb-6">
                <li><a href="#">All Products</a></li>
                <li><a href="#">Men</a></li>
                <li><a href="#">Women</a></li>
                <li><a href="#">Bundles</a></li>
              </ul>
            )}
          </div>

          <div className="border-b border-vangoat-mid/20">
            <button 
              className="w-full flex justify-between items-center py-5 px-2 font-display text-xl tracking-wider"
              onClick={() => toggleSection('info')}
            >
              Info <ChevronDown size={20} className={`transition-transform ${openSection === 'info' ? 'rotate-180' : ''}`} />
            </button>
            {openSection === 'info' && (
              <ul className="flex flex-col gap-4 font-body text-vangoat-mid px-2 pb-6">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Fabric Technology</a></li>
                <li><a href="#">Collaborate</a></li>
                <li><a href="#">FAQs</a></li>
              </ul>
            )}
          </div>

          <div className="border-b border-vangoat-mid/20">
            <button 
              className="w-full flex justify-between items-center py-5 px-2 font-display text-xl tracking-wider"
              onClick={() => toggleSection('support')}
            >
              Support <ChevronDown size={20} className={`transition-transform ${openSection === 'support' ? 'rotate-180' : ''}`} />
            </button>
            {openSection === 'support' && (
              <ul className="flex flex-col gap-4 font-body text-vangoat-mid px-2 pb-6">
                <li><a href="#">Shipping Policy</a></li>
                <li><a href="#">Returns & Exchanges</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Track Order</a></li>
              </ul>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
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
