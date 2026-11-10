import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agent/listings")({
  ssr: false,
  head: pageHead("My Listings", "My Listings in SIAMORA’s isolated agent demonstration workspace with fictional sample records."),
  component: AgentListingsRoute,
});

function AgentListingsRoute() {
  return <RoleDashboardPage role="agent" section="listings" />;
}
