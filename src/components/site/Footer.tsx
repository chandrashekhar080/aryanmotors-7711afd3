import { imageUrl } from "@/lib/media";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { firms as defaultFirms } from "@/lib/branches";
import { useQuery } from "@tanstack/react-query";
import { websiteQuery, resolveContent } from "@/lib/content";
import { navLinks } from "./Header";
import { SocialRow, dealerSocial, devSocial } from "./Social";
import { useProfile } from "./Connect";

export function Footer() {
  const { data } = useQuery(websiteQuery);
  const firms = data ? resolveContent(data.content).branches.firms : defaultFirms;
  const p = useProfile();
  const social = dealerSocial.map((l) => ({ ...l, href: (l.label === "Facebook" ? p.facebook : l.label === "Instagram" ? p.instagram : l.label === "YouTube" ? p.youtube : p.whatsapp ? `https://wa.me/${p.whatsapp}` : "") })).filter((l) => Boolean(l.href));
  return (
    <footer className="mt-10 bg-deep text-deep-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="space-y-4">
          <img src={p.logo || imageUrl("/aryan-logo-dark.jpeg")} alt="Aryan Group logo" className="h-14 w-auto rounded bg-background p-1" />
          <p className="text-sm opacity-80">Rajendra Yadav presents Aryan Motors — your local John Deere dealership for tractors, implements, genuine parts, service and finance.</p>
          <SocialRow links={social} />
        </div>
        <div>
          <h3 className="mb-3 text-lg font-bold text-secondary">Pages</h3>
          <ul className="grid gap-2 text-sm">
            {navLinks.map((l) => <li key={l.to}><Link to={l.to} className="opacity-80 hover:opacity-100">{l.label}</Link></li>)}
            <li><Link to="/cart" className="opacity-80 hover:opacity-100">Cart</Link></li>
            {/* <li><Link to="/admin" className="opacity-80 hover:opacity-100">Admin</Link></li> */}
          </ul>
        </div>
        {firms.slice(0, 2).map((f) => (
          <div key={f.name}>
            <h3 className="mb-3 text-lg font-bold text-secondary">{f.name}</h3>
            <ul className="grid gap-2 text-sm opacity-80">
              {f.branches.map((b) => <li key={b.city}><strong>{b.city}</strong> — {b.phone || b.manager.phone}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-deep-foreground/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs leading-relaxed opacity-70">
          Disclaimer: Prices, specifications, features, finance schemes and availability shown on this website are indicative only and may change according to John Deere policies, finance partner terms, taxes, stock status and showroom-level updates. Please visit Aryan Motors showroom or contact the dealership team for the latest confirmed details.
        </p>
        <div className="mx-auto grid max-w-7xl gap-3 px-4 pb-6 text-sm sm:flex sm:items-center sm:justify-between">
          <p className="opacity-80">All rights reserved @Aryan Motors.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1">Developed with <Heart className="size-4 fill-destructive text-destructive" /> by aka_shekhar</span>
            <SocialRow links={devSocial} small />
          </div>
        </div>
      </div>
    </footer>
  );
}
