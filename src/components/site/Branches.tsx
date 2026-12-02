import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery, resolveContent } from "@/lib/content";
import { Clock, ImageIcon, MapPin, Phone, User } from "lucide-react";
import { type Branch } from "@/lib/branches";

function BranchCard({ b, firm }: { b: Branch; firm: string }) {
  return (
    <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="grid md:grid-cols-2">
        <div className="grid aspect-video place-items-center bg-muted text-muted-foreground md:aspect-auto">
          {b.image ? <img src={b.image} alt={`${firm} ${b.city} showroom`} className="h-full w-full object-cover" loading="lazy" /> : <div className="flex flex-col items-center gap-1 text-sm"><ImageIcon className="size-8" />Showroom photo</div>}
        </div>
        <iframe title={`${firm} ${b.city} map`} loading="lazy" className="aspect-video h-full w-full border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&output=embed`} />
      </div>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">{firm}</p>
          <h3 className="text-2xl font-bold">{b.city}</h3>
          <p className="mt-1 flex items-start gap-2 text-sm text-muted-foreground"><MapPin className="mt-0.5 size-4 shrink-0" />{b.address}</p>
          {b.hours && <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><Clock className="size-4" />{b.hours}</p>}
          {b.phone && <p className="mt-2 text-sm"><a href={`tel:${b.phone.replace(/\s/g, "")}`} className="font-semibold text-primary">{b.phone}</a>{b.alternatePhone && <> · <a href={`tel:${b.alternatePhone.replace(/\s/g, "")}`}>{b.alternatePhone}</a></>}</p>}
          {b.rating && <p className="text-sm text-muted-foreground">★ {b.rating}</p>}
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary underline">Open in Google Maps</a>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-accent p-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><User className="size-5" /></span>
          <div className="min-w-0">
            <p className="font-semibold">{b.manager.name}</p>
            <p className="text-xs text-muted-foreground">{b.manager.post}</p>
          </div>
          <a href={`tel:${b.manager.phone.replace(/\s/g, "")}`} className="ml-auto flex shrink-0 items-center gap-1 rounded-lg bg-secondary px-3 py-1.5 text-sm font-semibold text-secondary-foreground"><Phone className="size-4" />Call</a>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {b.staff.map((s) => (
            <div key={s.name} className="rounded-lg border p-3">
              <p className="text-sm font-semibold">{s.name}</p>
              <p className="text-xs text-primary">{s.post}</p>
              <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="text-xs text-muted-foreground">{s.phone}</a>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export function BranchesSection() {
  const { data } = useSuspenseQuery(websiteQuery);
  const firms = resolveContent(data.content).branches.firms;
  return (
    <section className="mx-auto max-w-7xl space-y-14 px-4 py-14">
      {firms.map((f) => (
        <div key={f.name}>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Our firms & branches</p>
          <h2 className="text-4xl font-bold">{f.name}</h2>
          <p className="mb-6 text-muted-foreground">{f.tagline}</p>
          <div className="grid gap-6 lg:grid-cols-2">{f.branches.map((b) => <BranchCard key={b.city} b={b} firm={f.name} />)}</div>
        </div>
      ))}
    </section>
  );
}
