import { createFileRoute } from "@tanstack/react-router";
import { PropertyDetailPage } from "@/components/properties/PropertyDetailPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/property/$id")({
  head: pageHead("Property Details", "Explore sample property photography, specifications, location and enquiry tools with SIAMORA."),
  component: PropertyRoute,
});

function PropertyRoute() {
  const { id } = Route.useParams();
  return <PropertyDetailPage id={id} />;
}
