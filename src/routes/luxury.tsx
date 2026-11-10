import { createFileRoute } from "@tanstack/react-router";
import { LuxuryPage } from "@/components/pages/ShowcasePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/luxury")({
  head: pageHead("Luxury Property in Thailand", "Explore the SIAMORA private collection of sample luxury villas and penthouses."),
  component: LuxuryPage,
});
