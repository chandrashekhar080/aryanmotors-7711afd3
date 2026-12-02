import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatINR } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { EnquiryDialog } from "@/components/site/EnquiryDialog";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart | Aryan Motors" }, { name: "description", content: "Review selected tractors, implements and parts and send them to Aryan Motors." }, { property: "og:title", content: "Your Cart | Aryan Motors" }, { property: "og:description", content: "Review selected tractors, implements and parts and send them to Aryan Motors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Cart,
});

function Cart() {
  const { items, remove, setQty } = useCart();
  const [open, setOpen] = useState(false);
  const total = items.reduce((a, i) => a + (i.price ?? 0) * i.qty, 0);
  const summary = items.map((i) => `${i.name} x${i.qty}`).join(", ");
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-6 text-5xl font-bold">Your cart</h1>
      {items.length === 0 ? (
        <p className="text-muted-foreground">Your cart is empty. <Link to="/tractors" className="font-semibold text-primary">Browse tractors</Link></p>
      ) : (
        <div className="space-y-4">
          {items.map((i) => (
            <div key={i.kind + i.id} className="grid grid-cols-[64px_minmax(0,1fr)] sm:grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border bg-card p-3">
              <img src={i.image} alt={i.name} className="size-16 rounded-lg object-cover" />
              <div className="min-w-0"><p className="truncate font-semibold">{i.name}</p><p className="text-sm text-muted-foreground">{i.price ? formatINR(i.price) : "Ask for price"}</p></div>
              <div className="col-span-2 flex items-center justify-end gap-2 sm:col-span-1">
                <Input type="number" min={1} value={i.qty} onChange={(e) => setQty(i.kind, i.id, Number(e.target.value))} className="w-16" aria-label={`Quantity of ${i.name}`} />
                <Button size="icon" variant="ghost" aria-label={`Remove ${i.name}`} onClick={() => remove(i.kind, i.id)}><Trash2 /></Button>
              </div>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-accent p-4">
            <p className="text-lg">Estimated total: <strong>{formatINR(total)}</strong></p>
            <Button variant="secondary" size="lg" onClick={() => setOpen(true)}>Send cart enquiry</Button>
          </div>
        </div>
      )}
      <EnquiryDialog open={open} onOpenChange={setOpen} mode="enquiry" interest={summary} />
    </section>
  );
}
