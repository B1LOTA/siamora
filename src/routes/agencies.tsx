import { createFileRoute } from "@tanstack/react-router";
import { AgenciesPage } from "@/components/pages/ShowcasePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agencies")({
  head: pageHead("Thailand Real Estate Agencies", "Browse fictional demonstration real estate agencies across Thailand."),
  component: AgenciesPage,
});
