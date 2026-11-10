import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/appointments")({
  ssr: false,
  head: pageHead("Viewing Appointments", "Viewing Appointments in SIAMORA’s isolated customer demonstration workspace with fictional sample records."),
  component: CustomerAppointmentsRoute,
});

function CustomerAppointmentsRoute() {
  return <RoleDashboardPage role="customer" section="appointments" />;
}
