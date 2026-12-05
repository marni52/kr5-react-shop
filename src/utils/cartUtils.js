// Функции для корзины. Корзина — массив { id, title, price, image, quantity }.

export const PROMO_CODES = {
  STUDENT10: 10,
  REACT5: 5
};

export const MAX_QUANTITY = 10;

export function addToCart(cart, product) {
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    return changeQuantity(cart, product.id, existingItem.quantity + 1);
  }

  return [
    ...cart,
    {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    }
  ];
}

export function changeQuantity(cart, productId, quantity) {
  if (quantity < 1) {
    return removeFromCart(cart, productId);
  }

  const safeQuantity = Math.min(quantity, MAX_QUANTITY);

  return cart.map((item) =>
    item.id === productId ? { ...item, quantity: safeQuantity } : item
  );
}

export function removeFromCart(cart, productId) {
  return cart.filter((item) => item.id !== productId);
}

export function getCartCount(cart) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// Возвращает процент скидки или 0, если промокода нет.
export function getPromoDiscount(code) {
  const normalizedCode = code.trim().toUpperCase();
  return PROMO_CODES[normalizedCode] || 0;
}

export function getCartTotal(cart, discountPercent) {
  const subtotal = getCartSubtotal(cart);
  return Math.round(subtotal * (1 - discountPercent / 100));
}

export function formatPrice(value) {
  return `${value.toLocaleString('ru-RU')} руб.`;
}
