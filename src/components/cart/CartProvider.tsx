"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { CART_STORAGE_KEY, cartItemKey, type CartItem } from "@/lib/cart";

interface CartContextValue {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, variantId: string | null, quantity: number) => void;
  removeItem: (productId: string, variantId: string | null) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating client-only state from localStorage post-mount, unavoidable
        setItems(JSON.parse(raw));
      } catch {
        setItems([]);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  function addItem(newItem: CartItem) {
    setItems((current) => {
      const key = cartItemKey(newItem.productId, newItem.variantId);
      const existing = current.find((i) => cartItemKey(i.productId, i.variantId) === key);
      if (existing) {
        return current.map((i) =>
          cartItemKey(i.productId, i.variantId) === key
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...current, newItem];
    });
  }

  function updateQuantity(productId: string, variantId: string | null, quantity: number) {
    setItems((current) =>
      current.map((i) =>
        cartItemKey(i.productId, i.variantId) === cartItemKey(productId, variantId)
          ? { ...i, quantity }
          : i
      )
    );
  }

  function removeItem(productId: string, variantId: string | null) {
    setItems((current) =>
      current.filter((i) => cartItemKey(i.productId, i.variantId) !== cartItemKey(productId, variantId))
    );
  }

  function clear() {
    setItems([]);
  }

  return (
    <CartContext.Provider value={{ items, addItem, updateQuantity, removeItem, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
