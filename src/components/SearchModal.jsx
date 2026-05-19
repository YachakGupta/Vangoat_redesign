import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { searchProducts } from '../utils/productSearch';
import { navigateToShop } from '../utils/navigation';
import { useEscapeKey } from '../hooks/useEscapeKey';

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const results = searchProducts(query);

  useEscapeKey(() => {
    if (isOpen) onClose();
  });

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSelect = () => {
    onClose();
    navigateToShop('ALL');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center p-4 pt-24 md:pt-32"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="relative w-full max-w-xl bg-vangoat-white shadow-2xl rounded-xl overflow-hidden"
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center gap-3 p-4 border-b border-vangoat-gray">
              <Search size={20} className="text-vangoat-mid shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tactical gear..."
                className="flex-1 font-body text-lg outline-none bg-transparent placeholder:text-vangoat-mid"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 hover:text-vangoat-accent transition-colors"
                aria-label="Close search"
              >
                <X size={22} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {query.trim() === '' ? (
                <p className="font-body text-vangoat-mid text-sm text-center py-10 px-4">
                  Search by product name, category, or type (e.g. hoodie, men, bundle).
                </p>
              ) : results.length === 0 ? (
                <p className="font-body text-vangoat-mid text-sm text-center py-10 px-4">
                  No products found for &ldquo;{query}&rdquo;
                </p>
              ) : (
                <ul className="flex flex-col">
                  {results.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={handleSelect}
                        className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-vangoat-gray transition-colors text-left"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          width={56}
                          height={56}
                          className="w-14 h-14 object-cover rounded-lg border border-vangoat-gray shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-lg uppercase leading-tight truncate">
                            {product.name}
                          </p>
                          <p className="font-body text-sm text-vangoat-mid">{product.category}</p>
                        </div>
                        <span className="font-body font-bold shrink-0">${product.price}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
