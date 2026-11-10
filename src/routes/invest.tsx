import { createFileRoute } from "@tanstack/react-router";
import { InvestPage } from "@/components/pages/InvestPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/invest")({
  head: pageHead("Thailand Property Investment", "Compare sample asking prices and model illustrative Thai property investment scenarios."),
  component: InvestPage,
});
