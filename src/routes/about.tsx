import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/pages/ShowcasePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: pageHead("About SIAMORA", "Learn about SIAMORA’s Thailand-only property marketplace and presentation environment."),
  component: AboutPage,
});
