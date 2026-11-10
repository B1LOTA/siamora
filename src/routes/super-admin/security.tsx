import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/security")({
  ssr: false,
  head: pageHead("Security Centre", "Security Centre in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminSecurityRoute,
});

function SuperadminSecurityRoute() {
  return <RoleDashboardPage role="super-admin" section="security" />;
}
