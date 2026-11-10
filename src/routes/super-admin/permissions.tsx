import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/permissions")({
  ssr: false,
  head: pageHead("Role Permissions", "Role Permissions in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminPermissionsRoute,
});

function SuperadminPermissionsRoute() {
  return <RoleDashboardPage role="super-admin" section="permissions" />;
}
