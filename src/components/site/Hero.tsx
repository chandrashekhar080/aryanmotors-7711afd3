import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarCheck, ChevronLeft, ChevronRight, IndianRupee, MapPin, Tag } from "lucide-react";

const slides = [
  { eyebrow: "Madhya Pradesh farmers", title: "Built for the fields around us", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Farmer_from_Madhya_Pradesh_India_(1).jpg?width=1600" },
  { eyebrow: "Khandwa district", title: "Reliable power for every season", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Ploughing_a_field.jpg?width=1600" },
  { eyebrow: "Khargone district", title: "Support that reaches the farm", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Ploughing_a_paddy_field_with_oxen,_Umaria_district,_Madhya_Pradesh,_India.jpg?width=1600" },
];

const actions = [
  { title: "Book Tractor Demo", text: "Schedule a field visit or showroom demo with Aryan Motors.", Icon: CalendarCheck, to: "/tractors" },
  { title: "Check Latest Price", text: "Ask for model-wise pricing, variant details and availability.", Icon: Tag, to: "/tractors" },
  { title: "Finance Support", text: "Discuss loan options, EMI planning and exchange possibilities.", Icon: IndianRupee, to: "/jdffinance" },
  { title: "Visit Showroom", text: "Get directions to Punasa, Khandwa, Harsud or Burhanpur.", Icon: MapPin, to: "/branches" },
] as const;

export function Hero() {
  const [i, setI] = useState(0);
  const s = slides[i] ?? slides[0]!;
  const go = (d: number) => setI((i + d + slides.length) % slides.length);
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="relative h-[520px] overflow-hidden rounded-2xl bg-deep">
          {slides.map((sl, n) => (
            <img key={sl.src} src={sl.src} alt={sl.title} fetchPriority={n === 0 ? "high" : "auto"} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${n === i ? "opacity-60" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-linear-to-r from-deep via-deep/70 to-transparent" />
          <div className="relative flex h-full max-w-2xl flex-col justify-center gap-5 px-8 text-deep-foreground md:px-16">
            <span className="w-fit rounded-md bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">{s.eyebrow}</span>
            <h1 className="text-5xl font-bold leading-[0.95] md:text-7xl">{s.title}</h1>
            <p className="text-lg opacity-90">Explore John Deere tractors, GreenSystem implements, genuine parts, finance guidance and service support from Aryan Motors.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/tractors" className="rounded-lg bg-secondary px-5 py-3 font-semibold text-secondary-foreground hover:bg-secondary/90">Explore tractors</Link>
              <Link to="/jdffinance" className="rounded-lg border border-deep-foreground/40 px-5 py-3 font-semibold hover:bg-deep-foreground/10">Tractor loan request</Link>
              <Link to="/parts" className="rounded-lg border border-deep-foreground/40 px-5 py-3 font-semibold hover:bg-deep-foreground/10">Order spare parts</Link>
            </div>
          </div>
          <button aria-label="Previous slide" onClick={() => go(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-deep-foreground/15 p-2 text-deep-foreground hover:bg-deep-foreground/30"><ChevronLeft /></button>
          <button aria-label="Next slide" onClick={() => go(1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-deep-foreground/15 p-2 text-deep-foreground hover:bg-deep-foreground/30"><ChevronRight /></button>
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((sl, n) => <button key={sl.src} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-2 rounded-full transition-all ${n === i ? "w-8 bg-secondary" : "w-2 bg-deep-foreground/50"}`} />)}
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
