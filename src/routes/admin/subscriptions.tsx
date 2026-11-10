import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/subscriptions")({
  ssr: false,
  head: pageHead("Subscription Management", "Subscription Management in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminSubscriptionsRoute,
});

function AdminSubscriptionsRoute() {
  return <RoleDashboardPage role="admin" section="subscriptions" />;
}
