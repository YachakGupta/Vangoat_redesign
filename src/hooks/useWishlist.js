import { useState } from 'react';

export const useWishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const toggleWishlist = (productId) => {
    setWishlistItems((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const isInWishlist = (productId) => wishlistItems.includes(productId);

  return { wishlistItems, toggleWishlist, isInWishlist };
};
