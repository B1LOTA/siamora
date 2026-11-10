import { createFileRoute } from "@tanstack/react-router";
import { HeroSlideshow } from "@/components/home/HeroSlideshow";
import { PropertySearchBar } from "@/components/home/PropertySearchBar";
import { homepageGallery } from "@/data/homepage-gallery";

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
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 md:px-12">
        <span className="font-display text-2xl tracking-[0.2em] text-hero-foreground">SIAMORA</span>
        <nav className="hidden gap-8 text-sm text-hero-foreground/90 md:flex">
          <a href="#" className="hover:text-gold">Buy</a>
          <a href="#" className="hover:text-gold">Rent</a>
          <a href="#" className="hover:text-gold">Map</a>
          <a href="#" className="hover:text-gold">Invest</a>
        </nav>
      </header>
      <HeroSlideshow slides={homepageGallery}>
        <div className="mx-auto w-full max-w-6xl px-6 md:px-16">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold">Thailand Real Estate, Reimagined</p>
          <h1 className="font-display text-5xl leading-[1.05] text-hero-foreground md:text-7xl">
            Find Your Place in Thailand.
          </h1>
          <p className="mt-5 max-w-xl text-base text-hero-foreground/85 md:text-lg">
            Discover exceptional homes, investment opportunities and extraordinary places to live across Thailand.
          </p>
          <div className="mt-10">
            <PropertySearchBar />
          </div>
        </div>
      </HeroSlideshow>
    </main>
  );
}
