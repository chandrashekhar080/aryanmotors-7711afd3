import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Kind } from "./catalog";

export type CartItem = { kind: Kind; id: string; name: string; price: number | null; image: string; qty: number };
type Ctx = { items: CartItem[]; add: (i: Omit<CartItem, "qty">) => void; remove: (kind: Kind, id: string) => void; setQty: (kind: Kind, id: string, q: number) => void; clear: () => void };
const CartContext = createContext<Ctx | null>(null);
const KEY = "aryan-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartItem[]); } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(items)); }, [items, loaded]);
  const same = (a: CartItem, kind: Kind, id: string) => a.kind === kind && a.id === id;
  const value: Ctx = {
    items,
    add: (i) => setItems((prev) => prev.some((p) => same(p, i.kind, i.id)) ? prev.map((p) => same(p, i.kind, i.id) ? { ...p, qty: p.qty + 1 } : p) : [...prev, { ...i, qty: 1 }]),
    remove: (kind, id) => setItems((prev) => prev.filter((p) => !same(p, kind, id))),
    setQty: (kind, id, q) => setItems((prev) => prev.map((p) => same(p, kind, id) ? { ...p, qty: Math.max(1, q) } : p)),
    clear: () => setItems([]),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
