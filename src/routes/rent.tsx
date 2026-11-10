import { createFileRoute } from "@tanstack/react-router";
import { MarketplacePage } from "@/components/properties/MarketplacePage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/rent")({
  validateSearch: (search: Record<string, unknown>) => ({ q: typeof search.q === "string" ? search.q : "", category: typeof search.category === "string" ? search.category : "any" }),
  head: pageHead("Rent Property in Thailand", "Discover sample apartments, villas and houses for rent across Thailand."),
  component: RentRoute,
});

function RentRoute() {
  const { q, category } = Route.useSearch();
  return <MarketplacePage mode="rent" initialQuery={q} initialCategory={category} />;
}
