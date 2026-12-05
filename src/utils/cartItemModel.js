// Equivale a cart_item_model.dart
export const createCartItem = (product, size, quantity = 1) => ({ product, size, quantity });
export const subtotal = (item) => item.product.price * item.quantity;
export const sameItem = (a, b) => a.product.id === b.product.id && a.size === b.size;
