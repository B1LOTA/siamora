import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/owner/appointments")({
  ssr: false,
  head: pageHead("Viewing Requests", "Viewing Requests in SIAMORA’s isolated owner demonstration workspace with fictional sample records."),
  component: OwnerAppointmentsRoute,
});

function OwnerAppointmentsRoute() {
  return <RoleDashboardPage role="owner" section="appointments" />;
}
