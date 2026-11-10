import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/owner/dashboard")({
  ssr: false,
  head: pageHead("Overview", "Overview in SIAMORA’s isolated owner demonstration workspace with fictional sample records."),
  component: OwnerDashboardRoute,
});

function OwnerDashboardRoute() {
  return <RoleDashboardPage role="owner" section="dashboard" />;
}
