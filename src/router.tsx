import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { routeTree } from "./routeTree.gen";
import { initSentry } from "./lib/sentry-browser";

// A fresh nonce per server render, so the CSP in __root.tsx can allow
// TanStack Start's inline hydration scripts without 'unsafe-inline'.
const getSsrOptions = createIsomorphicFn().server(() => {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return { nonce: Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("") };
});

export const getRouter = () => {
  initSentry();
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    ssr: getSsrOptions() ?? {},
  });

  return router;
};
