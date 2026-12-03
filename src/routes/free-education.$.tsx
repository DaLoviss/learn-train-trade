import { createFileRoute } from "@tanstack/react-router";

// Any old /free-education/<page> address is handed to the parent route, which
// redirects it to the matching page under /education.
export const Route = createFileRoute("/free-education/$")({
  component: () => null,
});
