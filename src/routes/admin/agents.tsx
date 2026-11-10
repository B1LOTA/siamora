import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/agents")({
  ssr: false,
  head: pageHead("Agent Management", "Agent Management in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminAgentsRoute,
});

function AdminAgentsRoute() {
  return <RoleDashboardPage role="admin" section="agents" />;
}
