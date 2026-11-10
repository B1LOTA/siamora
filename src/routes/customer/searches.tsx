import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/searches")({
  ssr: false,
  head: pageHead("Saved Searches", "Saved Searches in SIAMORA’s isolated customer demonstration workspace with fictional sample records."),
  component: CustomerSearchesRoute,
});

function CustomerSearchesRoute() {
  return <RoleDashboardPage role="customer" section="searches" />;
}
