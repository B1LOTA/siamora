import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/owner/properties")({
  ssr: false,
  head: pageHead("My Properties", "My Properties in SIAMORA’s isolated owner demonstration workspace with fictional sample records."),
  component: OwnerPropertiesRoute,
});

function OwnerPropertiesRoute() {
  return <RoleDashboardPage role="owner" section="properties" />;
}
