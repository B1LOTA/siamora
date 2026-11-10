import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/platform")({
  ssr: false,
  head: pageHead("Platform Configuration", "Platform Configuration in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminPlatformRoute,
});

function SuperadminPlatformRoute() {
  return <RoleDashboardPage role="super-admin" section="platform" />;
}
