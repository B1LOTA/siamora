import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/notifications")({
  ssr: false,
  head: pageHead("Notifications", "Notifications in SIAMORA’s isolated customer demonstration workspace with fictional sample records."),
  component: CustomerNotificationsRoute,
});

function CustomerNotificationsRoute() {
  return <RoleDashboardPage role="customer" section="notifications" />;
}
