import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/recently-viewed")({
  ssr: false,
  head: pageHead("Recently Viewed", "Recently Viewed in SIAMORA’s isolated customer demonstration workspace with fictional sample records."),
  component: CustomerRecentlyviewedRoute,
});

function CustomerRecentlyviewedRoute() {
  return <RoleDashboardPage role="customer" section="recently-viewed" />;
}
