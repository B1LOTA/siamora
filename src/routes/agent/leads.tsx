import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agent/leads")({
  ssr: false,
  head: pageHead("Leads", "Leads in SIAMORA’s isolated agent demonstration workspace with fictional sample records."),
  component: AgentLeadsRoute,
});

function AgentLeadsRoute() {
  return <RoleDashboardPage role="agent" section="leads" />;
}
