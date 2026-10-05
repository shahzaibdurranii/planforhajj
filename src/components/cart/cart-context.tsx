"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "@/data/products";

const STORAGE_KEY = "niyyah-cart-v1";

export interface CartLine {
  product: Product;
  qty: number;
  price: number;
}

interface StoredLine {
  id: string;
  qty: number;
  price?: number;
}

const EMPTY: StoredLine[] = [];

let stored: StoredLine[] = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function readStored(): StoredLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is StoredLine =>
          !!item &&
          typeof item === "object" &&
          typeof (item as StoredLine).id === "string" &&
          typeof (item as StoredLine).qty === "number",
      )
      .filter((item) => !!getProduct(item.id) && item.qty > 0);
  } catch {
    return [];
  }
}

function snapshot(): StoredLine[] {
  if (!hydrated && typeof window !== "undefined") {
    hydrated = true;
    stored = readStored();
  }
  return stored;
}

function serverSnapshot(): StoredLine[] {
  return EMPTY;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function commit(next: StoredLine[]) {
  stored = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable — cart still works in-memory */
  }
  emit();
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (productId: string, qty?: number, price?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const entries = useSyncExternalStore(subscribe, snapshot, serverSnapshot);

  const add = useCallback((productId: string, qty = 1, price?: number) => {
    if (!getProduct(productId)) return;
    const current = snapshot();
    const existing = current.find((line) => line.id === productId);
    const next = existing
      ? current.map((line) =>
          line.id === productId ? { ...line, qty: Math.min(99, line.qty + qty) } : line,
        )
      : [
          ...current,
          {
            id: productId,
            qty: Math.min(99, qty),
            ...(price !== undefined && price > 0 ? { price } : {}),
          },
        ];
    commit(next);
    setOpen(true);
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    const current = snapshot();
    const next =
      qty <= 0
        ? current.filter((line) => line.id !== productId)
        : current.map((line) =>
            line.id === productId ? { ...line, qty: Math.min(99, qty) } : line,
          );
    commit(next);
  }, []);

  const remove = useCallback((productId: string) => {
    commit(snapshot().filter((line) => line.id !== productId));
  }, []);

  const clear = useCallback(() => commit(EMPTY), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = entries
      .map((entry) => {
        const product = getProduct(entry.id);
        if (!product) return null;
        const price =
          typeof entry.price === "number" && entry.price > 0 ? entry.price : product.pricePKR;
        return { product, qty: entry.qty, price };
      })
      .filter((line): line is CartLine => line !== null);

    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      subtotal: lines.reduce((sum, line) => sum + line.price * line.qty, 0),
      open,
      setOpen,
      add,
      setQty,
      remove,
      clear,
    };
  }, [entries, open, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
