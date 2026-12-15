// Shared Sentry settings for the browser and the server. Errors only: no tracing,
// replays, breadcrumbs, IPs, cookies, headers, bodies or query strings, so the
// text people paste (it can sit in the URL hash or query) never leaves with a report.
// The DSN is public by design; it lives in .env.production so local dev sends nothing.
export const SENTRY_DSN = import.meta.env["VITE_SENTRY_DSN"] as string | undefined;

// Expected messages (closed tab). Not bugs.
export const EXPECTED_ERRORS = ["The client has disconnected"];

export const dataCollection: {
  userInfo: false;
  cookies: false;
  httpHeaders: false;
  httpBodies: never[];
  urlQueryParams: false;
  genAI: { inputs: false; outputs: false };
} = {
  userInfo: false,
  cookies: false,
  httpHeaders: false,
  httpBodies: [],
  urlQueryParams: false,
  genAI: { inputs: false, outputs: false },
};

type SentryEvent = {
  request?: { url?: string | undefined; query_string?: unknown; data?: unknown };
  exception?: { values?: { type?: string; value?: string }[] };
  extra?: unknown;
  contexts?: { culture?: unknown };
};

const EMAIL = /[^\s@"'<>]+@[^\s@"'<>]+\.[a-z]{2,}/gi;

export function scrubEvent<T extends SentryEvent>(event: T): T {
  if (event.request?.url) event.request.url = event.request.url.split(/[?#]/)[0];
  if (event.request) {
    delete event.request.query_string;
    delete event.request.data;
  }
  // What the crashed callback was called with (event details, the clicked button's label).
  delete event.extra;
  // Timezone and language.
  delete event.contexts?.culture;
  for (const ex of event.exception?.values ?? []) {
    // JSON.parse errors quote part of the input.
    if (ex.type?.endsWith("SyntaxError")) ex.value = "Invalid JSON";
    else if (ex.value) ex.value = ex.value.replace(EMAIL, "[email]");
  }
  return event;
}
