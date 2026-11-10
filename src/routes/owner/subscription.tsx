import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/owner/subscription")({
  ssr: false,
  head: pageHead("Subscription", "Subscription in SIAMORA’s isolated owner demonstration workspace with fictional sample records."),
  component: OwnerSubscriptionRoute,
});

function OwnerSubscriptionRoute() {
  return <RoleDashboardPage role="owner" section="subscription" />;
}
