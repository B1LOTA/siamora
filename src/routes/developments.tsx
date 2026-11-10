import { createFileRoute } from "@tanstack/react-router";
import { DevelopmentsPage } from "@/components/pages/ShowcasePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/developments")({
  head: pageHead("New Developments in Thailand", "Discover sample off-plan and newly completed Thai property developments."),
  component: DevelopmentsPage,
});
