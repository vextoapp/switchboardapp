import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { useEffect } from "react";
import { AppShell } from "../components/AppShell";
import { registerPWA } from "../lib/pwa";
import { suppressHydrationWarningProp } from "../components/SafeHydrate";
import { Toaster } from "../components/ui/sonner";
import { installHydrationLogger } from "../lib/hydration-logger";
import { captureError } from "../lib/sentry-browser";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    captureError(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Only the origins the app really uses: itself, Sentry (errors) and Lighthouse (visit
  // counts). Files never leave the browser. 'wasm-unsafe-eval' and blob: workers are for
  // the self-hosted OCR engine and the PDF worker; blob:/data: images are converter output.
  headers: ({ ssr }) => {
    const nonce = ssr?.nonce;
    if (!nonce) return;
    return {
      "Content-Security-Policy": [
        "default-src 'self'",
        `script-src 'self' 'nonce-${nonce}' 'wasm-unsafe-eval' https://lighthouse.vexto.app`,
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob:",
        "font-src 'self' data:",
        "connect-src 'self' data: blob: https://*.ingest.de.sentry.io https://lighthouse.vexto.app",
        "worker-src 'self' blob:",
        "manifest-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join("; "),
    };
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0b1020" },
      { name: "application-name", content: "Switchboard" },
      { name: "apple-mobile-web-app-title", content: "Switchboard" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "description", content: "Offline file converter toolbox. Convert PDF, images, Markdown, HTML, CSV and JSON locally in your browser." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Switchboard" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Switchboard: Offline Converter Toolbox" },
      { property: "og:title", content: "Switchboard: Offline Converter Toolbox" },
      { name: "twitter:title", content: "Switchboard: Offline Converter Toolbox" },
      { property: "og:description", content: "Offline file converter toolbox. Convert PDF, images, Markdown, HTML, CSV and JSON locally in your browser." },
      { name: "twitter:description", content: "Offline file converter toolbox. Convert PDF, images, Markdown, HTML, CSV and JSON locally in your browser." },
      { property: "og:image", content: "https://switchboard.vexto.app/og-image.jpg" },
      { name: "twitter:image", content: "https://switchboard.vexto.app/og-image.jpg" },
      { name: "google-site-verification", content: "fZlb_ANyVpxbl5bNMBTQqSr8u5E-ExZNSJldqD6nrAs" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
    // Listed here rather than as JSX so HeadContent stamps each script with the CSP nonce.
    scripts: [
      // Lighthouse: Vexto's own cookie-free product analytics. Events: src/lib/lighthouse.ts.
      {
        defer: true,
        src: "https://lighthouse.vexto.app/l.js",
        "data-app": "switchboard",
        integrity: "sha384-n15pUIOuuS4+h5/6F12STrgY/ICKhfaSc0uf4eB4v83tIiD9qwA0SuZkDNSsJOgv",
        crossOrigin: "anonymous",
      },
      {
        children:
          'window.lighthouse=window.lighthouse||{q:[],track:function(){this.q.push(["track"].concat([].slice.call(arguments)))},identify:function(){this.q.push(["identify"].concat([].slice.call(arguments)))}}',
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body {...suppressHydrationWarningProp}>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    registerPWA();
    installHydrationLogger();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AppShell>
        <Outlet />
      </AppShell>
      <Toaster />
    </QueryClientProvider>
  );
}
