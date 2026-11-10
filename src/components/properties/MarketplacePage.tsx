import { useEffect, useMemo, useState } from "react";
import { Grid2X2, List, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/layout/PageHero";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { properties, type ListingType } from "@/data/properties";

const PAGE_SIZE = 6;

type Filters = { q: string; category: string; min: string; max: string; beds: string; baths: string; area: string; furnished: string; pets: boolean; lease: string; available: boolean };
const initial = (q = "", category = "any"): Filters => ({ q, category, min: "", max: "", beds: "any", baths: "any", area: "", furnished: "any", pets: false, lease: "any", available: false });

export function MarketplacePage({ mode, initialQuery = "", initialCategory = "any" }: { mode: ListingType; initialQuery?: string; initialCategory?: string }) {
  const [filters, setFilters] = useState<Filters>(() => initial(initialQuery, initialCategory));
  const [advanced, setAdvanced] = useState(false);
  const [sort, setSort] = useState("featured");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => setFilters((old) => ({ ...old, [key]: value }));

  const results = useMemo(() => {
    const filtered = properties.filter((property) => {
      const haystack = `${property.province} ${property.district} ${property.neighbourhood} ${property.name}`.toLowerCase();
      const aliases = property.province === "Surat Thani" ? "koh samui samui" : property.province === "Chonburi" ? "pattaya" : property.province === "Prachuap Khiri Khan" ? "hua hin" : "";
      return property.listingType === mode &&
        (!filters.q || `${haystack} ${aliases}`.includes(filters.q.toLowerCase())) &&
        (filters.category === "any" || property.category === filters.category) &&
        (!filters.min || property.price >= Number(filters.min)) &&
        (!filters.max || property.price <= Number(filters.max)) &&
        (filters.beds === "any" || property.bedrooms >= Number(filters.beds)) &&
        (filters.baths === "any" || property.bathrooms >= Number(filters.baths)) &&
        (!filters.area || property.area >= Number(filters.area)) &&
        (filters.furnished === "any" || property.furnished === (filters.furnished === "yes")) &&
        (!filters.pets || property.petFriendly) &&
        (filters.lease === "any" || (property.leaseMonths || 0) <= Number(filters.lease)) &&
        (!filters.available || property.availableFrom === "Immediate");
    });
    return [...filtered].sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : sort === "area" ? b.area - a.area : Number(b.verified) - Number(a.verified));
  }, [filters, mode, sort]);

  useEffect(() => setPage(1), [filters, sort]);
  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const reset = () => setFilters(initial());
  const inputClass = "h-11 rounded-lg border bg-background px-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/15";

  return (
    <PublicLayout>
      <PageHero eyebrow={mode === "buy" ? "Property for sale" : "Homes to rent"} title={mode === "buy" ? "Find Your Next Property in Thailand." : "Find Your Place to Live in Thailand."} description={mode === "buy" ? "Search considered homes and investment opportunities, from Bangkok city residences to private island villas." : "Discover furnished city apartments, coastal homes and private villas with flexible leasing options."} />
      <section className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
        <div className="rounded-2xl border bg-card p-4 shadow-sm md:p-5">
          <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_1fr]">
            <label className="relative"><span className="sr-only">Search location</span><Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" /><input value={filters.q} onChange={(e) => set("q", e.target.value)} placeholder="Province, district or neighbourhood" className={`${inputClass} w-full pl-10`} /></label>
            <select aria-label="Property category" value={filters.category} onChange={(e) => set("category", e.target.value)} className={inputClass}><option value="any">All property types</option>{["Condominium", "Villa", "House", "Penthouse", "Land"].map((value) => <option key={value}>{value}</option>)}</select>
            <select aria-label="Minimum bedrooms" value={filters.beds} onChange={(e) => set("beds", e.target.value)} className={inputClass}><option value="any">Any bedrooms</option>{[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value}+ bedrooms</option>)}</select>
            <button onClick={() => setAdvanced(!advanced)} aria-expanded={advanced} className="flex h-11 items-center justify-center gap-2 rounded-lg border text-sm font-semibold hover:bg-secondary"><SlidersHorizontal className="h-4 w-4" /> Advanced filters</button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
            <input type="number" min="0" value={filters.min} onChange={(e) => set("min", e.target.value)} placeholder={mode === "rent" ? "Min THB / month" : "Min price THB"} className={inputClass} />
            <input type="number" min="0" value={filters.max} onChange={(e) => set("max", e.target.value)} placeholder={mode === "rent" ? "Max THB / month" : "Max price THB"} className={inputClass} />
            <select aria-label="Minimum bathrooms" value={filters.baths} onChange={(e) => set("baths", e.target.value)} className={inputClass}><option value="any">Any bathrooms</option>{[1, 2, 3, 4].map((value) => <option key={value} value={value}>{value}+ bathrooms</option>)}</select>
            <input type="number" min="0" value={filters.area} onChange={(e) => set("area", e.target.value)} placeholder="Minimum floor area m²" className={inputClass} />
          </div>
          {advanced && <div className="mt-4 grid gap-3 border-t pt-4 sm:grid-cols-2 lg:grid-cols-4">
            <select aria-label="Furnishing" value={filters.furnished} onChange={(e) => set("furnished", e.target.value)} className={inputClass}><option value="any">Furnished or unfurnished</option><option value="yes">Furnished</option><option value="no">Unfurnished</option></select>
            {mode === "rent" && <select aria-label="Maximum lease period" value={filters.lease} onChange={(e) => set("lease", e.target.value)} className={inputClass}><option value="any">Any lease period</option><option value="6">Up to 6 months</option><option value="12">Up to 12 months</option></select>}
            <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={filters.pets} onChange={(e) => set("pets", e.target.checked)} className="h-4 w-4 accent-[var(--primary)]" /> Pet-friendly only</label>
            <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={filters.available} onChange={(e) => set("available", e.target.checked)} className="h-4 w-4 accent-[var(--primary)]" /> Available immediately</label>
          </div>}
        </div>

        <div className="mb-6 mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground"><strong className="text-foreground">{results.length}</strong> sample {mode === "buy" ? "properties for sale" : "rental properties"}{filters.q && <> matching “{filters.q}”</>}</p>
          <div className="flex items-center gap-2">
            <select aria-label="Sort properties" value={sort} onChange={(e) => setSort(e.target.value)} className={inputClass}><option value="featured">Verified first</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="area">Largest floor area</option></select>
            <button onClick={() => setLayout("grid")} aria-label="Grid view" aria-pressed={layout === "grid"} className={`grid h-11 w-11 place-items-center rounded-lg border ${layout === "grid" ? "bg-primary text-primary-foreground" : ""}`}><Grid2X2 className="h-4 w-4" /></button>
            <button onClick={() => setLayout("list")} aria-label="List view" aria-pressed={layout === "list"} className={`grid h-11 w-11 place-items-center rounded-lg border ${layout === "list" ? "bg-primary text-primary-foreground" : ""}`}><List className="h-4 w-4" /></button>
          </div>
        </div>

        {visible.length ? <div className={layout === "grid" ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" : "grid gap-6"}>{visible.map((property) => <PropertyCard key={property.id} property={property} layout={layout} />)}</div> : <div className="rounded-2xl border border-dashed py-20 text-center"><Search className="mx-auto h-8 w-8 text-gold" /><h2 className="mt-4 font-display text-3xl">No sample homes match those filters.</h2><p className="mt-2 text-sm text-muted-foreground">Try a wider budget or clear the location.</p><button onClick={reset} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"><RotateCcw className="h-4 w-4" /> Reset filters</button></div>}
        {results.length > PAGE_SIZE && <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Property pages"><button disabled={page === 1} onClick={() => setPage(page - 1)} className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40">Previous</button>{Array.from({ length: pages }, (_, i) => i + 1).map((number) => <button key={number} onClick={() => setPage(number)} aria-current={page === number} className={`h-10 w-10 rounded-lg text-sm ${page === number ? "bg-primary text-primary-foreground" : "border"}`}>{number}</button>)}<button disabled={page === pages} onClick={() => setPage(page + 1)} className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40">Next</button></nav>}
      </section>
    </PublicLayout>
  );
}
