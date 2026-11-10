import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, KeyRound, TrendingUp } from "lucide-react";
import { HeroSlideshow } from "@/components/home/HeroSlideshow";
import { PropertySearchBar } from "@/components/home/PropertySearchBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import { homepageGallery } from "@/data/homepage-gallery";
import { properties, provinces } from "@/data/properties";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SIAMORA — Thailand Real Estate, Reimagined" },
      { name: "description", content: "Discover exceptional homes, investment opportunities and extraordinary places to live across Thailand." },
      { property: "og:title", content: "SIAMORA — Thailand Real Estate, Reimagined" },
      { property: "og:description", content: "Exceptional homes and investment opportunities across Thailand." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <SiteHeader overlay />
      <HeroSlideshow slides={homepageGallery}>
        <div className="mx-auto w-full max-w-6xl px-6 md:px-16">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold">Thailand Real Estate, Reimagined</p>
          <h1 className="font-display text-5xl leading-[1.05] text-hero-foreground md:text-7xl">Find Your Place in Thailand.</h1>
          <p className="mt-5 max-w-xl text-base text-hero-foreground/85 md:text-lg">Discover exceptional homes, investment opportunities and extraordinary places to live across Thailand.</p>
          <div className="mt-10"><PropertySearchBar /></div>
        </div>
      </HeroSlideshow>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">A considered selection</p><h2 className="mt-3 font-display text-4xl md:text-5xl">Homes worth discovering.</h2></div>
          <Link to="/buy" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-gold">Explore all properties <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <PropertyGrid items={properties.filter((p) => p.listingType === "buy" && p.verified).slice(0, 3)} />
      </section>

      <section className="bg-secondary/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Seven destinations, one Kingdom</p><h2 className="mt-3 font-display text-4xl md:text-5xl">Find your corner of Thailand.</h2></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {provinces.slice(0, 4).map((province) => <Link key={province.name} to="/locations/$province" params={{ province: province.name }} className="group relative h-80 overflow-hidden rounded-2xl"><img src={province.image} alt={province.display} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" /><div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/10 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground"><p className="text-[10px] uppercase tracking-[0.2em] text-gold">{province.region} Thailand</p><h3 className="mt-1 font-display text-3xl">{province.display}</h3><p className="mt-2 text-xs text-primary-foreground/70">{properties.filter((p) => p.province === province.name).length} sample properties</p></div></Link>)}
          </div>
          <Link to="/locations" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">Explore every destination <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-3 md:px-8 md:py-24">
        {[{ icon: Compass, title: "Explore with confidence", copy: "Discover verified sample homes with clear details, rich photography and real geographic context.", to: "/map", action: "Open Thailand map" }, { icon: KeyRound, title: "A home for every chapter", copy: "From city rentals to private family villas, search around the life you want to live.", to: "/rent", action: "Find a rental" }, { icon: TrendingUp, title: "Invest with perspective", copy: "Compare locations and explore indicative rental scenarios without promises or hidden assumptions.", to: "/invest", action: "Explore investments" }].map((item) => <article key={item.title} className="border-t border-gold/50 pt-6"><item.icon className="h-6 w-6 text-gold" /><h2 className="mt-5 font-display text-2xl">{item.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.copy}</p><Link to={item.to} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">{item.action} <ArrowRight className="h-4 w-4" /></Link></article>)}
      </section>
      <SiteFooter />
    </main>
  );
}
