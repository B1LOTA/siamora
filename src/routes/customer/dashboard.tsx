import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/dashboard")({
  ssr: false,
  head: pageHead("Overview", "Overview in SIAMORA’s isolated customer demonstration workspace with fictional sample records."),
  component: CustomerDashboardRoute,
});

function CustomerDashboardRoute() {
  return <RoleDashboardPage role="customer" section="dashboard" />;
}
