import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/content")({
  ssr: false,
  head: pageHead("Content Management", "Content Management in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminContentRoute,
});

function AdminContentRoute() {
  return <RoleDashboardPage role="admin" section="content" />;
}
