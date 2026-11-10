import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/users")({
  ssr: false,
  head: pageHead("User Management", "User Management in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminUsersRoute,
});

function AdminUsersRoute() {
  return <RoleDashboardPage role="admin" section="users" />;
}
