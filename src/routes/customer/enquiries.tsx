import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/enquiries")({
  ssr: false,
  head: pageHead("My Enquiries", "My Enquiries in SIAMORA’s isolated customer demonstration workspace with fictional sample records."),
  component: CustomerEnquiriesRoute,
});

function CustomerEnquiriesRoute() {
  return <RoleDashboardPage role="customer" section="enquiries" />;
}
