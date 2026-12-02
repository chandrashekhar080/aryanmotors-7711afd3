import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { z } from "zod";
import type { Kind } from "./catalog";

export type CartItem = { kind: Kind; id: string; name: string; price: number | null; image: string; qty: number };
type Ctx = { items: CartItem[]; add: (i: Omit<CartItem, "qty">) => void; remove: (kind: Kind, id: string) => void; setQty: (kind: Kind, id: string, q: number) => void; clear: () => void };
const CartContext = createContext<Ctx | null>(null);
const KEY = "aryan-cart";
const cartSchema = z.array(z.object({ kind: z.enum(["tractor","implement","part","service","finance"]), id: z.string().max(80), name: z.string().max(150), price: z.number().nonnegative().nullable(), image: z.string().max(2000), qty: z.number().int().min(1).max(999) })).max(100);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { const saved = cartSchema.safeParse(JSON.parse(localStorage.getItem(KEY) ?? "[]")); if (saved.success) setItems(saved.data); } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(items)); }, [items, loaded]);
  const same = (a: CartItem, kind: Kind, id: string) => a.kind === kind && a.id === id;
  const value: Ctx = {
    items,
    add: (i) => setItems((prev) => prev.some((p) => same(p, i.kind, i.id)) ? prev.map((p) => same(p, i.kind, i.id) ? { ...p, qty: p.qty + 1 } : p) : [...prev, { ...i, qty: 1 }]),
    remove: (kind, id) => setItems((prev) => prev.filter((p) => !same(p, kind, id))),
    setQty: (kind, id, q) => setItems((prev) => prev.map((p) => same(p, kind, id) ? { ...p, qty: Number.isFinite(q) ? Math.min(999, Math.max(1, Math.floor(q))) : 1 } : p)),
    clear: () => setItems([]),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
