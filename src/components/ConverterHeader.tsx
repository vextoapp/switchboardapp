import type { ReactNode } from "react";
import { PinButton } from "./PinButton";
import type { RecentTool } from "../lib/recents";

export function ConverterHeader({
  title,
  badge,
  actions,
  toolPath,
}: {
  title: string;
  badge?: string;
  actions?: ReactNode;
  /** When provided, renders a pin/unpin button next to the title. */
  toolPath?: RecentTool;
}) {
  return (
    <header className="min-h-14 border-b border-border bg-card/60 backdrop-blur flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 py-2 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <h1 className="text-base sm:text-lg font-bold tracking-tight truncate">{title}</h1>
        {badge && (
          <span className="px-2 py-0.5 rounded-md bg-brand-soft text-brand text-[10px] font-bold uppercase tracking-wider">
            {badge}
          </span>
        )}
        {toolPath && <PinButton toolPath={toolPath} label={title} />}
      </div>
      {actions && (
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin -mx-1 px-1 max-w-full">
          {actions}
        </div>
      )}
    </header>
  );
}