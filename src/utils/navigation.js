export const SHOP_TAB_HASH = {
  ALL: 'shop',
  MEN: 'shop-men',
  WOMEN: 'shop-women',
  BUNDLES: 'shop-bundles',
};

export const HASH_TO_SHOP_TAB = {
  shop: 'ALL',
  'shop-men': 'MEN',
  'shop-women': 'WOMEN',
  'shop-bundles': 'BUNDLES',
};

export const scrollToSection = (sectionId) => {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export const navigateToShop = (tab = 'ALL') => {
  const hash = SHOP_TAB_HASH[tab] || SHOP_TAB_HASH.ALL;
  window.history.replaceState(null, '', `#${hash}`);
  scrollToSection('shop');
  window.dispatchEvent(new CustomEvent('shop-filter', { detail: { tab } }));
};

export const navigateToLookbook = () => {
  window.history.replaceState(null, '', '#lookbook');
  scrollToSection('lookbook');
};
