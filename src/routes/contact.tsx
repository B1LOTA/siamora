import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/pages/ContactPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: pageHead("Contact SIAMORA", "Save a demonstration property enquiry with the SIAMORA presentation team."),
  component: ContactPage,
});
