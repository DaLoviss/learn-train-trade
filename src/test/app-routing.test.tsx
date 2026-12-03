import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches the Economic Calendar resource page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/resources/economic-calendar").at(-1)?.routeId).toBe("/resources/economic-calendar");
  });

  it("matches the Instruments resource page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/resources/instruments").at(-1)?.routeId).toBe("/resources/instruments");
  });

  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("serves the education landing page at /education", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/education").at(-1)?.routeId).toBe("/education/");
  });

  it("serves each lesson under /education", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/education/what-is-forex").at(-1)?.routeId).toBe("/education/what-is-forex");
    expect(router.matchRoutes("/education/learning-to-trade").at(-1)?.routeId).toBe("/education/learning-to-trade");
    expect(router.matchRoutes("/education/why-trade").at(-1)?.routeId).toBe("/education/why-trade");
  });

  it("keeps the old /free-education addresses matched instead of showing 404", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/free-education").at(-1)?.routeId).toBe("/free-education/$");
    expect(router.matchRoutes("/free-education/what-is-forex").at(-1)?.routeId).toBe("/free-education/$");
  });
});
