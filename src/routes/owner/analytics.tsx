import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/owner/analytics")({
  ssr: false,
  head: pageHead("Listing Performance", "Listing Performance in SIAMORA’s isolated owner demonstration workspace with fictional sample records."),
  component: OwnerAnalyticsRoute,
});

function OwnerAnalyticsRoute() {
  return <RoleDashboardPage role="owner" section="analytics" />;
}
