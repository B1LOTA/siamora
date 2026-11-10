import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/developers")({
  ssr: false,
  head: pageHead("Developer Management", "Developer Management in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminDevelopersRoute,
});

function AdminDevelopersRoute() {
  return <RoleDashboardPage role="admin" section="developers" />;
}
