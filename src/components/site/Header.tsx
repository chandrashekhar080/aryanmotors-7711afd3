import { Button } from "@/components/ui/button";
import { imageUrl } from "@/lib/media";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/tractors", label: "Tractors" },
  { to: "/implements", label: "Implements" },
  { to: "/parts", label: "Parts" },
  { to: "/services", label: "Services" },
  { to: "/jdffinance", label: "JD Finance" },
  { to: "/branches", label: "Branches" },
] as const;

export function Header() {
  const { items } = useCart();
  const [open, setOpen] = useState(false);
  const count = items.reduce((a, b) => a + b.qty, 0);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src={imageUrl("/public/aryan-logo-light.jpeg")} alt="Aryan Motors logo" className="h-11 w-auto" />
          <span className="hidden font-display text-xl font-bold leading-none text-deep sm:block">Aryan Motors<br /><span className="text-xs font-semibold tracking-widest text-primary">JOHN DEERE DEALER</span></span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} activeOptions={{ exact: l.to === "/" }} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent" activeProps={{ className: "bg-accent text-accent-foreground" }}>{l.label}</Link>
          ))}
        </nav>
        <Link to="/cart" aria-label="Cart" className="relative ml-auto rounded-full bg-secondary p-2.5 text-secondary-foreground lg:ml-2">
          <ShoppingCart className="size-5" />
          {count > 0 && <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-deep text-xs font-bold text-deep-foreground">{count}</span>}
        </Link>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && (
        <nav className="grid border-t px-4 py-2 lg:hidden">
          {navLinks.map((l) => <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2 font-medium">{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
