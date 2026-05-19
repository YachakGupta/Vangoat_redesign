import { useState, useEffect } from 'react';

const WISHLIST_STORAGE_KEY = 'vangoat-wishlist';

const loadWishlist = () => {
  try {
    const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const useWishlist = () => {
  const [wishlistItems, setWishlistItems] = useState(loadWishlist);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const openWishlistPanel = () => setIsWishlistOpen(true);

  const closeWishlistPanel = () => setIsWishlistOpen(false);

  const toggleWishlistPanel = () => setIsWishlistOpen((open) => !open);

  const toggleWishlist = (productId) => {
    setWishlistItems((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      setIsWishlistOpen(true);
      return [...prev, productId];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems((prev) => prev.filter((id) => id !== productId));
  };

  const isInWishlist = (productId) => wishlistItems.includes(productId);

  const wishlistCount = wishlistItems.length;

  return {
    wishlistItems,
    toggleWishlist,
    removeFromWishlist,
    isInWishlist,
    isWishlistOpen,
    openWishlistPanel,
    closeWishlistPanel,
    toggleWishlistPanel,
    wishlistCount,
  };
};
