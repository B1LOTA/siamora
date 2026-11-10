import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/users")({
  ssr: false,
  head: pageHead("Platform User Management", "Platform User Management in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminUsersRoute,
});

function SuperadminUsersRoute() {
  return <RoleDashboardPage role="super-admin" section="users" />;
}
