import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/system-settings")({
  ssr: false,
  head: pageHead("System Settings", "System Settings in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminSystemsettingsRoute,
});

function SuperadminSystemsettingsRoute() {
  return <RoleDashboardPage role="super-admin" section="system-settings" />;
}
