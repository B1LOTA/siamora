import { createFileRoute } from "@tanstack/react-router";
import { AgentsPage } from "@/components/pages/ShowcasePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agents")({
  head: pageHead("Thailand Property Agents", "Meet fictional demonstration property advisors in the SIAMORA directory."),
  component: AgentsPage,
});
