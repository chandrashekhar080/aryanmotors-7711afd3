import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery, resolveContent } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarCheck, ChevronLeft, ChevronRight, IndianRupee, MapPin, Tag } from "lucide-react";

const actions = [
  { title: "Book Tractor Demo", text: "Schedule a field visit or showroom demo with Aryan Motors.", Icon: CalendarCheck, to: "/tractors" },
  { title: "Check Latest Price", text: "Ask for model-wise pricing, variant details and availability.", Icon: Tag, to: "/tractors" },
  { title: "Finance Support", text: "Discuss loan options, EMI planning and exchange possibilities.", Icon: IndianRupee, to: "/jdffinance" },
  { title: "Visit Showroom", text: "Get directions to Punasa, Khandwa, Harsud or Burhanpur.", Icon: MapPin, to: "/branches" },
] as const;

export function Hero() {
  const { data } = useSuspenseQuery(websiteQuery);
  const slides = resolveContent(data.content).hero.slides;
  const [i, setI] = useState(0);
  const s = slides[i] ?? slides[0];
  if (!s) return null;
  const go = (d: number) => setI((i + d + slides.length) % slides.length);
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="relative min-h-[520px] overflow-hidden bg-deep">
          {slides.map((sl, n) => (
            <img key={sl.src} src={sl.src} alt={sl.title} fetchPriority={n === 0 ? "high" : "auto"} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${n === i ? "opacity-60" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-linear-to-r from-deep via-deep/70 to-transparent" />
          <div className="relative flex min-h-[520px] max-w-2xl flex-col justify-center gap-5 px-9 py-10 text-deep-foreground md:px-16">
            <span className="w-fit rounded-md bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">{s.eyebrow}</span>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">{s.title}</h1>
            <p className="text-lg opacity-90">Explore John Deere tractors, GreenSystem implements, genuine parts, finance guidance and service support from Aryan Motors.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/tractors" className="rounded-lg bg-secondary px-5 py-3 font-semibold text-secondary-foreground hover:bg-secondary/90">Explore tractors</Link>
              <Link to="/jdffinance" className="rounded-lg border border-deep-foreground/40 px-5 py-3 font-semibold hover:bg-deep-foreground/10">Tractor loan request</Link>
              <Link to="/parts" className="rounded-lg border border-deep-foreground/40 px-5 py-3 font-semibold hover:bg-deep-foreground/10">Order spare parts</Link>
            </div>
          </div>
          <Button variant="ghost" size="icon" aria-label="Previous slide" onClick={() => go(-1)} className="absolute bottom-3 left-3 md:bottom-auto md:top-1/2 md:-translate-y-1/2 rounded-full bg-deep-foreground/15 p-2 text-deep-foreground hover:bg-deep-foreground/30"><ChevronLeft /></Button>
          <Button variant="ghost" size="icon" aria-label="Next slide" onClick={() => go(1)} className="absolute bottom-3 right-3 md:bottom-auto md:top-1/2 md:-translate-y-1/2 rounded-full bg-deep-foreground/15 p-2 text-deep-foreground hover:bg-deep-foreground/30"><ChevronRight /></Button>
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((sl, n) => <Button variant="ghost" size="icon" key={sl.src} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-2 rounded-full transition-all ${n === i ? "w-8 bg-secondary" : "w-2 bg-deep-foreground/50"}`} />)}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {actions.map(({ title, text, Icon, to }) => (
          <Link key={title} to={to} className="rounded-xl border-l-4 border-primary bg-card p-5 shadow-sm hover:shadow-md">
            <span className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground"><Icon className="size-5" /></span>
            <h3 className="mt-3 text-xl font-bold">{title}</h3>
            <p className="text-sm text-muted-foreground">{text}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
