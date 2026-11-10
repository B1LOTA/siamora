import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/profile")({
  ssr: false,
  head: pageHead("My Profile", "My Profile in SIAMORA’s isolated customer demonstration workspace with fictional sample records."),
  component: CustomerProfileRoute,
});

function CustomerProfileRoute() {
  return <RoleDashboardPage role="customer" section="profile" />;
}
