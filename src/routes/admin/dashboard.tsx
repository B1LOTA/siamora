import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/dashboard")({
  ssr: false,
  head: pageHead("Operations Overview", "Operations Overview in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminDashboardRoute,
});

function AdminDashboardRoute() {
  return <RoleDashboardPage role="admin" section="dashboard" />;
}
