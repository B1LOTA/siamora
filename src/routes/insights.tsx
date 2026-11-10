import { createFileRoute } from "@tanstack/react-router";
import { InsightsPage } from "@/components/pages/ShowcasePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights")({
  head: pageHead("Thailand Property Insights", "Read demonstration guides and perspectives on Thai property and locations."),
  component: InsightsPage,
});
