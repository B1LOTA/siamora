import { createFileRoute } from "@tanstack/react-router";
import { RoleDashboardPage } from "@/components/dashboard/RoleDashboardPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/owner/verification")({
  ssr: false,
  head: pageHead("Verification", "Verification in SIAMORA’s isolated owner demonstration workspace with fictional sample records."),
  component: OwnerVerificationRoute,
});

function OwnerVerificationRoute() {
  return <RoleDashboardPage role="owner" section="verification" />;
}
