import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { detailRoute, discountPercent, formatINR, type Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { EnquiryDialog, type EnquiryMode } from "./EnquiryDialog";

export function Price({ p, large }: { p: Product; large?: boolean }) {
  if (p.price === null) return <p className={`font-semibold text-primary ${large ? "text-2xl" : ""}`}>Ask for best price</p>;
  if (p.price === 0) return <p className={`font-bold text-primary ${large ? "text-3xl" : "text-xl"}`}>Free</p>;
  const off = p.mrp ? discountPercent(p.price, p.mrp) : 0;
  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className={`rounded-md bg-secondary px-2 py-0.5 font-bold text-secondary-foreground ${large ? "text-3xl" : "text-xl"}`}>{formatINR(p.price)}</span>
      {p.mrp && p.mrp > p.price && <span className="text-sm text-muted-foreground line-through">MRP {formatINR(p.mrp)}</span>}
      {off > 0 && <span className="text-xs font-semibold text-primary">{off}% off</span>}
    </div>
  );
}

export function useProductActions(p: Product) {
  const cart = useCart();
  const [mode, setMode] = useState<EnquiryMode | null>(null);
  const addToCart = () => {
    cart.add({ kind: p.kind, id: p.id, name: p.name, price: p.price, image: p.images[0] ?? "" });
    toast.success(`${p.name} added to cart`);
  };
  const dialog = <EnquiryDialog open={mode !== null} onOpenChange={(o) => !o && setMode(null)} mode={mode ?? "enquiry"} product={p} />;
  return { setMode, addToCart, dialog };
}

export function ProductCard({ p }: { p: Product }) {
  const { setMode, addToCart, dialog } = useProductActions(p);
  const canBuy = p.kind === "tractor" && p.price !== null && p.price > 0;
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link to={detailRoute[p.kind]} params={{ id: p.id }} className="flex flex-1 flex-col">
        <div className="relative aspect-[4/3] bg-muted">
          <img src={p.images[0]} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute left-3 top-3 rounded-full bg-deep px-2.5 py-0.5 text-xs font-semibold text-deep-foreground">{p.badge}</span>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{p.category}</p>
          <h3 className="text-xl font-bold leading-tight">{p.name}</h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">{p.summary}</p>
          <div className="mt-auto pt-2"><Price p={p} /></div>
        </div>
      </Link>
      <div className="grid grid-cols-2 gap-2 p-4 pt-0">
        <Button asChild variant="outline" size="sm"><Link to={detailRoute[p.kind]} params={{ id: p.id }}>View details</Link></Button>
        <Button size="sm" variant="outline" onClick={() => setMode("enquiry")}>Send enquiry</Button>
        <Button size="sm" variant="outline" onClick={() => setMode("quote")}>Get a quote</Button>
        <Button size="sm" variant="outline" onClick={addToCart}><ShoppingCart className="size-4" />Add to cart</Button>
        {canBuy && <Button size="sm" variant="secondary" className="col-span-2 font-semibold" onClick={() => setMode("buy")}>Buy now — pay 10%</Button>}
      </div>
      {dialog}
    </article>
  );
}
