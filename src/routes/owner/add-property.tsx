import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/owner/add-property")({
  ssr: false,
  head: pageHead("Add New Property", "Add New Property in SIAMORA’s isolated owner demonstration workspace with fictional sample records."),
  component: OwnerAddpropertyRoute,
});

function OwnerAddpropertyRoute() {
  return <RoleDashboardPage role="owner" section="add-property" />;
}
