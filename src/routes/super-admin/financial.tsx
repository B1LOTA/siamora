import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/financial")({
  ssr: false,
  head: pageHead("Financial Overview", "Financial Overview in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminFinancialRoute,
});

function SuperadminFinancialRoute() {
  return <RoleDashboardPage role="super-admin" section="financial" />;
}
