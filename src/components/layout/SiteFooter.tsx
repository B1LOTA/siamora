import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const groups = [
  { title: "Discover", links: [["Buy", "/buy"], ["Rent", "/rent"], ["Luxury", "/luxury"], ["New developments", "/developments"], ["Explore Thailand", "/locations"]] },
  { title: "SIAMORA", links: [["About", "/about"], ["Insights", "/insights"], ["Agents", "/agents"], ["Agencies", "/agencies"], ["Contact", "/contact"]] },
  { title: "Your account", links: [["Sign in", "/login"], ["Create account", "/register"], ["Investment", "/invest"], ["Thailand map", "/map"]] },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_2fr] md:px-8">
        <div>
          <Link to="/" className="font-display text-3xl tracking-[0.2em]">SIAMORA</Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/65">Thailand real estate, reimagined. A considered way to discover homes, places and property opportunities across the Kingdom.</p>
          <div className="mt-6 space-y-2 text-xs text-primary-foreground/60">
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> Bangkok, Thailand</p>
            <a href="mailto:marc@kalikaestate.org" className="flex items-center gap-2 hover:text-gold"><Mail className="h-4 w-4 text-gold" /> marc@kalikaestate.org</a>
            <a href="tel:+66839854191" className="flex items-center gap-2 hover:text-gold"><Phone className="h-4 w-4 text-gold" /> +66- 839854191</a>
            <a href="https://wa.me/66839854191" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold"><MessageCircle className="h-4 w-4 text-gold" /> WhatsApp: +66- 839854191</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((group) => <div key={group.title}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{group.title}</h2>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/70">
              {group.links.map(([label, to]) => <li key={to}><Link to={to} className="transition hover:text-gold">{label}</Link></li>)}
            </ul>
          </div>)}
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>© 2026 SIAMORA. Presentation environment with fictional sample records.</p>
          <Link to="/about" className="inline-flex items-center gap-1 hover:text-gold">Platform status & production notes <ArrowUpRight className="h-3 w-3" /></Link>
        </div>
        <div className="px-5 pb-5 text-center text-xs text-primary-foreground/60">
          <a href="https://thetaworks.in/" target="_blank" rel="noopener noreferrer" className="transition hover:text-gold">Powered by Theta Works</a>
        </div>
      </div>
    </footer>
  );
}
