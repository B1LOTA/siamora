import { createFileRoute } from "@tanstack/react-router";
import { RegisterPage } from "@/components/pages/AuthPages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/register")({
  head: pageHead("Create a SIAMORA Demo Profile", "Register a local demonstration customer, owner, agent, agency or developer profile."),
  component: RegisterPage,
});
