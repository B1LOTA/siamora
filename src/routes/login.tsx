import { createFileRoute } from "@tanstack/react-router";
import { LoginPage } from "@/components/pages/AuthPages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/login")({
  head: pageHead("Sign In & Demo Portals", "Sign in to the SIAMORA customer demo or explore five isolated role-based demo portals."),
  component: LoginPage,
});
