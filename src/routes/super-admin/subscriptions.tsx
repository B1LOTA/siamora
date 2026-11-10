import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/subscriptions")({
  ssr: false,
  head: pageHead("Subscription Plans", "Subscription Plans in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminSubscriptionsRoute,
});

function SuperadminSubscriptionsRoute() {
  return <RoleDashboardPage role="super-admin" section="subscriptions" />;
}
