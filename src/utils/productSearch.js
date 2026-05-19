import { products } from '../data/products';

export const searchProducts = (query) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.category,
      product.audience,
      product.badge,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(q) || q.split(/\s+/).every((word) => haystack.includes(word));
  });
};
