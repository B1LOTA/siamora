import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/properties")({
  ssr: false,
  head: pageHead("Property Management", "Property Management in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminPropertiesRoute,
});

function AdminPropertiesRoute() {
  return <RoleDashboardPage role="admin" section="properties" />;
}
