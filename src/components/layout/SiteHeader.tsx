import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";

const primaryLinks = [
  { label: "Buy", to: "/buy" },
  { label: "Rent", to: "/rent" },
  { label: "Map", to: "/map" },
  { label: "Invest", to: "/invest" },
  { label: "Luxury", to: "/luxury" },
] as const;

const moreLinks = [
  { label: "New developments", to: "/developments" },
  { label: "Explore Thailand", to: "/locations" },
  { label: "Agents", to: "/agents" },
  { label: "Agencies", to: "/agencies" },
  { label: "Insights", to: "/insights" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); setMore(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const base = overlay ? "absolute inset-x-0 top-0 text-hero-foreground" : "relative bg-background text-foreground shadow-sm";
  const inactive = overlay ? "text-hero-foreground/85" : "text-muted-foreground";

  return (
    <header className={`${base} z-40`}>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-8">
        <Link to="/" aria-label="SIAMORA home" className="font-display text-2xl tracking-[0.2em]">SIAMORA</Link>
        <nav className="hidden items-center gap-7 text-sm lg:flex" aria-label="Main navigation">
          {primaryLinks.map((link) => <Link key={link.to} to={link.to} className={`transition hover:text-gold ${location.pathname === link.to ? "font-semibold text-gold" : inactive}`}>{link.label}</Link>)}
          <div className="relative">
            <button onClick={() => setMore(!more)} aria-expanded={more} className={`flex items-center gap-1 transition hover:text-gold ${inactive}`}>Explore <ChevronDown className={`h-4 w-4 transition ${more ? "rotate-180" : ""}`} /></button>
            {more && <>
              <button aria-label="Close explore menu" className="fixed inset-0 cursor-default" onClick={() => setMore(false)} />
              <div className="absolute right-0 top-9 grid w-64 gap-1 rounded-xl border bg-card p-2 text-card-foreground shadow-2xl">
                {moreLinks.map((link) => <Link key={link.to} to={link.to} className="rounded-lg px-4 py-2.5 text-sm hover:bg-secondary hover:text-primary">{link.label}</Link>)}
              </div>
            </>}
          </div>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login" className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition hover:border-gold hover:text-gold sm:flex ${overlay ? "border-hero-foreground/30" : "border-border"}`}><UserRound className="h-4 w-4" /> Sign in</Link>
          <button onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-full border border-current/20 lg:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>
      {open && <div className="fixed inset-x-0 bottom-0 top-[76px] overflow-y-auto bg-background text-foreground lg:hidden">
        <nav className="mx-auto flex max-w-7xl flex-col px-5 py-6" aria-label="Mobile navigation">
          {[...primaryLinks, ...moreLinks].map((link, index) => <Link key={link.to} to={link.to} className="flex items-center justify-between border-b py-4 font-display text-2xl hover:text-gold"><span>{link.label}</span><span className="font-sans text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span></Link>)}
          <Link to="/login" className="mt-6 rounded-xl bg-primary px-5 py-4 text-center text-sm font-semibold text-primary-foreground">Sign in & demo portals</Link>
          <Link to="/register" className="mt-2 rounded-xl border px-5 py-4 text-center text-sm font-semibold">Create an account</Link>
        </nav>
      </div>}
    </header>
  );
}
