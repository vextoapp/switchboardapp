import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Repeat } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { CommandPalette, CommandPaletteTrigger } from "./CommandPalette";

export function AppShell({ children }: { children: ReactNode }) {
  // Re-key the main region on every pathname change so the entrance animation
  // re-runs and routes feel like they slide into focus, not just swap content.
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Auto-close drawer on route change.
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Close on Escape.
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-surface text-foreground">
      <Sidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Mobile / tablet top bar */}
        <div className="lg:hidden h-14 shrink-0 flex items-center justify-between gap-2 px-3 bg-sidebar text-sidebar-foreground border-b border-sidebar-border">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation"
            className="tap inline-flex items-center justify-center size-10 rounded-lg hover:bg-sidebar-accent/60 transition-colors"
          >
            <Menu className="size-5" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="size-7 rounded-lg bg-brand grid place-items-center shadow-lg shadow-brand-glow">
              <Repeat className="size-3.5 text-brand-foreground" />
            </div>
            <span className="font-bold tracking-tight text-sm">Switchboard</span>
          </Link>
          <div className="w-auto">
            <CommandPaletteTrigger />
          </div>
        </div>
        <div key={pathname} className="flex-1 flex flex-col overflow-hidden animate-rise">
          {children}
        </div>
      </main>
      <CommandPalette />
    </div>
  );
}