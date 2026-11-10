import type { Property } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";

export function PropertyGrid({ items }: { items: Property[] }) {
  return <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((property) => <PropertyCard key={property.id} property={property} />)}</div>;
}
