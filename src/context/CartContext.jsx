import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createCartItem, subtotal, sameItem } from '../utils/cartItemModel';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

const KEY = 'look360_cart';
// Se guarda en localStorage porque Stripe Checkout recarga la página. Solo productos del catálogo.
const leer = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? []; } catch { return []; } };

export function CartProvider({ children }) {
  const [items, setItems] = useState(leer);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* sin almacenamiento */ } }, [items]);

  const value = useMemo(() => ({
    items,
    itemCount: items.reduce((s, i) => s + i.quantity, 0),
    total: items.reduce((s, i) => s + subtotal(i), 0),
    addItem: (product, size) => setItems((prev) => {
      const nuevo = createCartItem(product, size);
      return prev.some((i) => sameItem(i, nuevo))
        ? prev.map((i) => (sameItem(i, nuevo) ? { ...i, quantity: i.quantity + 1 } : i))
        : [...prev, nuevo];
    }),
    removeItem: (item) => setItems((prev) => prev.filter((i) => !sameItem(i, item))),
    updateQuantity: (item, q) => setItems((prev) => (q <= 0
      ? prev.filter((i) => !sameItem(i, item))
      : prev.map((i) => (sameItem(i, item) ? { ...i, quantity: q } : i)))),
    clear: () => setItems([]),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
