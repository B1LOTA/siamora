import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agent/clients")({
  ssr: false,
  head: pageHead("Clients", "Clients in SIAMORA’s isolated agent demonstration workspace with fictional sample records."),
  component: AgentClientsRoute,
});

function AgentClientsRoute() {
  return <RoleDashboardPage role="agent" section="clients" />;
}
