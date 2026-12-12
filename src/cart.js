import products from './products.json';

const storageKey = 'luminous-bakery-cart';
const productsByName = new Map(products.map(product => [product.name, product]));
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function readCart() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? '[]');
    if (!Array.isArray(saved)) return [];

    return saved.flatMap(item => {
      const product = productsByName.get(item?.name);
      const quantity = item?.quantity;
      return product && Number.isSafeInteger(quantity) && quantity > 0
        ? [{ ...product, quantity }]
        : [];
    });
  } catch {
    return [];
  }
}

export function saveCart(items) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(items.map(({ name, quantity }) => ({ name, quantity }))));
  } catch {
    // The cart still works in memory when browser storage is unavailable.
  }
}

export function lineTotal(item) {
  return Math.round(Number(item.price) * 100) * item.quantity;
}

export function cartTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + lineTotal(item), 0);
  const deliveryFee = items.length ? 600 : 0;
  return { subtotal, deliveryFee, total: subtotal + deliveryFee };
}

export function formatPrice(cents) {
  return currency.format(cents / 100);
}
