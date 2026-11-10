import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/owner/enquiries")({
  ssr: false,
  head: pageHead("Property Enquiries", "Property Enquiries in SIAMORA’s isolated owner demonstration workspace with fictional sample records."),
  component: OwnerEnquiriesRoute,
});

function OwnerEnquiriesRoute() {
  return <RoleDashboardPage role="owner" section="enquiries" />;
}
