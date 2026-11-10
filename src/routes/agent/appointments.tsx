import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/agent/appointments")({
  ssr: false,
  head: pageHead("Appointments", "Appointments in SIAMORA’s isolated agent demonstration workspace with fictional sample records."),
  component: AgentAppointmentsRoute,
});

function AgentAppointmentsRoute() {
  return <RoleDashboardPage role="agent" section="appointments" />;
}
