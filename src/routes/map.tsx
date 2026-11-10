import { createFileRoute } from "@tanstack/react-router";
import { MapPage } from "@/components/map/MapPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/map")({
  head: pageHead("Interactive Thailand Property Map", "Explore real province and district boundaries with sample Thailand property markers."),
  component: MapPage,
});
