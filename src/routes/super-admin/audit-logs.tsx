import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/super-admin/audit-logs")({
  ssr: false,
  head: pageHead("Audit Logs", "Audit Logs in SIAMORA’s isolated super-admin demonstration workspace with fictional sample records."),
  component: SuperadminAuditlogsRoute,
});

function SuperadminAuditlogsRoute() {
  return <RoleDashboardPage role="super-admin" section="audit-logs" />;
}
