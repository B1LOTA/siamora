import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agent/add-listing")({
  ssr: false,
  head: pageHead("Add Listing", "Add Listing in SIAMORA’s isolated agent demonstration workspace with fictional sample records."),
  component: AgentAddlistingRoute,
});

function AgentAddlistingRoute() {
  return <RoleDashboardPage role="agent" section="add-listing" />;
}
