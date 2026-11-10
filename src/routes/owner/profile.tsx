import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/owner/profile")({
  ssr: false,
  head: pageHead("Owner Profile", "Owner Profile in SIAMORA’s isolated owner demonstration workspace with fictional sample records."),
  component: OwnerProfileRoute,
});

function OwnerProfileRoute() {
  return <RoleDashboardPage role="owner" section="profile" />;
}
