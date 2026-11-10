import { Link } from "@tanstack/react-router";
import { Bath, BedDouble, CheckCircle2, Heart, Maximize2, MapPin } from "lucide-react";
import { toast } from "sonner";
import { displayPrice, type Property } from "@/data/properties";
import { useFavourites } from "@/lib/demo-store";

export function PropertyCard({ property, layout = "grid" }: { property: Property; layout?: "grid" | "list" }) {
  const { favourites, toggle } = useFavourites();
  const saved = favourites.includes(property.id);
  const isList = layout === "list";

  return (
    <article className={`group overflow-hidden rounded-2xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${isList ? "md:grid md:grid-cols-[320px_1fr]" : ""}`}>
      <div className={`relative overflow-hidden ${isList ? "h-64 md:h-full" : "aspect-[4/3]"}`}>
        <Link to="/property/$id" params={{ id: property.id }} aria-label={`View ${property.name}`}>
          <img src={property.images[0]} alt={`${property.name}, ${property.neighbourhood}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
        </Link>
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-primary/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground backdrop-blur">{property.category}</span>
          {property.development && <span className="rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">New</span>}
        </div>
        <button
          onClick={() => { toggle(property.id); toast(saved ? "Removed from saved properties" : "Property saved in demo mode"); }}
          aria-label={saved ? `Unsave ${property.name}` : `Save ${property.name}`}
          aria-pressed={saved}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur transition hover:scale-105"
        >
          <Heart className={`h-5 w-5 ${saved ? "fill-destructive text-destructive" : ""}`} />
        </button>
        <span className="absolute bottom-3 left-3 rounded bg-primary/75 px-2 py-1 text-[9px] uppercase tracking-widest text-primary-foreground">Sample property</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5 text-gold" />{property.neighbourhood}, {property.province}</p>
            <h2 className="mt-2 font-display text-2xl leading-tight"><Link to="/property/$id" params={{ id: property.id }} className="transition hover:text-primary">{property.name}</Link></h2>
          </div>
          {property.verified && <span title="Verification documents reviewed in this demo" className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-primary"><CheckCircle2 className="h-4 w-4" /> Verified</span>}
        </div>
        <p className="mt-4 text-xl font-bold text-primary">{displayPrice(property)}</p>
        {property.dailyPrice && <p className="mt-1 text-xs text-muted-foreground">Selected daily stays from ฿{property.dailyPrice.toLocaleString()}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" />{property.bedrooms} beds</span>
          <span className="flex items-center gap-1.5"><Bath className="h-4 w-4" />{property.bathrooms} baths</span>
          <span className="flex items-center gap-1.5"><Maximize2 className="h-4 w-4" />{property.area} m²</span>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Demo listing · Thailand</p>
          <Link to="/property/$id" params={{ id: property.id }} className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90">View details</Link>
        </div>
      </div>
    </article>
  );
}
