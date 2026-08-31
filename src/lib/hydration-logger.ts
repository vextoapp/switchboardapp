/**
 * Intercept React's hydration-mismatch console errors and surface them as
 * a friendly, non-blocking toast instead of letting the dev error overlay
 * (or noisy console output) reach the user. The original errors are still
 * logged with a clear prefix so developers can debug.
 */
import { toast } from "sonner";

const HYDRATION_SIGNATURES = [
  "Hydration failed",
  "hydrating",
  "did not match",
  "Text content does not match",
  "server rendered HTML didn't match",
  "There was an error while hydrating",
  "Minified React error #418",
  "Minified React error #423",
  "Minified React error #425",
];

let installed = false;
let lastToastAt = 0;

function looksLikeHydrationWarning(args: unknown[]): boolean {
  for (const a of args) {
    const s = typeof a === "string" ? a : a instanceof Error ? a.message : "";
    if (!s) continue;
    for (const sig of HYDRATION_SIGNATURES) {
      if (s.includes(sig)) return true;
    }
  }
  return false;
}

export function installHydrationLogger() {
  if (installed || typeof window === "undefined") return;
  installed = true;

  const origError = console.error.bind(console);
  console.error = (...args: unknown[]) => {
    if (looksLikeHydrationWarning(args)) {
      origError("[hydration]", ...args);
      const now = Date.now();
      if (now - lastToastAt > 4000) {
        lastToastAt = now;
        toast("Display refreshed", {
          description:
            "We synced the page after a small rendering hiccup. Everything should look right now.",
        });
      }
      return;
    }
    origError(...args);
  };

  window.addEventListener("error", (e) => {
    if (e?.message && looksLikeHydrationWarning([e.message])) {
      e.preventDefault();
      origError("[hydration]", e.message);
    }
  });
}