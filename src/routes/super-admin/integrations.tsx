import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/integrations")({
  ssr: false,
  head: pageHead("API Integrations", "API Integrations in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminIntegrationsRoute,
});

function SuperadminIntegrationsRoute() {
  return <RoleDashboardPage role="super-admin" section="integrations" />;
}
