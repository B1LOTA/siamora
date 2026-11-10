import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/administrators")({
  ssr: false,
  head: pageHead("Administrator Management", "Administrator Management in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminAdministratorsRoute,
});

function SuperadminAdministratorsRoute() {
  return <RoleDashboardPage role="super-admin" section="administrators" />;
}
