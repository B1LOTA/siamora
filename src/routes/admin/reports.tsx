import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/reports")({
  ssr: false,
  head: pageHead("Marketplace Reports", "Marketplace Reports in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminReportsRoute,
});

function AdminReportsRoute() {
  return <RoleDashboardPage role="admin" section="reports" />;
}
