import { useState, type ReactNode } from "react";
import { Check, Copy, Download } from "lucide-react";
import { toast } from "sonner";
import { converted } from "@/lib/lighthouse";

export function OutputPane({
  label,
  text,
  downloadName,
  downloadMime = "text/plain",
  children,
}: {
  label: string;
  text?: string;
  downloadName?: string;
  downloadMime?: string;
  children?: ReactNode;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    if (text == null) return;
    await navigator.clipboard.writeText(text);
    converted();
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 1500);
  };

  const onDownload = () => {
    if (text == null || !downloadName) return;
    const blob = new Blob([text], { type: downloadMime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadName;
    a.click();
    converted();
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${downloadName}`);
  };

  return (
    <div className="bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface-muted/50">
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
          {label}
        </span>
        <div className="flex gap-1">
          {text != null && (
            <button
              onClick={onCopy}
              className="flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-md text-foreground hover:bg-surface-muted transition-colors"
            >
              {copied ? <Check className="size-3.5 text-accent" /> : <Copy className="size-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          )}
          {text != null && downloadName && (
            <button
              onClick={onDownload}
              className="flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-md bg-foreground text-background hover:opacity-90 transition-opacity"
            >
              <Download className="size-3.5" />
              Download
            </button>
          )}
        </div>
      </div>
      <div className="max-h-[480px] overflow-auto">{children}</div>
    </div>
  );
}