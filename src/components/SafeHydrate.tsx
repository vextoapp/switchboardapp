import { type ReactNode } from "react";

/**
 * Wraps an element with suppressHydrationWarning to silence mismatches
 * caused by browser extensions (Grammarly, Dark Reader, etc.) that inject
 * attributes before React hydrates.
 *
 * Use only on root shell elements (e.g. <body>) or on subtrees that are
 * known to be modified by extensions. Do NOT wrap arbitrary components —
 * real hydration bugs should be fixed, not suppressed.
 */
interface SafeHydrateProps {
  children: ReactNode;
}

export function SafeHydrate({ children }: SafeHydrateProps) {
  return <>{children}</>;
}

/** Props object to spread onto a host element. */
export const suppressHydrationWarningProp = {
  suppressHydrationWarning: true as const,
};
