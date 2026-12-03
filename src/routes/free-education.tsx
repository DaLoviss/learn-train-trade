import { createFileRoute, redirect } from "@tanstack/react-router";

// The lessons used to live under /free-education. Those addresses are kept alive
// so links already shared still reach the matching page under /education.
export const Route = createFileRoute("/free-education")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: location.pathname.replace("/free-education", "/education"),
      statusCode: 301,
    });
  },
  component: () => null,
});
