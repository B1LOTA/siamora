import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agent/analytics")({
  ssr: false,
  head: pageHead("Agent Analytics", "Agent Analytics in SIAMORA’s isolated agent demonstration workspace with fictional sample records."),
  component: AgentAnalyticsRoute,
});

function AgentAnalyticsRoute() {
  return <RoleDashboardPage role="agent" section="analytics" />;
}
