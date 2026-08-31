import { Pin, PinOff } from "lucide-react";
import { toast } from "sonner";
import { usePinned } from "../hooks/usePinned";
import type { RecentTool } from "../lib/recents";

export function PinButton({
  toolPath,
  label,
}: {
  toolPath: RecentTool;
  /** Human-readable tool name for the toast (defaults to "tool"). */
  label?: string;
}) {
  const { isPinned, toggle } = usePinned();
  const pinned = isPinned(toolPath);
  const Icon = pinned ? PinOff : Pin;
  const name = label ?? "Tool";

  return (
    <button
      type="button"
      onClick={() => {
        const nowPinned = toggle(toolPath);
        toast.success(
          nowPinned ? `Pinned ${name}` : `Unpinned ${name}`,
        );
      }}
      title={pinned ? "Unpin from sidebar" : "Pin to sidebar"}
      aria-label={pinned ? `Unpin ${name}` : `Pin ${name}`}
      aria-pressed={pinned}
      className={[
        "tap inline-flex items-center justify-center size-7 rounded-md transition-colors",
        pinned
          ? "text-brand bg-brand-soft hover:bg-brand hover:text-brand-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-surface-muted",
      ].join(" ")}
    >
      <Icon className="size-3.5" />
    </button>
  );
}