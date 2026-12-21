import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { PRODUCTS } from '../data/shop';
import type { Product } from '../data/shop';

const STORAGE_KEY = 'k-circus:cart';

interface CartLine {
  id: string;
  qty: number;
}

export interface CartItem extends Product {
  qty: number;
  lineTotal: number;
}

export interface CartToast {
  id: number;
  message: string;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  toast: CartToast | null;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readLines(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = new Set(PRODUCTS.map((p) => p.id));
    const lines: CartLine[] = [];
    for (const entry of parsed) {
      if (entry && typeof entry === 'object') {
        const id = String((entry as { id?: unknown }).id ?? '');
        const qty = Number((entry as { qty?: unknown }).qty ?? 0);
        if (valid.has(id) && Number.isFinite(qty) && qty > 0) {
          lines.push({ id, qty: Math.min(99, Math.floor(qty)) });
        }
      }
    }
    return lines;
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(readLines);
  const [toast, setToast] = useState<CartToast | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage may be unavailable — cart still works in memory */
    }
  }, [lines]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast(null);
  }, []);

  const add = useCallback(
    (id: string, qty = 1) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;
      setLines((prev) => {
        const existing = prev.find((l) => l.id === id);
        if (existing) {
          return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
        }
        return [...prev, { id, qty: Math.min(99, Math.max(1, qty)) }];
      });
      showToast(`«${product.title}» — в корзине`);
    },
    [showToast],
  );

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, Math.floor(qty)) } : l)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const items: CartItem[] = [];
    for (const line of lines) {
      const product = PRODUCTS.find((p) => p.id === line.id);
      if (product) items.push({ ...product, qty: line.qty, lineTotal: product.price * line.qty });
    }
    return {
      items,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      total: items.reduce((sum, item) => sum + item.lineTotal, 0),
      add,
      setQty,
      remove,
      clear,
      toast,
      dismissToast,
    };
  }, [lines, add, setQty, remove, clear, toast, dismissToast]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
