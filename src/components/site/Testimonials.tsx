import { useSuspenseQuery } from "@tanstack/react-query";
import { Quote, Star } from "lucide-react";
import { websiteQuery } from "@/lib/content";

export function Testimonials() {
  const { data: website } = useSuspenseQuery(websiteQuery);
  const data = website.testimonials;
  if (!data?.length) return null;
  return (
    <section className="bg-accent py-14">
      <div className="mx-auto max-w-7xl px-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Testimonials</p>
        <h2 className="mb-8 text-4xl font-bold">What our farmers say</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {data.map((t) => (
            <figure key={t.id} className="flex flex-col gap-3 rounded-2xl bg-card p-6 shadow-sm">
              <Quote className="size-8 text-secondary" />
              <blockquote className="flex-1 text-sm">{t.message}</blockquote>
              <div className="flex gap-0.5">{Array.from({ length: 5 }, (_, n) => <Star key={n} className={`size-4 ${n < t.rating ? "fill-secondary text-secondary" : "text-border"}`} />)}</div>
              <figcaption className="flex items-center gap-3">
                {t.photo_url ? <img src={t.photo_url} alt={t.name} className="size-10 rounded-full object-cover" /> : <span className="grid size-10 place-items-center rounded-full bg-primary font-bold text-primary-foreground">{t.name.charAt(0)}</span>}
                <div><p className="font-semibold">{t.name}</p><p className="text-xs text-muted-foreground">{[t.place, t.product].filter(Boolean).join(" · ")}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
