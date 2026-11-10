import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agent/profile")({
  ssr: false,
  head: pageHead("Agent Profile", "Agent Profile in SIAMORA’s isolated agent demonstration workspace with fictional sample records."),
  component: AgentProfileRoute,
});

function AgentProfileRoute() {
  return <RoleDashboardPage role="agent" section="profile" />;
}
