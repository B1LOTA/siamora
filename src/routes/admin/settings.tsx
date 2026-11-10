import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/settings")({
  ssr: false,
  head: pageHead("Admin Settings", "Admin Settings in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminSettingsRoute,
});

function AdminSettingsRoute() {
  return <RoleDashboardPage role="admin" section="settings" />;
}
