import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery, productsFromRows } from "@/lib/content";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, ChevronLeft, ChevronRight, ShieldCheck, ShoppingCart, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingAmount, formatINR, listRoute, type Product } from "@/lib/catalog";
import { Price, useProductActions } from "./ProductCard";
import { ProductSection } from "./ProductGrid";

export function DetailPage({ p }: { p: Product }) {
  const [i, setI] = useState(0);
  const { setMode, addToCart, dialog } = useProductActions(p);
  const n = p.images.length;
  const canBuy = p.kind === "tractor" && p.price !== null && p.price > 0;
  const { data } = useSuspenseQuery(websiteQuery);
  const related = productsFromRows(data.products, p.kind).filter((x) => x.id !== p.id).slice(0, 4);
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Link to={listRoute[p.kind]} className="text-sm font-semibold text-primary">← Back to all</Link>
        <div className="mt-4 grid gap-10 lg:grid-cols-2">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img src={p.images[i]} alt={`${p.name} photo ${i + 1}`} className="h-full w-full object-cover" />
              <Button variant="ghost" aria-label="Previous photo" onClick={() => setI((i - 1 + n) % n)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2"><ChevronLeft /></Button>
              <Button variant="ghost" aria-label="Next photo" onClick={() => setI((i + 1) % n)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2"><ChevronRight /></Button>
              <span className="absolute bottom-3 right-3 rounded-full bg-deep px-3 py-1 text-xs text-deep-foreground">{i + 1} / {n}</span>
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {p.images.map((src, k) => (
                <Button variant="ghost" key={k} onClick={() => setI(k)} className={`aspect-square overflow-hidden rounded-lg border-2 ${k === i ? "border-primary" : "border-transparent"}`}><img src={src} alt="" loading="lazy" className="h-full w-full object-cover" /></Button>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <div>
              <span className="rounded-full bg-deep px-3 py-1 text-xs font-semibold text-deep-foreground">{p.badge}</span>
              <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-primary">{p.category}</p>
              <h1 className="text-5xl font-bold">{p.name}</h1>
              <p className="mt-2 text-muted-foreground">{p.summary}</p>
            </div>
            <Price p={p} large />
            {canBuy && <p className="text-sm">Book today with just <strong>{formatINR(bookingAmount(p.price ?? 0))}</strong> (10%).</p>}
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => setMode("enquiry")}>Send enquiry</Button>
              <Button variant="outline" onClick={() => setMode("quote")}>Get a quote</Button>
              <Button onClick={addToCart}><ShoppingCart className="size-4" />Add to cart</Button>
              {canBuy && <Button variant="secondary" className="font-semibold" onClick={() => setMode("buy")}>Buy now — pay 10%</Button>}
            </div>
            <div className="overflow-hidden rounded-xl border">
              <h2 className="bg-accent px-4 py-2 text-xl font-bold">Specifications</h2>
              <dl className="divide-y">
                {p.specs.map(([k, v]) => <div key={k} className="grid grid-cols-2 px-4 py-2 text-sm"><dt className="text-muted-foreground">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {p.features.length > 0 && (
            <div className="rounded-xl border bg-card p-5"><h2 className="mb-3 text-2xl font-bold">Features</h2>
              <ul className="space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><CheckCircle2 className="size-4 shrink-0 text-primary" />{f}</li>)}</ul></div>
          )}
          <div className="rounded-xl border bg-card p-5"><h2 className="mb-3 flex items-center gap-2 text-2xl font-bold"><ShieldCheck className="text-primary" />Warranty</h2><p className="text-sm">{p.warranty}</p></div>
          {p.serviceIntervals.length > 0 && (
            <div className="rounded-xl border bg-card p-5"><h2 className="mb-3 flex items-center gap-2 text-2xl font-bold"><Wrench className="text-primary" />Service intervals</h2>
              <ul className="space-y-2 text-sm">{p.serviceIntervals.map((s) => <li key={s}>{s}</li>)}</ul></div>
          )}
        </div>
      </div>
      {related.length > 0 && <ProductSection eyebrow="You may also like" title="Related" items={related} kind={p.kind} />}
      {dialog}
    </>
  );
}
