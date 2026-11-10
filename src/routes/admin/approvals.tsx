import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/approvals")({
  ssr: false,
  head: pageHead("Listing Approvals", "Listing Approvals in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminApprovalsRoute,
});

function AdminApprovalsRoute() {
  return <RoleDashboardPage role="admin" section="approvals" />;
}
