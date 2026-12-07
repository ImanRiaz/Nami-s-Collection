import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "nami_cart";

const readStoredCart = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);

  const persist = (nextItems) => {
    setItems(nextItems);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
  };

  const addToCart = (product, quantity = 1) => {
    const existing = items.find((item) => item.id === product.id);
    if (existing) {
      persist(items.map((item) => item.id === product.id
        ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
        : item));
    } else {
      persist([...items, { ...product, quantity: Math.min(10, quantity) }]);
    }
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      persist(items.filter((item) => item.id !== productId));
      return;
    }
    persist(items.map((item) => item.id === productId
      ? { ...item, quantity: Math.min(10, quantity) }
      : item));
  };

  const removeFromCart = (productId) => persist(items.filter((item) => item.id !== productId));
  const clearCart = () => persist([]);
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({
    items, addToCart, updateQuantity, removeFromCart, clearCart, itemCount, subtotal
  }), [items, itemCount, subtotal]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
