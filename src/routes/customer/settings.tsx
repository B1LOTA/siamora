import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/settings")({
  ssr: false,
  head: pageHead("Settings", "Settings in SIAMORA’s isolated customer demonstration workspace with fictional sample records."),
  component: CustomerSettingsRoute,
});

function CustomerSettingsRoute() {
  return <RoleDashboardPage role="customer" section="settings" />;
}
