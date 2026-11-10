import { createFileRoute } from "@tanstack/react-router";
import { ProvincePage } from "@/components/pages/ShowcasePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/locations/$province")({
  head: pageHead("Thailand Destination Properties", "Explore sample SIAMORA properties by Thai province and destination."),
  component: ProvinceRoute,
});

function ProvinceRoute() {
  const { province } = Route.useParams();
  return <ProvincePage province={province} />;
}
