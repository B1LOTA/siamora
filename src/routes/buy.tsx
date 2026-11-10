import { createFileRoute } from "@tanstack/react-router";
import { MarketplacePage } from "@/components/properties/MarketplacePage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/buy")({
  validateSearch: (search: Record<string, unknown>) => ({ ...(typeof search["q"] === "string" ? { q: search["q"] } : {}), ...(typeof search["category"] === "string" ? { category: search["category"] } : {}) }),
  head: pageHead("Buy Property in Thailand", "Search sample homes and investment properties for sale across Thailand."),
  component: BuyRoute,
});

function BuyRoute() {
  const { q, category } = Route.useSearch();
  return <MarketplacePage mode="buy" initialQuery={q ?? ""} initialCategory={category ?? "any"} />;
}
