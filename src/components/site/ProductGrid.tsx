import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { listRoute, type Product } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

export function ProductSection({ eyebrow, title, intro, items, kind, browseLabel }: { eyebrow: string; title: string; intro?: string; items: Product[]; kind?: Product["kind"]; browseLabel?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="mb-8 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
          <h2 className="mt-1 text-4xl font-bold">{title}</h2>
          {intro && <p className="mt-2 max-w-2xl text-muted-foreground">{intro}</p>}
        </div>
        {kind && (
          <Link to={listRoute[kind]} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground hover:bg-primary/90">
            {browseLabel ?? "Browse all"} <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}
