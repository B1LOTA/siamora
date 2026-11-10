import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agent/dashboard")({
  ssr: false,
  head: pageHead("Overview", "Overview in SIAMORA’s isolated agent demonstration workspace with fictional sample records."),
  component: AgentDashboardRoute,
});

function AgentDashboardRoute() {
  return <RoleDashboardPage role="agent" section="dashboard" />;
}
