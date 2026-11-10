import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/properties")({
  ssr: false,
  head: pageHead("Marketplace Control", "Marketplace Control in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminPropertiesRoute,
});

function SuperadminPropertiesRoute() {
  return <RoleDashboardPage role="super-admin" section="properties" />;
}
