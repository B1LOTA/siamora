import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/saved")({
  ssr: false,
  head: pageHead("Saved Properties", "Saved Properties in SIAMORA’s isolated customer demonstration workspace with fictional sample records."),
  component: CustomerSavedRoute,
});

function CustomerSavedRoute() {
  return <RoleDashboardPage role="customer" section="saved" />;
}
