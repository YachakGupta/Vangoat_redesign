import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Music, Send, Mail, MessageCircle, CheckCircle } from 'lucide-react';

const Newsletter = () => {
  const [contactMethod, setContactMethod] = useState('email');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (contactMethod === 'email') {
      if (!email.trim() || !email.includes('@')) {
        setError('Please enter a valid email address.');
        return;
      }
    } else {
      const digits = whatsapp.replace(/\D/g, '');
      if (digits.length < 10) {
        setError('Please enter a valid WhatsApp number (at least 10 digits).');
        return;
      }
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setEmail('');
    setWhatsapp('');
    setError('');
  };

  return (
    <section className="py-24 bg-gradient-to-b from-vangoat-white to-vangoat-gray text-center relative overflow-hidden">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-vangoat-white rounded-full blur-3xl opacity-50 pointer-events-none" />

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
            Get early access to new drops, exclusive discounts, and tactical style updates — via email or WhatsApp.
          </p>
          
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-xl mx-auto mb-6 p-6 bg-vangoat-black text-vangoat-white rounded-xl"
              >
                <CheckCircle className="mx-auto mb-3 text-vangoat-accent" size={32} />
                <p className="font-display text-2xl uppercase tracking-wider mb-2">You&apos;re in the squad</p>
                <p className="font-body text-vangoat-mid text-sm mb-4">
                  {contactMethod === 'email'
                    ? `We'll send updates to ${email}.`
                    : `We'll reach you on WhatsApp at ${whatsapp}.`}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="font-body text-sm text-vangoat-accent hover:underline uppercase tracking-wider"
                >
                  Join with a different contact
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="flex justify-center gap-2 mb-6 max-w-md mx-auto"
                  role="tablist"
                  aria-label="Contact method"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contactMethod === 'email'}
                    onClick={() => {
                      setContactMethod('email');
                      setError('');
                    }}
                    className={`flex items-center gap-2 px-5 py-3 font-body text-sm uppercase tracking-wider border transition-colors ${
                      contactMethod === 'email'
                        ? 'bg-vangoat-black text-vangoat-white border-vangoat-black'
                        : 'bg-vangoat-white text-vangoat-mid border-vangoat-mid/30 hover:border-vangoat-black'
                    }`}
                  >
                    <Mail size={16} />
                    Email
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contactMethod === 'whatsapp'}
                    onClick={() => {
                      setContactMethod('whatsapp');
                      setError('');
                    }}
                    className={`flex items-center gap-2 px-5 py-3 font-body text-sm uppercase tracking-wider border transition-colors ${
                      contactMethod === 'whatsapp'
                        ? 'bg-vangoat-black text-vangoat-white border-vangoat-black'
                        : 'bg-vangoat-white text-vangoat-mid border-vangoat-mid/30 hover:border-vangoat-black'
                    }`}
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </button>
                </motion.div>

                <form
                  className="flex flex-col md:flex-row gap-4 justify-center max-w-2xl mx-auto mb-4"
                  onSubmit={handleSubmit}
                >
                  {contactMethod === 'email' ? (
                    <input
                      type="email"
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 bg-vangoat-white border border-vangoat-mid/30 px-6 py-4 font-body text-lg focus:outline-none focus:border-vangoat-black transition-colors rounded-none"
                      required
                    />
                  ) : (
                    <input
                      type="tel"
                      placeholder="WhatsApp number (e.g. +1 555 123 4567)"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="flex-1 bg-vangoat-white border border-vangoat-mid/30 px-6 py-4 font-body text-lg focus:outline-none focus:border-vangoat-black transition-colors rounded-none"
                      required
                    />
                  )}
                  <button
                    type="submit"
                    className="bg-vangoat-black text-vangoat-white font-display text-xl tracking-wider px-10 py-4 uppercase hover:bg-vangoat-accent hover:text-vangoat-black transition-colors duration-300 whitespace-nowrap"
                  >
                    Join Now
                  </button>
                </form>

                {error && (
                  <p className="text-red-600 font-body text-sm mb-4">{error}</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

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
