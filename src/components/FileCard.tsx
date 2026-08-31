import { X } from "lucide-react";

export function FileCard({
  name,
  meta,
  badge,
  progress,
  status,
  onRemove,
}: {
  name: string;
  meta: string;
  badge?: string;
  progress?: number;
  status?: string;
  onRemove?: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 p-4 bg-card/60 backdrop-blur border border-border rounded-xl">
      <div className="flex items-center gap-3 min-w-0">
        <div className="size-10 rounded-lg bg-surface-muted grid place-items-center text-[10px] font-bold text-muted-foreground uppercase shrink-0">
          {badge ?? "FILE"}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold truncate">{name}</div>
          <div className="text-[11px] text-muted-foreground">{meta}</div>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {typeof progress === "number" && (
          <>
            <div className="text-[11px] font-mono text-brand font-bold uppercase tracking-wider">
              {status ?? "Working"} {Math.round(progress)}%
            </div>
            <div className="w-32 h-1.5 bg-surface-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-brand transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        )}
        {onRemove && (
          <button
            onClick={onRemove}
            className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-surface-muted rounded-md transition-colors"
            aria-label="Remove file"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}