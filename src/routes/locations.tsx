import { createFileRoute } from "@tanstack/react-router";
import { LocationsPage } from "@/components/pages/ShowcasePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/locations")({
  head: pageHead("Explore Thailand Property Locations", "Explore featured property destinations across Thailand."),
  component: LocationsPage,
});
