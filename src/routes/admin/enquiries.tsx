import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/enquiries")({
  ssr: false,
  head: pageHead("Enquiry Management", "Enquiry Management in SIAMORA’s isolated admin demonstration workspace with fictional sample records."),
  component: AdminEnquiriesRoute,
});

function AdminEnquiriesRoute() {
  return <RoleDashboardPage role="admin" section="enquiries" />;
}
