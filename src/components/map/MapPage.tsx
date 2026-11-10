import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MapPin, RotateCcw } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { ThailandMap } from "@/components/map/ThailandMap";
import { displayPrice, properties, type Property } from "@/data/properties";

export function MapPage() {
  const [province, setProvince] = useState<string | null>(null);
  const [district, setDistrict] = useState<string | null>(null);
  const [listingType, setListingType] = useState("all");
  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState("");
  const [preview, setPreview] = useState<Property | null>(null);
  const [areaIds, setAreaIds] = useState<string[] | null>(null);
  const [districts, setDistricts] = useState<string[]>([]);

  useEffect(() => {
    setDistrict(null);
    setAreaIds(null);
    if (!province) { setDistricts([]); return; }
    fetch("/geo/thailand-districts.geojson").then((response) => response.json()).then((data) => {
      setDistricts(data.features.filter((feature: { properties: { pro_en: string } }) => feature.properties.pro_en === province).map((feature: { properties: { amp_en: string } }) => feature.properties.amp_en).sort());
    }).catch(() => setDistricts([]));
  }, [province]);

  const items = useMemo(() => properties.filter((property) =>
    (listingType === "all" || property.listingType === listingType) &&
    (category === "all" || property.category === category) &&
    (!maxPrice || property.price <= Number(maxPrice)) &&
    (!province || property.province === province) &&
    (!district || property.district === district) &&
    (!areaIds || areaIds.includes(property.id))
  ), [listingType, category, maxPrice, province, district, areaIds]);

  const reset = () => { setProvince(null); setDistrict(null); setListingType("all"); setCategory("all"); setMaxPrice(""); setAreaIds(null); setPreview(null); };
  const provinceItems = properties.filter((property) => !province || property.province === province);

  return <PublicLayout footer={false}>
    <section className="border-b bg-background px-5 py-6 md:px-8"><div className="mx-auto max-w-[1600px]"><p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">Signature exploration</p><div className="mt-2 flex flex-col justify-between gap-3 md:flex-row md:items-end"><div><h1 className="font-display text-4xl">Discover Thailand on the Map.</h1><p className="mt-2 text-xs text-muted-foreground">77 provinces · 928 districts · Sample properties restricted to Thailand</p></div><button onClick={reset} className="inline-flex items-center gap-2 text-xs font-semibold text-primary"><RotateCcw className="h-4 w-4" /> Reset map</button></div></div></section>
    <section className="border-b bg-card px-5 py-4 md:px-8"><div className="mx-auto grid max-w-[1600px] gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <select aria-label="Sale or rent" value={listingType} onChange={(e) => setListingType(e.target.value)} className="rounded-lg border bg-background px-3 py-2.5 text-xs"><option value="all">Buy & rent</option><option value="buy">For sale</option><option value="rent">For rent</option></select>
      <select aria-label="Map property category" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border bg-background px-3 py-2.5 text-xs"><option value="all">All categories</option>{["Condominium", "Villa", "House", "Penthouse", "Land"].map((item) => <option key={item}>{item}</option>)}</select>
      <input aria-label="Maximum map price" type="number" min="0" placeholder="Maximum price THB" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="rounded-lg border bg-background px-3 py-2.5 text-xs" />
      <select aria-label="Selected province" value={province || ""} onChange={(e) => setProvince(e.target.value || null)} className="rounded-lg border bg-background px-3 py-2.5 text-xs"><option value="">All featured provinces</option>{["Bangkok", "Phuket", "Chonburi", "Chiang Mai", "Surat Thani", "Krabi", "Prachuap Khiri Khan"].map((item) => <option key={item} value={item}>{item}</option>)}</select>
      <select aria-label="Selected district" value={district || ""} onChange={(e) => setDistrict(e.target.value || null)} disabled={!province} className="rounded-lg border bg-background px-3 py-2.5 text-xs disabled:opacity-50"><option value="">{province ? "All districts" : "Select a province first"}</option>{districts.map((item) => <option key={item}>{item}</option>)}</select>
    </div></section>
    <div className="grid lg:grid-cols-[390px_1fr]">
      <aside className="order-2 max-h-[720px] overflow-y-auto border-r bg-background p-5 lg:order-1">
        <div className="rounded-xl bg-primary p-5 text-primary-foreground"><p className="text-[10px] uppercase tracking-[0.2em] text-gold">{province ? "Selected province" : "Thailand overview"}</p><h2 className="mt-2 font-display text-3xl">{province || "All Thailand"}</h2>{district && <p className="mt-1 text-xs text-gold">District: {district}</p>}<p className="mt-3 text-xs text-primary-foreground/70">{items.length} matching sample properties · {provinceItems.filter((p) => p.listingType === "buy").length} for sale · {provinceItems.filter((p) => p.listingType === "rent").length} for rent</p>{province && <div className="mt-4 flex flex-wrap gap-1.5">{["Condominium", "Villa", "House", "Penthouse"].map((item) => <span key={item} className="rounded-full border border-primary-foreground/20 px-2 py-1 text-[9px]">{item}: {provinceItems.filter((p) => p.category === item).length}</span>)}</div>}</div>
        {areaIds && <div className="mt-3 flex items-center justify-between rounded-lg bg-secondary p-3 text-xs"><span>{areaIds.length} properties in map area</span><button onClick={() => setAreaIds(null)} className="font-semibold text-primary">Clear</button></div>}
        <div className="mt-5 space-y-4">{items.length ? items.map((property) => <article key={property.id} className="grid grid-cols-[100px_1fr] gap-3 rounded-xl border bg-card p-2"><button onClick={() => setPreview(property)} className="h-full min-h-24 overflow-hidden rounded-lg"><img src={property.images[0]} alt="" className="h-full w-full object-cover" /></button><div className="py-1 pr-1"><p className="flex items-center gap-1 text-[9px] text-muted-foreground"><MapPin className="h-3 w-3" />{property.neighbourhood}</p><h3 className="mt-1 line-clamp-2 font-display text-lg leading-tight">{property.name}</h3><p className="mt-1 text-xs font-bold text-primary">{displayPrice(property)}</p><Link to="/property/$id" params={{ id: property.id }} className="mt-2 inline-block text-[10px] font-semibold text-primary underline underline-offset-2">View details</Link></div></article>) : <div className="rounded-xl border border-dashed p-8 text-center"><p className="font-display text-xl">No sample properties here.</p><p className="mt-2 text-xs leading-5 text-muted-foreground">This province is geographically mapped, but the presentation inventory covers seven destinations. Try resetting the filters.</p><button onClick={reset} className="mt-4 rounded-lg bg-primary px-4 py-2 text-xs text-primary-foreground">Reset</button></div>}</div>
      </aside>
      <div className="order-1 lg:order-2"><ThailandMap items={items} selectedProvince={province} selectedDistrict={district} preview={preview} onProvince={(name) => { setProvince(name); setPreview(null); }} onDistrict={setDistrict} onPreview={setPreview} onSearchArea={(bounds) => { const ids = properties.filter((p) => p.coordinates[0] >= bounds.west && p.coordinates[0] <= bounds.east && p.coordinates[1] >= bounds.south && p.coordinates[1] <= bounds.north).map((p) => p.id); setAreaIds(ids); }} /></div>
    </div>
    <p className="bg-primary px-5 py-3 text-center text-[10px] text-primary-foreground/60">Administrative boundaries: <a href="https://github.com/chingchai/OpenGISData-Thailand" target="_blank" rel="noreferrer" className="underline">OpenGISData-Thailand</a>, CC BY 4.0 · Basemap © CARTO © OpenStreetMap contributors · Satellite imagery © Esri</p>
  </PublicLayout>;
}
